// Scenario-independent turn engine; no DOM, network, storage or random outcomes.
(function (root) {
  const copy = v => JSON.parse(JSON.stringify(v));
  const invariant = (ok, message) => { if (!ok) throw new Error(message); };
  const unique = xs => [...new Set(xs)];
  const lookup = (xs, id) => xs.find(x => x.id === id);
  const array = x => Array.isArray(x) ? x : [];
  const safeName = s => String(s ?? "").trim().slice(0,48);
  const getScene = (p,id) => lookup(p.scenes,id);
  const getRole = (p,id) => lookup(p.roles,id);
  const getOption = (scene,id) => lookup(scene.options,id);
  const recent = (run,id) => run.log.filter(x=>x.type==="decision"&&x.scene===id).at(-1);
  const done = run => unique(run.log.filter(x=>x.type==="decision").map(x=>x.scene));
  const latest = run => done(run).map(id=>recent(run,id));
  const spent = run => run.log.reduce((n,x)=>n+(x.cost||0),0);
  const money = run => run.log.reduce((n,x)=>n+(x.spend||0),0);
  const hires = run => run.log.reduce((n,x)=>n+(x.hire||0),0);
  const evidence = (p,run) => unique([...p.initialEvidence,...run.log.filter(x=>x.type==="review").flatMap(x=>x.evidence)]);
  const reviewed = (run,id) => run.log.some(x=>x.type==="review"&&x.scene===id);
  const remaining = (p,run) => ({blocks:p.limits.blocks-spent(run),budget:p.limits.budget-money(run),hires:p.limits.hires-hires(run)});
  const available = (p,run,scene) => array(scene.after).every(id=>done(run).includes(id)) &&
    (!array(scene.any).length || scene.any.some(id=>done(run).includes(id))) && spent(run)>=(scene.minBlocks||0);
  function validateScenario(p,r) {
    invariant(p&&p.id&&p.version&&p.title&&p.limits,"Scenario metadata required");
    for(const k of ["blocks","budget","hires"]) invariant(Number.isInteger(p.limits[k])&&p.limits[k]>=0,"Invalid limit "+k);
    const sources=new Set(r.sources.map(x=>x.id)),requests=new Set(r.requests.map(x=>x.id));
    invariant(p.roles.length&&p.scenes.length&&p.critical.length,"Empty scenario");
    invariant(unique(p.roles.map(x=>x.id)).length===p.roles.length,"Duplicate role");
    invariant(unique(p.scenes.map(x=>x.id)).length===p.scenes.length,"Duplicate scene");
    invariant(p.initialEvidence.every(id=>sources.has(id)),"Unknown initial evidence");
    for(const role of p.roles) invariant(role.specialties.every(id=>getScene(p,id)),"Unknown specialty");
    for(const scene of p.scenes){
      invariant(scene.options.length>=2&&unique(scene.options.map(x=>x.id)).length===scene.options.length,"Invalid options in "+scene.id);
      invariant(scene.sources.every(id=>sources.has(id)),"Unknown source in "+scene.id);
      invariant([...array(scene.after),...array(scene.any)].every(id=>id!==scene.id&&getScene(p,id)),"Missing prerequisite");
      invariant(!scene.minBlocks||Number.isInteger(scene.minBlocks)&&scene.minBlocks>=0&&scene.minBlocks<p.limits.blocks,"Unreachable time threshold");
      for(const opt of scene.options){
        invariant(Number.isInteger(opt.cost)&&opt.cost>=1&&opt.cost<=p.limits.blocks,"Invalid action cost");
        invariant(array(opt.requires).every(id=>sources.has(id)),"Unknown option source");
        invariant(array(opt.requires).every(id=>scene.sources.includes(id)||p.initialEvidence.includes(id)),"Source not accessible");
        invariant(array(opt.requests).every(id=>requests.has(id)),"Unknown request");
        invariant(Number.isInteger(opt.spend||0)&&(opt.spend||0)>=0&&(opt.spend||0)<=p.limits.budget,"Invalid spend");
        invariant(Number.isInteger(opt.hire||0)&&(opt.hire||0)>=0&&(opt.hire||0)<=p.limits.hires,"Invalid hire");
      }
    }
    for(const item of p.critical) invariant(p.scenes.some(s=>s.options.some(o=>array(o.tags).includes(item.id))),"Critical action has no option");
    return true;
  }
  const avatars=["emerald","amber","ice","iris","slate"];
  function newRun(p,player){
    invariant(safeName(player.name),"Enter a practitioner name.");
    invariant(getRole(p,player.role),"Choose a role.");
    invariant(avatars.includes(player.avatar),"Choose an avatar accent.");
    return {schema:1,scenario:p.id,version:p.version,player:{name:safeName(player.name),role:player.role,avatar:player.avatar},log:[],finished:false};
  }
  function reviewCost(p,run,scene){
    return getRole(p,run.player.role).specialties.includes(scene.id)||scene.sources.every(id=>evidence(p,run).includes(id))?0:1;
  }
  function canReview(p,run,id){
    const scene=getScene(p,id);
    return !!scene&&!run.finished&&available(p,run,scene)&&!reviewed(run,id)&&remaining(p,run).blocks>=reviewCost(p,run,scene);
  }
  function review(p,run,id){
    invariant(canReview(p,run,id),"This packet review is unavailable.");
    const scene=getScene(p,id), next=copy(run), cost=reviewCost(p,run,scene);
    next.log.push({type:"review",scene:id,cost,evidence:scene.sources.slice(),at:spent(run)+cost});
    return next;
  }
  function reasonUnavailable(p,run,id,optid){
    const scene=getScene(p,id),opt=scene&&getOption(scene,optid);
    if(!scene||!opt)return "Unknown decision";
    if(run.finished)return "Engagement completed";
    if(!available(p,run,scene))return "Prerequisites not met";
    if(run.log.some(x=>x.type==="decision"&&x.scene===id&&x.option===optid))return "Already recorded";
    const left=remaining(p,run);
    if(left.blocks<opt.cost)return "Not enough work blocks";
    if(left.budget<(opt.spend||0))return "Exceeds remaining simulated budget";
    if(left.hires<(opt.hire||0))return "No remaining hire slot";
    return "";
  }
  function choose(p,run,id,optid,note=""){
    const error=reasonUnavailable(p,run,id,optid);invariant(!error,error);
    const scene=getScene(p,id), opt=getOption(scene,optid), acquired=evidence(p,run), next=copy(run);
    const refs=array(opt.requires),missing=refs.filter(x=>!acquired.includes(x));
    const earlier=recent(run,id);
    next.log.push({type:"decision",scene:id,option:optid,cost:opt.cost,spend:opt.spend||0,hire:opt.hire||0,at:spent(run)+opt.cost,
      evidence:scene.sources.filter(x=>acquired.includes(x)),required:refs.slice(),missing,flags:array(opt.flags).slice(),tags:array(opt.tags).slice(),
      requests:array(opt.requests).slice(),note:String(note).trim().slice(0,1200),supersedes:earlier?earlier.option:null});
    return next;
  }
  function finish(p,run){invariant(!run.finished,"Already completed");invariant(done(run).length>0,"Record at least one decision");return {...copy(run),finished:true};}
  function restore(p,saved){
    invariant(saved&&saved.schema===1&&saved.scenario===p.id&&saved.version===p.version,"Saved engagement version is incompatible.");
    invariant(Array.isArray(saved.log)&&saved.log.length<=p.scenes.length*8,"Invalid engagement log.");
    let run=newRun(p,saved.player);
    for(const action of saved.log){
      invariant(action&&["review","decision"].includes(action.type),"Invalid saved action");
      run=action.type==="review"?review(p,run,action.scene):choose(p,run,action.scene,action.option,action.note);
    }
    if(saved.finished)run=finish(p,run);
    return run;
  }
  function summarize(p,run,r){
    const decisions=latest(run),all=run.log.filter(x=>x.type==="decision"),known=evidence(p,run),tags=unique(all.flatMap(x=>x.tags));
    const requested=unique(all.flatMap(x=>x.requests)).sort();
    const flags=decisions.flatMap(x=>x.flags.map(flag=>({scene:x.scene,flag})));
    const historyFlags=all.flatMap(x=>x.flags.map(flag=>({scene:x.scene,flag})));
    const gaps=decisions.filter(x=>x.missing.length).map(x=>({scene:x.scene,missing:x.missing}));
    const supported=decisions.filter(x=>x.required.length&&!x.missing.length&&!x.flags.length).length;
    const critical=p.critical.map(x=>({...x,done:tags.includes(x.id)}));
    const gates=r.gates.map(g=>({id:g.id,decision:g.decision,state:"held",recommendation:g.id==="G00"&&tags.includes("discovery")?"Recommend bounded discovery; simulated discussion only.":g.recommendation,reason:"No additional primary evidence or authorized approval was supplied by this simulation."}));
    return {remaining:remaining(p,run),known,requested,decisions,all,flags,historyFlags,gaps,supported,critical,gates,tags,open:p.scenes.filter(s=>!done(run).includes(s.id)).map(s=>s.id)};
  }
  const escapeMd = s => String(s).replace(/[\x00-\x1f]/g," ").replace(/[<>]/g,c=>c==="<"?"&lt;":"&gt;");
  function report(p,run,r){
    const s=summarize(p,run,r),role=getRole(p,run.player.role),lines=[
      "# Phase Zero — Simulated engagement report", "",p.title+" · "+escapeMd(run.player.name)+" · "+role.name,
      "Scenario: "+p.version+" · "+(run.finished?"Completed":"Draft"), "",
      "**Simulation only.** Original case by "+p.provenance+". Invented conversations, actions and hypothetical costs are not source exhibits. No actual systems were tested; no gate is approved.","",
      "## Resource ledger","- Work blocks remaining: "+s.remaining.blocks+" / "+p.limits.blocks,
      "- Simulated tooling allowance remaining: $"+s.remaining.budget.toLocaleString("en-US"),"- Hire slots remaining: "+s.remaining.hires,
      "", "## Decision record",
      ...s.all.flatMap(x=>{const sc=getScene(p,x.scene),op=getOption(sc,x.option);return ["### "+sc.title+" — "+op.label,"- Work block: "+x.at+(x.supersedes?" · revised "+x.supersedes:""),
        "- Reviewed case records at decision time: "+(x.evidence.join(", ")||"None"),"- Missing decision basis: "+(x.missing.join(", ")||"None specified"),
        "- Flags: "+(x.flags.join(", ")||"None"),"- Requests: "+(x.requests.join(", ")||"None"),"- Practitioner rationale: "+(escapeMd(x.note)||"Not entered"),"- Simulated response: "+op.response,"- Review: "+op.feedback,""]}),
      "## Urgent escalation",...s.critical.map(x=>"- "+x.label+": "+(x.done?"Simulated escalation recorded":"Not escalated in this run")+" — "+x.detail),
      "","## Source observations reviewed",...s.known.map(id=>{const src=lookup(r.sources,id);return "- ["+id+"]("+src.url+") — "+src.observation+"; limitation: "+src.limitations;}),
      "","## Outstanding evidence requests",...(s.requested.length?s.requested.map(id=>{const req=lookup(r.requests,id);return "- "+id+" — "+req.request+"; proposed owner: "+req.owner+"; status: not received";}):["None initiated; requirements remain unresolved."]),
      "","## Decision gates",...s.gates.map(g=>"- "+g.id+" — "+g.decision+" — HELD. "+g.recommendation),
      "","## Debrief","- Latest decisions with reviewed specified basis and no flagged shortcut: "+s.supported+" / "+s.decisions.length,
      "- Unresolved requested primary evidence: "+s.requested.length,"- Current shortcuts flagged: "+s.flags.length+"; historic flagged decisions: "+s.historyFlags.length,
      "- Remaining encounters: "+s.open.map(id=>getScene(p,id).title).join("; "),"","Reflection: "+role.review,"",
      "This is not a score, audit opinion, assessment of actual control effectiveness, regulatory determination or approval."
    ];return lines.join("\n");
  }
  const api={avatars,lookup,getScene,getRole,getOption,validateScenario,newRun,reviewCost,canReview,review,reasonUnavailable,choose,finish,restore,summarize,report,recent,done,latest,spent,evidence,reviewed,remaining,available};
  if(typeof module!=="undefined"&&module.exports)module.exports=api;else root.AssuranceEngine=api;
})(globalThis);
