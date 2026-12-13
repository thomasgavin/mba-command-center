/* The audit log, driven against a fake GitHub and a fake Durable Object store.
   node checks/relay-history-check.mjs
   The relay is the one part of this repo a browser check cannot reach, and the
   log is the one part of the relay that writes to the repo on its own. */
import { Board } from "../relay/worker.js";
import { mkDB } from "./d1stub.mjs";
import { fileURLToPath } from "node:url";
var SCHEMA = fileURLToPath(new URL("../relay/migrations/0001_init.sql", import.meta.url));

var bad = 0;
function ok(name, pass, detail){
  if(!pass) bad++;
  console.log((pass?"PASS  ":"FAIL  ")+name+(detail?"  "+detail:""));
}

/* a GitHub that remembers files, with real shas and real 422s */
var repo = {}, calls = [];
var ghMock = async function(url, init){
  init = init||{};
  var u = String(url), m = /contents\/(.+?)(\?|$)/.exec(u);
  var path = m ? decodeURIComponent(m[1]) : "";
  calls.push(init.method||"GET");
  if(/dispatches/.test(u)) return new Response("{}", {status:204});
  if((init.method||"GET")==="GET"){
    if(repo[path]!==undefined)
      return new Response(JSON.stringify({content:btoa(unescape(encodeURIComponent(repo[path]))),sha:"sha-"+path}),{status:200});
    // a directory listing
    var kids=Object.keys(repo).filter(k=>k.startsWith(path+"/"));
    if(kids.length) return new Response(JSON.stringify(
      kids.map(k=>({name:k.slice(path.length+1),sha:"sha-"+k,path:k}))),{status:200});
    return new Response("{}", {status:404});
  }
  var body = JSON.parse(init.body||"{}");
  if(init.method==="PUT"){
    if(repo[path]!==undefined && !body.sha) return new Response("exists",{status:422});
    repo[path]=decodeURIComponent(escape(atob(body.content)));
    return new Response(JSON.stringify({commit:{sha:"c1"}}),{status:200});
  }
  if(init.method==="DELETE"){ delete repo[path]; return new Response("{}",{status:200}); }
  return new Response("{}", {status:200});
};
globalThis.fetch = ghMock;

function mkBoard(){
  var store = new Map();
  var ctx = { storage:{
    get: async k=>store.get(k),
    put: async (k,v)=>{ store.set(k,v); },
    delete: async ks=>{ (Array.isArray(ks)?ks:[ks]).forEach(k=>store.delete(k)); },
    list: async o=>{ var m=new Map(); for(var [k,v] of store) if(k.startsWith(o.prefix)) m.set(k,v); return m; },
    setAlarm: async ()=>{}, getAlarm: async ()=>null
  }, acceptWebSocket(){}, };
  /* The log lives in the `history` table now, so every board in here needs a
     database. A Board with no DB binding is a different code path on purpose
     -- the relay keeps working without one -- and it is checked on its own
     below rather than by accident here. */
  return new Board(ctx, {GH_TOKEN:"t", DB:mkDB(SCHEMA)});
}

var DAY = 86400000;
/* The day under test is today, not a date typed into the file. It was
   2026-10-04, and on 3 November 2026 that day fell out of the 30-day window --
   so `pruneHistory` correctly deleted the file the earlier half of this check
   had just written, and two checks went red for being older than the thing
   they were testing. A check with a date in it has an expiry date. */
var T0 = new Date().toISOString().slice(0,10);
var b = mkBoard();

/* --- a day of edits from both sides --- */
await b.fold({exportedAt:T0+"T09:00:00.000Z", changed:[
  {id:"sbi-sanction", title:"SBI Global Ed-Vantage sanction letter",
   status:"doing", due:"2026-10-24", at:T0+"T09:00:00.000Z"}
]}, "board");
await b.fold({exportedAt:T0+"T11:30:00.000Z", changed:[
  {id:"sbi-sanction", title:"SBI Global Ed-Vantage sanction letter",
   status:"doing", due:"2026-11-20", effort:"wait", at:T0+"T11:30:00.000Z"}
]}, "claude");
await b.fold({exportedAt:T0+"T12:00:00.000Z", changed:[
  {id:"poa|exec", title:"Execute PoA at SBI\nHindon branch",
   deleted:true, at:T0+"T12:00:00.000Z"}
]}, "board");

var h = await b.histRows();
ok("only the fields worth auditing are logged",
   h.every(x=>["Title","Status","Due","Priority","Effort","Deleted"].indexOf(x.f)>=0),
   JSON.stringify(h.map(x=>x.f)));
/* The first time the relay sees an item it holds no previous value, so every
   field in that payload reads as a change from nothing. Picked by name rather
   than by position: HIST_FIELDS decides the order within one payload, and a
   check that encodes that order breaks every time a field is added. */
var h0 = h.find(x=>x.f==="Status");
ok("a first value reads as a change from nothing",
   !!h0 && h0.a==="—" && h0.b==="In progress", JSON.stringify(h0||h[0]));
ok("only what moved is recorded, not the whole row",
   h.filter(x=>x.at==="2026-11-20"||false).length===0 &&
   h.filter(x=>x.at.startsWith(T0+"T11:30")).map(x=>x.f).sort().join(",")==="Due,Effort",
   JSON.stringify(h.filter(x=>x.at.startsWith(T0+"T11:30")).map(x=>x.f)));
ok("who did it is kept", h.some(x=>x.by==="you") && h.some(x=>x.by==="Claude"),
   JSON.stringify(h.map(x=>x.by)));

/* A sparse patch is the shape every board pass actually writes -- closing a
   task is {id,at,status,manual,doneAt} and nothing else -- and the fold used to
   replace the snapshot row with it. Two things broke at once: the log said the
   title, the due date, the priority and the effort had all gone to "—" on a
   pass that moved only a status, and said nothing about the status; and the
   snapshot, which is what the daily archive publishes and what /agent/pull
   hands the next run, was left holding a task with no name and no date.
   The payloads above all carry the title, which is why this was never caught.  */
var bSparse = mkBoard();
await bSparse.fold({exportedAt:"2026-10-05T09:00:00.000Z", changed:[
  {id:"vmock-cv", title:"Upload your CV to VMock for the SMART score",
   status:"todo", due:"2026-10-18", priority:"High", effort:"hours",
   at:"2026-10-05T09:00:00.000Z"}
]}, "board");
await bSparse.fold({exportedAt:"2026-10-05T10:00:00.000Z", changed:[
  {id:"vmock-cv", status:"done", manual:true, doneAt:"2026-10-05",
   at:"2026-10-05T10:00:00.000Z"}
]}, "claude");
var hs = (await bSparse.histRows())
         .filter(x=>x.at.startsWith("2026-10-05T10:00"));
ok("a sparse patch logs the field it moved",
   hs.length===1 && hs[0].f==="Status" && hs[0].a==="To do" && hs[0].b==="Done",
   JSON.stringify(hs));
ok("and does not report the fields it left alone as emptied",
   hs.every(x=>x.b!=="\u2014"), JSON.stringify(hs.map(x=>[x.f,x.b])));
ok("and the row it names is still the task's own name",
   hs.length===1 && hs[0].title==="Upload your CV to VMock for the SMART score",
   JSON.stringify(hs.map(x=>x.title)));
var snapS = (await bSparse.ctx.storage.get("snap")).items["vmock-cv"];
ok("and the snapshot keeps the fields the patch did not carry",
   snapS.title==="Upload your CV to VMock for the SMART score" &&
   snapS.due==="2026-10-18" && snapS.priority==="High" && snapS.effort==="hours" &&
   snapS.status==="done" && snapS.doneAt==="2026-10-05",
   JSON.stringify(snapS));
/* a revert is the one patch that must replace rather than merge: the relay has
   no SEED to resolve it against, so stale fields under a seed marker would be
   worse than a row that says only "back to SEED" */
await bSparse.fold({exportedAt:"2026-10-05T11:00:00.000Z", changed:[
  {id:"vmock-cv", seed:true, at:"2026-10-05T11:00:00.000Z"}
]}, "board");
var snapR = (await bSparse.ctx.storage.get("snap")).items["vmock-cv"];
ok("but a revert replaces the row rather than merging onto it",
   snapR.seed===true && snapR.status===undefined && snapR.title===undefined,
   JSON.stringify(snapR));

/* --- written out --- */
var w = await b.writeHistory();
ok("a day is written", w.days===1 && w.lines===h.length, JSON.stringify(w));
var md = repo["history/"+T0+".md"];
ok("the file is a readable table", new RegExp("^# "+T0).test(md) && /\| Time \(UTC\) \| Task \| Change \| By \|/.test(md), (md||"").slice(0,60));
ok("a pipe in a title cannot split the row",
   md.indexOf("poa\\|exec")<0 && md.split("\n").filter(l=>/^\| \d{2}:\d{2}/.test(l)).every(l=>l.split("|").length===6),
   JSON.stringify(md.split("\n").filter(l=>/^\| \d{2}:\d{2}/.test(l))));
ok("a newline in a title cannot end the row", md.indexOf("SBI\nHindon")<0 && md.indexOf("SBI Hindon")>=0);
ok("the pending list is cleared once written",
   (await b.histRows()).length===0);

/* --- the alarm firing twice in a day adds, never replaces --- */
await b.fold({exportedAt:T0+"T15:00:00.000Z", changed:[
  {id:"deposit", title:"EUR 12,000 tuition deposit paid", priority:"Low",
   at:T0+"T15:00:00.000Z"}
]}, "board");
await b.writeHistory();
var md2 = repo["history/"+T0+".md"];
ok("a second write that day keeps the first entries",
   /09:00/.test(md2) && /15:00/.test(md2), JSON.stringify(md2.split("\n").filter(l=>/^\| \d/.test(l))));
ok("and does not duplicate them", (function(){
     var rows=md2.split("\n").filter(l=>/^\| \d{2}:\d{2}/.test(l));
     return new Set(rows).size===rows.length && rows.length===9;
   })(), JSON.stringify(md2.split("\n").filter(l=>/^\| \d{2}:\d{2}/.test(l)).length));
ok("rows stay in time order",
   (function(){ var t=md2.split("\n").filter(l=>/^\| \d{2}:\d{2}/.test(l)).map(l=>l.slice(2,7));
     return JSON.stringify(t)===JSON.stringify(t.slice().sort()); })());

/* --- the window --- */
var old = new Date(Date.now()-40*DAY).toISOString().slice(0,10);
var recent = new Date(Date.now()-5*DAY).toISOString().slice(0,10);
repo["history/"+old+".md"] = "# "+old+"\n";
repo["history/"+recent+".md"] = "# "+recent+"\n";
var gone = await b.pruneHistory();
ok("a day past the window is deleted", gone===1 && repo["history/"+old+".md"]===undefined, String(gone));
ok("a day inside it is kept", repo["history/"+recent+".md"]!==undefined);
ok("and the day just written is kept", repo["history/"+T0+".md"]!==undefined);

/* --- GitHub being down must not take the chat with it --- */
var b2 = mkBoard();
globalThis.fetch = async ()=>{ throw new Error("github is down"); };
await b2.fold({exportedAt:T0+"T09:00:00.000Z", changed:[
  {id:"x", title:"T", status:"done", at:T0+"T09:00:00.000Z"}]}, "board");
var threw=false;
try{ await b2.writeHistory(); await b2.pruneHistory(); }catch(e){ threw=true; }
ok("a GitHub outage does not throw", !threw);
/* two entries now, not one: a first sighting logs the title as well as the
   status, and a rename is exactly what this log is for */
ok("and the unwritten entries are kept for the next run",
   (await b2.histRows()).length===2);

/* --- the mind map has to survive the Worker being deleted ---
   The daily archive is the only copy of the map that lives outside a Durable
   Object. Tasks rebuild from SEED and notes expire at seven days, but what he
   knows exists nowhere else, so an archive that quietly dropped it would be a
   backup that backs up everything except the irreplaceable part. */
globalThis.fetch = ghMock;   /* the outage test above left a throwing fetch behind */
var b3 = mkBoard();
await b3.fold({exportedAt:T0+"T09:00:00.000Z", changed:[], notes:[], kb:[
  {id:"k1", label:"VMock", body:"Scores a CV.", cat:"work", at:T0+"T09:00:00.000Z"}]}, "board");
await b3.fold({exportedAt:T0+"T10:00:00.000Z", changed:[], notes:[], kb:[
  {id:"k1", label:"VMock", body:"Scores a CV and says what to fix.", cat:"work", at:T0+"T10:00:00.000Z"},
  {id:"k2", label:"CDC", cat:"work", at:T0+"T10:00:00.000Z"}]}, "board");
/* an older copy arriving late must not undo the newer one */
await b3.fold({exportedAt:T0+"T10:30:00.000Z", changed:[], notes:[], kb:[
  {id:"k1", label:"VMock", body:"stale", cat:"work", at:T0+"T08:00:00.000Z"}]}, "board");
var snap3 = await b3.ctx.storage.get("snap");
ok("the relay folds the mind map", Object.keys(snap3.kb||{}).length===2, JSON.stringify(Object.keys(snap3.kb||{})));
ok("and newest clock wins, as it does on the board",
   snap3.kb.k1.body==="Scores a CV and says what to fix.", snap3.kb.k1.body);
await b3.alarm();
var arch = Object.keys(repo).filter(function(k){ return /^claude-inbox\/.*\.json$/.test(k); });
var body = arch.length ? JSON.parse(repo[arch[arch.length-1]]) : {};
ok("and the daily archive carries it into the repo",
   (body.kb||[]).length===2, JSON.stringify((body.kb||[]).map(function(n){return n.id;})));

console.log("\n"+bad+" failing");
process.exit(bad?1:0);
