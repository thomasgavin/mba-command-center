/* Is what the relay is serving the board?
     node relay/seed-verify.mjs <board.json> <expected.json>

   `board.json` is what /agent/pull answered -- the rows as they come back out
   of D1, through the same code the page reads. `expected.json` is what
   relay/seed.mjs believes the board is, written by the same run that built the
   payloads, so there is one implementation of that and not two.

   It compares every task rather than the ten a person would check by hand. The
   failure it exists for is the one a row count cannot see: a column mapped to
   the wrong field, so every title is empty and every count is right. */
import { readFileSync } from "node:fs";

var got = JSON.parse(readFileSync(process.argv[2], "utf8"));
var want = JSON.parse(readFileSync(process.argv[3], "utf8"));
var bad = 0;
function ok(name, pass, detail){
  if(!pass) bad++;
  console.log((pass?"PASS  ":"FAIL  ")+name+(detail?"  "+detail:""));
}

var rows = {};
(got.changed||[]).forEach(function(r){ rows[r.id] = r; });

console.log("relay   items "+(got.changed||[]).length+", notes "+(got.notes||[]).length+
            ", kb "+((got.kb||[]).length)+", news "+((got.news||[]).length)+", seq "+got.seq);
console.log("board   items "+want.items.length+", notes "+want.notes+
            ", kb "+want.kb+", news "+want.news);

ok("every task on the board came back as a row",
   (got.changed||[]).length === want.items.length,
   "relay "+(got.changed||[]).length+", board "+want.items.length);
ok("the map came back whole", (got.kb||[]).length === want.kb);
ok("and so did the briefs", (got.news||[]).length === want.news);
/* Notes are the one count that may legitimately differ: the window moves while
   the job runs, and the relay prunes on its own clock. It must not be empty,
   and it must not be more than the board had. */
ok("the thread is there", (got.notes||[]).length > 0 && (got.notes||[]).length <= want.notes,
   "relay "+(got.notes||[]).length+", board "+want.notes);

var F = ["title","track","status","priority","due","effort","doneAt","newsState","at"];
var diffs = [], same = 0;
want.items.forEach(function(w){
  var g = rows[w.id];
  if(!g){ diffs.push(w.id+": missing"); return; }
  var off = F.filter(function(f){
    var a = (w[f] === undefined || w[f] === "") ? null : w[f];
    var b = (g[f] === undefined || g[f] === "") ? null : g[f];
    return String(a) !== String(b);
  });
  ["manual","deleted","isNews","isDec"].forEach(function(f){ if(!!w[f] !== !!g[f]) off.push(f); });
  if((w.amount||0) !== (g.amount||0)) off.push("amount");
  if(JSON.stringify(w.deps||[]) !== JSON.stringify(g.deps||[])) off.push("deps");
  if((w.brief||"") !== (g.brief||"")) off.push("brief");
  if(off.length) diffs.push(w.id+": "+off.join(","));
  else same++;
});
ok("and every field of every one of them matches", diffs.length === 0,
   diffs.length ? JSON.stringify(diffs.slice(0, 12)) : same+" tasks");

console.log("");
console.log(bad ? (bad+" failing") : "the database is the board");
process.exit(bad ? 1 : 0);
