/* A real SQL engine standing in for D1, so the relay's merge can be driven in
   node without wrangler and without the network.

   It is `node:sqlite`, which is the same engine D1 is, rather than a Map
   pretending to be a database -- the whole point of moving the board into
   tables is the read-modify-write in `foldDB`, and that is written in SQL.
   An upsert with a WHERE on the conflict clause either behaves or it does not,
   and only an engine can say which.

   The shape is D1's: prepare().bind().all()/run()/first(), and batch() taking
   a list of bound statements. Nothing here is clever; everything that is not
   exercised by a check is left out on purpose. */
import { DatabaseSync } from "node:sqlite";
import { readFileSync } from "node:fs";

export function mkDB(schemaPath){
  var sdb = new DatabaseSync(":memory:");
  sdb.exec(readFileSync(schemaPath, "utf8"));
  var reads = 0, writes = 0, batches = 0;

  function run(sql, params){
    var st = sdb.prepare(sql);
    if(/^\s*select/i.test(sql)){ reads++; return {results: st.all.apply(st, params), success:true}; }
    writes++; st.run.apply(st, params);
    return {results: [], success:true};
  }
  function stmt(sql, params){
    var self = {
      bind: function(){ return stmt(sql, Array.prototype.slice.call(arguments)); },
      all:  async function(){ return run(sql, params); },
      run:  async function(){ return run(sql, params); },
      first:async function(){ var r = run(sql, params); return r.results[0] || null; },
      /* what batch() calls; D1 runs a batch as one implicit transaction, and
         the only thing a check can see of that is the order */
      _go:  function(){ return run(sql, params); }
    };
    return self;
  }
  return {
    prepare: function(sql){ return stmt(sql, []); },
    batch: async function(sts){ batches++; return sts.map(function(s){ return s._go(); }); },
    /* what the checks assert on: a fold must not turn into a query per field */
    stats: function(){ return {reads:reads, writes:writes, batches:batches}; },
    sql: function(q){ return sdb.prepare(q).all(); }
  };
}
