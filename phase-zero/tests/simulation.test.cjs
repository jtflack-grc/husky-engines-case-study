"use strict";
const test=require("node:test"), assert=require("node:assert/strict");
const E=require("../../docs/sim/engine.js"),P=require("../../docs/sim/husky.js"),R=require("../data/husky.json");
const character={name:"Case Practitioner",role:"lead",avatar:"emerald"};
const start=(role="lead")=>E.newRun(P,{...character,role});
const opened=(role="lead")=>E.choose(P,start(role),"mandate","scope");
const scene=id=>E.getScene(P,id);
test("scenario references original register and each critical decision has an escalation option",()=>assert.equal(E.validateScenario(P,R),true));
test("only the sponsor meeting opens initially; source references are read-only",()=>{
 const run=start();assert.deepEqual(P.scenes.filter(s=>E.available(P,run,s)).map(s=>s.id),["mandate"]);assert.throws(()=>E.choose(P,run,"safety","escalate"),/Prerequisites/);assert.deepEqual(E.evidence(P,run),["S01","S02"]);
});
test("player identity and role validation",()=>{
 assert.throws(()=>E.newRun(P,{...character,name:""}));assert.throws(()=>E.newRun(P,{...character,role:"unknown"}));assert.throws(()=>E.newRun(P,{...character,avatar:"unknown"}));
 assert.equal(E.newRun(P,{...character,name:"  Test User  "}).player.name,"Test User");
});
test("role specialties change packet review costs without changing source content",()=>{
 const a=opened("auditor"),b=opened("lead");
 assert.equal(E.reviewCost(P,a,scene("identity")),0);assert.equal(E.reviewCost(P,b,scene("identity")),1);
 const aa=E.review(P,a,"identity"),bb=E.review(P,b,"identity");
 assert.deepEqual(E.evidence(P,aa),E.evidence(P,bb));assert.equal(E.remaining(P,aa).blocks,E.remaining(P,bb).blocks+1);
 assert.throws(()=>E.review(P,aa,"identity"));
});
test("opening discovery unlocks base encounters; cross-functional follow-up depends on decisions",()=>{
 let run=opened();assert.equal(E.available(P,run,scene("portal")),false);assert.equal(E.available(P,run,scene("identity")),true);
 run=E.choose(P,run,"identity","boundary");assert.equal(E.available(P,run,scene("portal")),true);
});
test("time-triggered board event is unlocked by work effort, not real time",()=>{
 let run=opened();assert.equal(E.available(P,run,scene("board")),false);
 run=E.review(P,run,"safety");run=E.choose(P,run,"safety","escalate");
 run=E.review(P,run,"blackout");run=E.choose(P,run,"blackout","escalate");
 assert.equal(E.spent(run),7);assert.equal(E.available(P,run,scene("board")),true);
});
test("evidence acquired after a decision is not credited retroactively; revisions retain history",()=>{
 let run=opened();run=E.choose(P,run,"identity","population","Test uncertainty");
 assert.deepEqual(E.recent(run,"identity").missing,["S04","S05"]);
 run=E.review(P,run,"identity");assert.deepEqual(E.recent(run,"identity").missing,["S04","S05"]);
 run=E.choose(P,run,"identity","boundary");assert.equal(E.recent(run,"identity").supersedes,"population");assert.deepEqual(E.recent(run,"identity").missing,[]);
 assert.equal(E.summarize(P,run,R).all.filter(x=>x.scene==="identity").length,2);
 assert.throws(()=>E.choose(P,run,"identity","population"),/Already recorded/);
});
test("hypothetical purchases reduce budget and cannot overcommit",()=>{
 let run=opened();run=E.choose(P,run,"identity","buy");run=E.choose(P,run,"cloud","buy");
 run=E.review(P,run,"safety");assert.equal(E.remaining(P,run).budget,55000);
 assert.match(E.reasonUnavailable(P,run,"resources","buy"),/Exceeds/);assert.throws(()=>E.choose(P,run,"resources","buy"));
 run=E.choose(P,run,"resources","hire");assert.equal(E.remaining(P,run).hires,0);assert.equal(E.remaining(P,run).budget,55000);
 assert.throws(()=>E.choose(P,run,"resources","hire"));
});
test("urgent triage and targeted evidence requests do not release gates",()=>{
 let run=opened("security");run=E.review(P,run,"safety");run=E.choose(P,run,"safety","escalate");
 run=E.review(P,run,"blackout");run=E.choose(P,run,"blackout","quality");
 const snapshot=E.summarize(P,run,R);
 assert.equal(snapshot.critical.every(x=>x.done),true);assert.deepEqual(snapshot.requested,["E04","E05","E06","E09"]);assert.equal(snapshot.gates.every(x=>x.state==="held"),true);
});
test("all cautionary decisions can still leave all gates held; no numerical compliance score",()=>{
 let run=opened();run=E.choose(P,run,"identity","accept");
 const s=E.summarize(P,run,R);assert.equal(s.flags[0].flag,"unsupported-control");assert.equal(s.gates.every(g=>g.state==="held"),true);assert.equal("score" in s,false);
});
test("role preference is not authority; original register is immutable",()=>{
 const before=JSON.stringify(R);let run=opened("security");run=E.review(P,run,"safety");run=E.choose(P,run,"safety","narrow");E.summarize(P,run,R);E.report(P,run,R);assert.equal(JSON.stringify(R),before);
});
test("work blocks cannot become negative and exhaustion permits completion",()=>{
 let run=opened();
 for (const sc of P.scenes){if(!E.available(P,run,sc))continue; if(E.canReview(P,run,sc.id))run=E.review(P,run,sc.id);for(const op of sc.options){if(!E.reasonUnavailable(P,run,sc.id,op.id)){run=E.choose(P,run,sc.id,op.id);break;}}}
 assert.ok(E.remaining(P,run).blocks>=0);assert.ok(E.remaining(P,run).budget>=0);
 const done=E.finish(P,run);assert.equal(done.finished,true);assert.throws(()=>E.choose(P,done,"mandate","promise"),/completed/);
});
test("save restoration replays inputs, recomputes resource effects and rejects invalid logs",()=>{
 let run=opened("grc");run=E.review(P,run,"cloud");run=E.choose(P,run,"cloud","inventory","Track both accounts");
 const parsed=JSON.parse(JSON.stringify(run));assert.deepEqual(E.restore(P,parsed),run);
 parsed.log.at(-1).cost=0;parsed.log.at(-1).evidence=["FAKE"];assert.deepEqual(E.restore(P,parsed),run);
 parsed.log.at(-1).scene="unknown";assert.throws(()=>E.restore(P,parsed));assert.throws(()=>E.restore(P,{...run,version:"bad"}));
});
test("report explicitly distinguishes simulated claims and preserves authored rationale and outstanding requests",()=>{
 let run=opened();run=E.review(P,run,"identity");run=E.choose(P,run,"identity","population","Need verified population");run=E.finish(P,run);
 const report=E.report(P,run,R);assert.match(report,/Simulation only/);assert.match(report,/Need verified population/);assert.match(report,/E02 .*not received/);assert.match(report,/G04 .*HELD/);assert.match(report,/No actual systems were tested/);
});
