/* Did the right board land in the database?
     node relay/seed-verify.mjs <rows.json> <counts.json>

   Both files are wrangler's `--json` output for a query. This rebuilds the
   board the same way relay/seed.mjs does and compares what is in D1 against
   it, field by field, for every task rather than for the ten the plan asked
   for -- ten was the number a person would check by hand, and the whole point
   of writing it down is that a machine does not get bored at eleven.

   The failure it exists for is the one a row count cannot see: a column
   mapped to the wrong field, so every title is empty and every count is
   right. */
import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

var HERE = dirname(fileURLToPath(import.meta.url));
var rowsFile = process.argv[2], countsFile = process.argv[3];
var bad = 0;
function ok(name, pass, detail){
  if(!pass) bad++;
  console.log((pass?"PASS  ":"FAIL  ")+name+(detail?"  "+detail:""));
}

/* wrangler wraps results as [{results:[...]}], and has changed that shape
   before; dig for the first array of objects rather than trusting a path. */
function results(file){
  var j = JSON.parse(readFileSync(file, "utf8"));
  var dig = function(x){
    if(Array.isArray(x)){
      if(x.length && typeof x[0] === "object" && x[0] && !Array.isArray(x[0]) && !("results" in x[0])) return x;
      for(var i=0;i<x.length;i++){ var r = dig(x[i]); if(r) return r; }
      return null;
    }
    if(x && typeof x === "object"){
      if(Array.isArray(x.results)) return x.results;
      for(var k of Object.keys(x)){ var r2 = dig(x[k]); if(r2) return r2; }
    }
    return null;
  };
  return dig(j) || [];
}

/* The board as it ought to be, straight out of the generator, so there is one
   implementation of "what the board is" and not two. */
var sql = execFileSync(process.execPath, [join(HERE, "seed.mjs")], {maxBuffer:64*1024*1024}).toString();
var want = {};
sql.split("\n").filter(function(l){ return l.indexOf("INSERT OR REPLACE INTO items") === 0; })
   .forEach(function(l){
  var m = /VALUES \((.*)\);$/.exec(l);
  if(!m) return;
  /* split on commas outside quotes, '' being an escaped quote */
  var vals = [], cur = "", q = false;
  for(var i=0;i<m[1].length;i++){
    var c = m[1][i];
    if(q){
      if(c==="'" && m[1][i+1]==="'"){ cur+="'"; i++; }
      else if(c==="'"){ q=false; }
      else cur+=c;
    }else{
      if(c==="'") q=true;
      else if(c===",") { vals.push(cur); cur=""; }
      else cur+=c;
    }
  }
  vals.push(cur);
  want[vals[0]] = {id:vals[0], title:vals[1], status:vals[3], priority:vals[4],
                   due:vals[5], effort:vals[6], deleted:vals[14], done_at:vals[18],
                   updated_at:vals[20]};
});

var rows = results(rowsFile), got = {};
rows.forEach(function(r){ got[r.id] = r; });

var counts = results(countsFile)[0] || {};
console.log("counts  "+JSON.stringify(counts));
ok("every task in the board is a row in the database",
   Object.keys(want).length === Object.keys(got).length,
   "board "+Object.keys(want).length+", database "+Object.keys(got).length);
ok("and the map came with it", (counts.kb|0) > 0, String(counts.kb));
ok("and the briefs did too", (counts.news|0) > 0, String(counts.news));

var same = 0, diffs = [];
Object.keys(want).forEach(function(id){
  var a = want[id], b = got[id];
  if(!b){ diffs.push(id+": missing"); return; }
  var fields = ["title","status","due","priority","effort","done_at","updated_at"];
  var off = fields.filter(function(f){
    var av = a[f] === "NULL" ? null : a[f];
    var bv = (b[f] === undefined || b[f] === "") ? (b[f] === "" ? "" : null) : b[f];
    if(av === null && bv === null) return false;
    return String(av) !== String(bv);
  });
  var adel = a.deleted === "1", bdel = !!b.deleted;
  if(adel !== bdel) off.push("deleted");
  if(off.length) diffs.push(id+": "+off.join(","));
  else same++;
});
ok("every field of every task matches", diffs.length === 0,
   diffs.length ? JSON.stringify(diffs.slice(0, 12)) : same+" tasks");

console.log("");
console.log(bad ? (bad+" failing") : "the database is the board");
process.exit(bad ? 1 : 0);
