/* The board in D1, driven against a real SQL engine and a fake GitHub.
     node checks/relay-db-check.mjs

   The page is checked in a browser and the audit log has a check of its own.
   This one is about the thing underneath both: a row per task, and a fold that
   lays a sparse patch over the row it already holds. Every assertion here was
   a rule the blob already followed -- newest clock wins, a patch says nothing
   about the fields it leaves out, a note is immutable except for being
   answered -- and the whole risk of moving the board into tables is that one of
   them quietly stops being true in SQL. */
import { Board } from "../relay/worker.js";
import { mkDB } from "./d1stub.mjs";
import { fileURLToPath } from "node:url";

var SCHEMA = fileURLToPath(new URL("../relay/migrations/0001_init.sql", import.meta.url));
var bad = 0;
function ok(name, pass, detail){
  if(!pass) bad++;
  console.log((pass?"PASS  ":"FAIL  ")+name+(detail?"  "+detail:""));
}

/* a GitHub that takes writes and remembers them, so the archive can be read */
var repo = {};
globalThis.fetch = async function(url, init){
  init = init||{};
  var u = String(url), m = /contents\/(.+?)(\?|$)/.exec(u);
  var path = m ? decodeURIComponent(m[1]) : "";
  if(/dispatches/.test(u)) return new Response("{}", {status:204});
  if((init.method||"GET")==="GET"){
    if(repo[path]!==undefined)
      return new Response(JSON.stringify({content:btoa(repo[path]),sha:"s"}),{status:200});
    var kids=Object.keys(repo).filter(k=>k.startsWith(path+"/"));
    if(kids.length) return new Response(JSON.stringify(
      kids.map(k=>({name:k.slice(path.length+1),sha:"s",path:k}))),{status:200});
    return new Response("{}", {status:404});
  }
  var body = JSON.parse(init.body||"{}");
  if(init.method==="PUT"){ repo[path]=atob(body.content); return new Response('{"commit":{"sha":"c"}}',{status:200}); }
  if(init.method==="DELETE"){ delete repo[path]; return new Response("{}",{status:200}); }
  return new Response("{}", {status:200});
};

function mkBoard(withDB){
  var store = new Map();
  var ctx = { storage:{
    get: async k=>store.get(k),
    put: async (k,v)=>{ store.set(k,v); },
    delete: async ks=>{ (Array.isArray(ks)?ks:[ks]).forEach(k=>store.delete(k)); },
    list: async o=>{ var m=new Map(); for(var [k,v] of store) if(k.startsWith(o.prefix)) m.set(k,v); return m; },
    setAlarm: async ()=>{}, getAlarm: async ()=>null
  }, acceptWebSocket(){}, getWebSockets(){ return []; } };
  var db = withDB===false ? undefined : mkDB(SCHEMA);
  var b = new Board(ctx, {GH_TOKEN:"t", DB:db});
  b._db = db;
  return b;
}
async function board(b, path){
  var r = await b.fetch(new Request("https://do"+path));
  return {status:r.status, body:await r.json()};
}
function at(iso){ return iso; }

var b = mkBoard();

/* ---------- a task arrives, then a sparse patch lands on it ---------- */
await b.fold({exportedAt:"2026-12-01T09:00:00.000Z", changed:[
  {id:"sbi-sanction", title:"SBI sanction letter", track:"money", status:"doing",
   priority:"High", due:"2026-12-10", effort:"wait", deps:["poa-exec"],
   amount:53000, isNews:false, at:at("2026-12-01T09:00:00.000Z")}
], notes:[]}, "board");
var one = (await board(b,"/board")).body.changed[0];
ok("a task becomes a row", one && one.id==="sbi-sanction" && one.title==="SBI sanction letter",
   JSON.stringify(one));
ok("its fields come back as the board spells them",
   one.status==="doing" && one.priority==="High" && one.due==="2026-12-10" &&
   one.effort==="wait" && one.amount===53000 && Array.isArray(one.deps) && one.deps[0]==="poa-exec",
   JSON.stringify(one));
ok("and it carries its own clock", one.at==="2026-12-01T09:00:00.000Z", String(one.at));

await b.fold({exportedAt:"2026-12-02T10:00:00.000Z", changed:[
  {id:"sbi-sanction", status:"done", manual:true, doneAt:"2026-12-02",
   at:at("2026-12-02T10:00:00.000Z")}
], notes:[]}, "claude");
var two = (await board(b,"/board")).body.changed[0];
/* The bug this schema is most able to reintroduce. A patch that names one
   field must not blank the rest: against the blob, assigning the patch in
   place of the row dropped the title, the date, the priority and the effort,
   and the audit log filled with four rows saying each had gone to "--". */
ok("a sparse patch moves the field it names",
   two.status==="done" && two.manual===true && two.doneAt==="2026-12-02", JSON.stringify(two));
ok("and leaves every field it does not name alone",
   two.title==="SBI sanction letter" && two.due==="2026-12-10" &&
   two.priority==="High" && two.effort==="wait" && two.deps[0]==="poa-exec",
   JSON.stringify(two));

/* ---------- newest clock wins, in both directions ---------- */
await b.fold({exportedAt:"2026-12-02T11:00:00.000Z", changed:[
  {id:"sbi-sanction", status:"todo", due:"2026-11-01", at:at("2026-12-01T12:00:00.000Z")}
], notes:[]}, "board");
var three = (await board(b,"/board")).body.changed[0];
ok("a patch older than the row changes nothing",
   three.status==="done" && three.due==="2026-12-10", JSON.stringify(three));
await b.fold({exportedAt:"2026-12-03T08:00:00.000Z", changed:[
  {id:"sbi-sanction", due:"2026-12-20", at:at("2026-12-03T08:00:00.000Z")}
], notes:[]}, "board");
ok("and a newer one does",
   (await board(b,"/board")).body.changed[0].due==="2026-12-20");

/* The same message arriving twice must cost nothing. The board re-sends every
   changed item on every message; against a plan that counts rows written, an
   upsert per item per message is the one thing here that would not have been
   free. */
var beforeRe = b._db.stats().writes;
await b.fold({exportedAt:"2026-12-03T08:30:00.000Z", changed:[
  {id:"sbi-sanction", due:"2026-12-20", at:at("2026-12-03T08:00:00.000Z")}
], notes:[]}, "board");
ok("the same item at the same clock writes nothing",
   b._db.stats().writes===beforeRe, JSON.stringify({was:beforeRe, now:b._db.stats().writes}));

/* ---------- a field this schema has never heard of ----------
   `extra` is the reason a new field on the board does not need a migration on
   the day it ships. It also has to survive a later patch that says nothing
   about it, or it is worse than not keeping it at all. */
await b.fold({exportedAt:"2026-12-03T09:00:00.000Z", changed:[
  {id:"sbi-sanction", mood:"hopeful", at:at("2026-12-03T09:00:00.000Z")}
], notes:[]}, "board");
ok("an unknown field survives the round trip",
   (await board(b,"/board")).body.changed[0].mood==="hopeful");
await b.fold({exportedAt:"2026-12-03T10:00:00.000Z", changed:[
  {id:"sbi-sanction", priority:"Critical", at:at("2026-12-03T10:00:00.000Z")}
], notes:[]}, "board");
ok("and a later patch that ignores it does not drop it",
   (await board(b,"/board")).body.changed[0].mood==="hopeful");

/* ---------- notes ---------- */
var fresh = new Date(Date.now()-2*86400000).toISOString();
var stale = new Date(Date.now()-9*86400000).toISOString();
await b.fold({exportedAt:"2026-12-03T11:00:00.000Z", changed:[], notes:[
  {id:"n1", createdAt:fresh, from:"you", text:"Did SBI reply?", itemId:"sbi-sanction"},
  {id:"n2", createdAt:stale, from:"claude", text:"Older than the window."}
]}, "board");
var nb = (await board(b,"/board")).body.notes;
ok("a note arrives whole", nb.length===1 && nb[0].text==="Did SBI reply?", JSON.stringify(nb));
ok("and one past the seven days is not served", !nb.some(n=>n.id==="n2"), JSON.stringify(nb.map(n=>n.id)));
await b.fold({exportedAt:"2026-12-03T12:00:00.000Z", changed:[], notes:[
  {id:"n1", createdAt:fresh, from:"you", text:"Did SBI reply?", itemId:"sbi-sanction", answered:true}
]}, "claude");
ok("answering it sticks", (await board(b,"/board")).body.notes[0].answered===true);
await b.fold({exportedAt:"2026-12-03T13:00:00.000Z", changed:[], notes:[
  {id:"n1", createdAt:fresh, from:"you", text:"Did SBI reply?", itemId:"sbi-sanction"}
]}, "board");
/* the other device publishes its own copy, which has not heard about the ack:
   a note is immutable except for being answered, so the richer one wins */
ok("and a copy that never heard about it cannot unanswer it",
   (await board(b,"/board")).body.notes[0].answered===true);

/* ---------- the map and the briefs ---------- */
await b.fold({exportedAt:"2026-12-03T14:00:00.000Z", changed:[], notes:[], kb:[
  {id:"k1", title:"VMock", body:"Scores a CV.", at:"2026-12-03T14:00:00.000Z"}
], news:[
  {id:"w1", period:"daily", date:"2026-12-03", body:"## Today\n- One thing", at:"2026-12-03T14:00:00.000Z", read:true}
]}, "claude");
await b.fold({exportedAt:"2026-12-03T15:00:00.000Z", changed:[], notes:[], kb:[
  {id:"k1", title:"VMock", body:"stale", at:"2026-12-01T00:00:00.000Z"}
]}, "board");
var st = (await board(b,"/board")).body;
ok("the map merges by newest clock", st.kb.length===1 && st.kb[0].body==="Scores a CV.",
   JSON.stringify(st.kb));
ok("a brief is kept whole", st.news.length===1 && /## Today/.test(st.news[0].body));
/* reading Sunday's report on the laptop says nothing about the phone, which is
   why the relay has never stored this flag */
ok("and `read` is not stored, because it belongs to a device", st.news[0].read===undefined,
   JSON.stringify(st.news[0]));

/* ---------- the audit log is rows now ---------- */
var hist = await b.histRows();
ok("every change left a line in the log", hist.length>0, String(hist.length));
ok("a sparse patch logged the field it moved and not the ones it did not",
   hist.filter(h=>h.at==="2026-12-02T10:00:00.000Z").map(h=>h.f).join(",")==="Status",
   JSON.stringify(hist.filter(h=>h.at==="2026-12-02T10:00:00.000Z").map(h=>[h.f,h.a,h.b])));
var w = await b.writeHistory();
ok("the days are written out", w.days>=1, JSON.stringify(w));
ok("and the rows are gone once they are on disk", (await b.histRows()).length===0);

/* ---------- the archive comes out of the database ---------- */
repo = {};
await b.alarm();
var arc = Object.keys(repo).filter(k=>/^claude-inbox\//.test(k));
ok("the daily archive is still committed", arc.length===1, JSON.stringify(arc));
var pay = JSON.parse(repo[arc[0]]);
ok("and it is built from the rows",
   pay.changed.some(c=>c.id==="sbi-sanction" && c.due==="2026-12-20") &&
   pay.kb.length===1 && pay.news.length===1,
   JSON.stringify({items:pay.changed.length, kb:pay.kb.length, news:pay.news.length}));
ok("and it carries both arrays the board insists on",
   Array.isArray(pay.notes) && Array.isArray(pay.changed));

/* ---------- what a Claude run reads ---------- */
var ap = (await board(b,"/agent/pull")).body;
ok("/agent/pull reads the same rows",
   ap.changed.some(c=>c.id==="sbi-sanction" && c.status==="done") && Array.isArray(ap.notes),
   JSON.stringify({items:ap.changed.length, notes:ap.notes.length, seq:ap.seq}));

/* ---------- /state says nothing he wrote ----------
   `?since=0` used to hand back seven days of chat to anyone who knew the
   address. That is the whole of the privacy half of this move, so it is an
   assertion rather than a paragraph. */
var sres = (await board(b,"/state?since=0")).body;
ok("/state carries no backlog", sres.evs===undefined, JSON.stringify(Object.keys(sres)));
ok("and still answers the three things he reads it for",
   "seq" in sres && "lastJob" in sres && "devices" in sres, JSON.stringify(Object.keys(sres)));

/* ---------- a fold does not become a query per field ----------
   D1 counts statements, and a payload may carry 200 changed items. The batch
   is the whole reason this is affordable on the free plan. */
var big = mkBoard();
var many = [];
for(var i=0;i<60;i++) many.push({id:"t"+i, title:"Task "+i, status:"todo",
  due:"2026-12-2"+(i%10), priority:"Medium", at:"2026-12-04T09:00:00.000Z"});
await big.fold({exportedAt:"2026-12-04T09:00:00.000Z", changed:many, notes:[]}, "board");
var stt = big._db.stats();
ok("sixty tasks fold in a handful of round trips", stt.batches<=12 && stt.reads<=4,
   JSON.stringify(stt));
ok("and all sixty are there", (await board(big,"/board")).body.changed.length===60);

/* ---------- no database bound ----------
   The deploy that binds D1 is a different deploy from the one that ships this
   code, and a relay between the two must still carry his chat. */
var none = mkBoard(false);
var nr = await none.fold({exportedAt:"2026-12-04T10:00:00.000Z", changed:[
  {id:"x", title:"T", status:"todo", at:"2026-12-04T10:00:00.000Z"}], notes:[]}, "board");
ok("a relay with no binding still folds", !!nr && !!nr.items && !!nr.items.x, JSON.stringify(nr&&nr.items&&nr.items.x));
ok("and says so rather than pretending", (await board(none,"/board")).status===503);

console.log("");
console.log(bad ? (bad+" failing") : "all good");
process.exit(bad ? 1 : 0);
