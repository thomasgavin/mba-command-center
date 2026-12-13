/* Build the first contents of the database, once.
     node relay/seed.mjs <outdir>
   writes numbered payload files, which .github/workflows/relay-seed.yml posts
   to the relay's /agent/reply -- the same door a Claude run already writes
   through, so the seed lands by the path everything else lands by and every
   device hears about it on its open socket as it goes in.

   It was going to be `wrangler d1 execute --file=seed.sql`, and that is still
   the shorter sentence. The repository's CLOUDFLARE_API_TOKEN has no D1
   permission -- the API answers 7403, "not authorized to access this service"
   -- and a seed that needs a new token is a seed that waits for somebody to
   make one. Going in through the relay needs nothing the deploy does not
   already have, and it exercises the merge on the way past rather than writing
   behind its back.

   The board that exists the day this runs is not SEED and never was. SEED is
   the baseline; what he has actually done to it lives as `changed[]` entries
   in the files under claude-inbox/ and in whatever the relay is holding now.
   A seed built from SEED alone would hand him back a board where a task he
   closed in October is open again, which is the one failure this migration is
   not allowed to have.

   So: start from SEED, fold every `changed[]` over it by newest `at` per item
   -- exactly the rule the page and the relay both merge by -- and write the
   result out as rows. The map and the briefs come from the same files; they
   have no baseline to be folded onto, so newest clock per id is the whole of
   it.

   It reads the repository rather than the network, because the cloud sessions
   cannot reach workers.dev. A fresh snapshot taken by the runner (see
   .github/workflows/relay-backup.yml) is dropped into backup/ and is read here
   like any other file, so "the live board" is as current as the last backup
   rather than as current as the last daily archive. */
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

var ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");

/* SEED is a literal in index.html and there is no second copy of it. Slicing
   the text and evaluating that one array keeps it that way: a duplicate of
   sixty tasks in a .json beside it would be out of date by the afternoon. */
function seed(){
  var src = readFileSync(join(ROOT, "index.html"), "utf8");
  var a = src.indexOf("\nvar SEED=[");
  if(a < 0) throw new Error("SEED is not where it was");
  var b = src.indexOf("\n];", a);
  if(b < 0) throw new Error("SEED does not end where it should");
  var body = src.slice(a + "\nvar SEED=".length, b + 2);
  return (0, eval)("(" + body + ")");
}

/* The same shape `load()` builds in the page, so what goes into the database is
   what the board would have shown. */
function baseline(){
  var items = {};
  seed().forEach(function(s){
    items[s.id] = {
      id:s.id, title:s.t, track:s.k, status:s.s, priority:s.p, due:s.d,
      deps:s.dep||[], brief:s.n||"", url:s.u||"", amount:s.amt||0,
      snoozes:0, origDue:null, manual:false, deleted:false,
      effort:s.ef||null, doneAt:null,
      isNews:!!s.nw, isDec:!!s.dc, newsState:null, at:null
    };
  });
  return items;
}

var DF = ["title","status","due","priority","snoozes","origDue","manual",
          "deleted","effort","doneAt","newsState"];

function files(){
  var out = [];
  [["claude-inbox", /\.json$/], ["backup", /\.json$/]].forEach(function(p){
    var dir = join(ROOT, p[0]);
    if(!existsSync(dir)) return;
    readdirSync(dir).forEach(function(n){
      if(!p[1].test(n)) return;
      try{ out.push({name:p[0]+"/"+n, pay:JSON.parse(readFileSync(join(dir, n), "utf8"))}); }
      catch(e){ }
    });
  });
  return out;
}

var items = baseline(), kb = {}, news = {}, notes = {}, seen = 0, skipped = {};
var SEEDOF = baseline();   /* a second untouched copy, for reverts */

files().sort(function(a,b){
  return String(a.pay.exportedAt||"").localeCompare(String(b.pay.exportedAt||""));
}).forEach(function(f){
  var pay = f.pay;
  if(!pay || typeof pay !== "object") return;
  seen++;
  (pay.changed||[]).forEach(function(c){
    if(!c || !c.id) return;
    var i = items[c.id];
    /* An id SEED no longer carries is a task he retired. The page drops it on
       load for the same reason: there is nothing for the change to be a change
       to. */
    if(!i){ skipped[c.id] = (skipped[c.id]||0)+1; return; }
    var theirs = c.at || pay.exportedAt || "";
    if(i.at && theirs <= i.at) return;
    if(c.seed){
      /* back to the baseline: the one patch that replaces rather than merges */
      var s = SEEDOF[c.id];
      DF.forEach(function(k){ i[k] = s[k]; });
    }else{
      DF.forEach(function(k){ if(c[k] !== undefined) i[k] = c[k]; });
    }
    i.at = theirs;
  });
  (pay.notes||[]).forEach(function(n){
    if(!n || !n.id) return;
    var had = notes[n.id];
    if(had && had.answered && !n.answered) return;
    notes[n.id] = n;
  });
  (pay.kb||[]).forEach(function(n){
    if(!n || !n.id) return;
    var had = kb[n.id];
    if(!had || (n.at||"") > (had.at||"")) kb[n.id] = n;
  });
  (pay.news||[]).forEach(function(n){
    if(!n || !n.id) return;
    var had = news[n.id];
    if(!had || (n.at||"") > (had.at||"")) news[n.id] = n;
  });
});

/* ---------- out as payloads ----------

   One file for the tasks and the thread, then the map and the briefs in slices
   under the relay's cap. The cap is what makes this a loop rather than one
   post: the briefs alone are sixty-nine editions and well past it, which is the
   same wall his messages hit in October.

   `op:"seed"` is read by the relay in one place only -- it writes no audit-log
   line for a payload carrying it. The migration is not a change to the board,
   and seventy-three rows saying a title appeared from nothing would bury the
   three or four lines a day the log exists for. */
import { writeFileSync, mkdirSync } from "node:fs";

var OUT = process.argv[2];
if(!OUT){ process.stderr.write("usage: node relay/seed.mjs <outdir>\n"); process.exit(2); }
mkdirSync(OUT, {recursive:true});

var SEEDAT = "2026-10-01T00:00:00.000Z";   /* an item nobody has touched still needs a clock */
var CHUNK  = 60 * 1024;                     /* under the relay's 96 KiB, with room for the rest */
var now = new Date().toISOString();
var out = [], n = 0;

function write(pay){
  pay.v = 1;
  pay.op = "seed";
  pay.exportedAt = now;
  pay.source = "relay/seed.mjs";
  if(!pay.notes) pay.notes = [];
  if(!pay.changed) pay.changed = [];
  n++;
  var name = OUT+"/"+("0"+n).slice(-2)+".json";
  writeFileSync(name, JSON.stringify(pay));
  out.push(name+"  "+JSON.stringify(pay).length+" bytes");
}

/* The tasks go whole -- every column, not the diff a board publish carries --
   because this is the one payload that has to create the rows rather than
   change them. */
var full = Object.keys(items).sort().map(function(k){
  var i = items[k];
  return {id:i.id, title:i.title, track:i.track, status:i.status, priority:i.priority,
          due:i.due, deps:i.deps||[], brief:i.brief||"", url:i.url||"",
          amount:i.amount||0, snoozes:i.snoozes||0, origDue:i.origDue||null,
          manual:!!i.manual, deleted:!!i.deleted, effort:i.effort||null,
          doneAt:i.doneAt||null, isNews:!!i.isNews, isDec:!!i.isDec,
          newsState:i.newsState||null, at:i.at || SEEDAT};
});
var cut = new Date(Date.now()-7*86400000).toISOString();
var keptNotes = Object.keys(notes).sort().map(function(k){ return notes[k]; })
                 .filter(function(x){ return (x.createdAt||"") > cut; });

/* The tasks are split too: seventy-three of them with their briefs is past the
   cap on its own. */
function slice(list, into){
  var cur = [];
  list.forEach(function(x){
    cur.push(x);
    if(JSON.stringify(cur).length > CHUNK){ cur.pop(); write(into(cur)); cur = [x]; }
  });
  if(cur.length) write(into(cur));
}
slice(full, function(c){ return {changed:c}; });
write({notes:keptNotes});
slice(Object.keys(kb).sort().map(function(k){ return kb[k]; }), function(c){ return {kb:c}; });
slice(Object.keys(news).sort().map(function(k){ return news[k]; }).map(function(x){
  var copy = {}; Object.keys(x).forEach(function(f){ if(f!=="read") copy[f]=x[f]; });
  return copy;
}), function(c){ return {news:c}; });

/* What the verifier compares the relay's answer against, so there is one
   implementation of "what the board is" rather than two. */
writeFileSync(OUT+"/expected.json", JSON.stringify({
  items: full, notes: keptNotes.length,
  kb: Object.keys(kb).length, news: Object.keys(news).length
}, null, 1));

process.stdout.write(out.join("\n")+"\n");
process.stderr.write("files "+seen+", items "+Object.keys(items).length+
  " (ignored changes for retired ids: "+(Object.keys(skipped).sort().join(" ")||"none")+"), notes "+
  keptNotes.length+", kb "+Object.keys(kb).length+", news "+Object.keys(news).length+"\n");
