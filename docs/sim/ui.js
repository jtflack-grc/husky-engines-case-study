"use strict";
(() => {
  const E=window.AssuranceEngine, P=window.HUSKY_SCENARIO, R=window.PHASE_ZERO?.register;
  const app=document.querySelector("#app");
  const $=(tag,cls,txt)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(txt!==undefined)el.textContent=txt;return el;};
  const add=(el,...children)=>{for(const child of children.flat())if(child)el.append(child);return el;};
  const a=(name,href,cls="")=>{const el=$("a",cls,name);el.href=href;if(href.startsWith("https://")){el.target="_blank";el.rel="noopener";}return el;};
  const button=(name,fn,cls="btn",disabled=false)=>{const el=$("button",cls,name);el.type="button";el.disabled=disabled;el.addEventListener("click",fn);return el;};
  const text=(tag,cls,s)=>$(tag,cls,s);
  const card=(cls="")=>$("section","panel "+cls);
  const label=(s)=>$("span","eyebrow",s);
  const money=n=>"$"+n.toLocaleString("en-US");
  const source=id=>E.lookup(R.sources,id), request=id=>E.lookup(R.requests,id);
  const scene=id=>E.getScene(P,id), role=id=>E.getRole(P,id), opt=(s,id)=>E.getOption(s,id);
  const flags={"premature-claim":"Premature assurance claim","unsupported-safety":"Unsubstantiated safety conclusion","unsupported-resilience":"Unsubstantiated resilience conclusion","unsupported-control":"Unsubstantiated control conclusion","unsupported-scope":"Unsubstantiated scope exclusion","premature-spend":"Premature tool commitment","premature-hire":"Premature staffing commitment"};
  const classes={N:"Narrative",A:"Stakeholder assertion",S:"Record summary",P:"Primary artifact",R:"Reperformed test"};
  const accentLabels={emerald:"Emerald",amber:"Amber",ice:"Ice blue",iris:"Iris",slate:"Slate"};
  let run=null, saved=null, view="board", active=null, picked=null, rationale="", status="", persistence="Checking local storage…", storage="session", db=null, writeQueue=Promise.resolve(), loadedError="";
  let draft={name:"",role:"lead",avatar:"emerald"},creating=false;
  function openDb(){
    return new Promise((resolve,reject)=>{
      const q=indexedDB.open("iongrc-assurance-simulation",1);
      q.onupgradeneeded=()=>{if(!q.result.objectStoreNames.contains("runs"))q.result.createObjectStore("runs");};
      q.onsuccess=()=>resolve(q.result);q.onerror=()=>reject(q.error);q.onblocked=()=>reject(new Error("Database unavailable"));
    });
  }
  const key=P.id;
  function dbRead(){return new Promise((resolve,reject)=>{const t=db.transaction("runs","readonly"),q=t.objectStore("runs").get(key);q.onsuccess=()=>resolve(q.result);q.onerror=()=>reject(q.error);});}
  function dbWrite(value){return new Promise((resolve,reject)=>{const t=db.transaction("runs","readwrite"); if(value)t.objectStore("runs").put(value,key);else t.objectStore("runs").delete(key);t.oncomplete=()=>resolve();t.onerror=()=>reject(t.error);t.onabort=()=>reject(t.error);});}
  async function init(){
    try{
      E.validateScenario(P,R);
      try{db=await openDb();storage="IndexedDB";saved=await dbRead();}
      catch{try{const probe="phasezero-sim-probe";localStorage.setItem(probe,"1");localStorage.removeItem(probe);storage="localStorage";saved=JSON.parse(localStorage.getItem("phasezero-sim-"+key)||"null");}catch{storage="session";}}
      if(saved){try{saved=E.restore(P,saved);}catch(e){loadedError=e.message;saved=null;}}
      persistence=storage==="session"?"Session only — persistence unavailable":"Local saves · "+storage;
      render();
    }catch(e){app.replaceChildren(add(card(),$("h1","","Simulation unavailable"),$("p","",e.message),a("Return to the reference explorer","../","btn")));}
  }
  function write(value){
    const snapshot=value?JSON.parse(JSON.stringify(value)):null;
    saved=snapshot;
    persistence=storage==="session"?"Session only — persistence unavailable":"Saving locally…";
    showSave();
    writeQueue=writeQueue.catch(()=>{}).then(async()=>{
      try{if(storage==="IndexedDB")await dbWrite(snapshot);else if(storage==="localStorage"){if(snapshot)localStorage.setItem("phasezero-sim-"+key,JSON.stringify(snapshot));else localStorage.removeItem("phasezero-sim-"+key);}
        persistence=storage==="session"?"Session only — export your report":"Saved locally · "+storage;
      }catch{persistence="Save failed · export your report before leaving";}
      showSave();
    });
  }
  function showSave(){const el=document.querySelector("#save-status");if(el)el.textContent=persistence;}
  async function returnHome(event){
    if(event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
    event.preventDefault();
    await writeQueue.catch(()=>{});
    if(run&&(storage==="session"||persistence.startsWith("Save failed"))&&!confirm("Local saving is unavailable. Export your report first if you want to keep it. Return to the main page anyway?"))return;
    window.location.assign("../#intro");
  }
  function homeLink(name="Return to main page",cls="btn secondary"){const link=a(name,"../#intro",cls);link.addEventListener("click",returnHome);return link;}
  document.querySelector("#phase-home").addEventListener("click",returnHome);
  function setRun(next,message){run=next;status=message;write(run);render();}
  function initials(name){const parts=name.trim().split(/\s+/).filter(Boolean);return parts.length?parts.slice(0,2).map(x=>Array.from(x)[0]).join("").toUpperCase():"?";}
  function roleMark(cls,roleId,monogram){
    const v=add($("div",cls+" role-mark"),$("span","monogram",monogram));
    v.dataset.roleIcon=roleId;return v;
  }
  function syncAvatar(v,player){
    v.dataset.roleIcon=player.role;
    v.querySelector(".monogram").textContent=initials(player.name||"");
    v.classList.toggle("avatar-empty",!player.name?.trim());
  }
  function avatar(player,style=""){
    const v=roleMark("avatar "+player.avatar+" "+style,player.role,"");
    v.setAttribute("aria-label","Practitioner avatar");syncAvatar(v,player);return v;
  }
  function idChip(id){return $("span","id",id);}
  function small(s){return $("p","muted small",s);}
  function pill(s,cls=""){return $("span","pill "+cls,s);}
  function header(kicker,title,desc){return add($("div","view-heading"),label(kicker),$("h1","",title),$("p","muted",desc));}
  function newDraft(){
    if(saved&&!confirm("Start a new engagement? The existing local save will be replaced when the new character is created."))return;
    creating=true;draft={name:"",role:"lead",avatar:"emerald"};loadedError="";render();
  }
  function clearSave(){if(!saved||!confirm("Delete this engagement from local browser storage? Export any reports you want to retain first."))return;run=null;creating=false;draft={name:"",role:"lead",avatar:"emerald"};status="";write(null);render();}
  function startScreen(){
    const wrap=$("div","start-grid");
    const hero=add($("section","hero"),label("PLAYABLE GRC SIMULATION"),$("h1","","The Husky Engagement"),$("h2","","Assurance is a decision, not a score."),$("p","hero-lede","You've joined the Empire State Assurance Agency. Husky Engines needs a defensible baseline without interrupting product development. Evidence is incomplete, resources are limited, and the board wants answers."));
    const brief=add($("section","hero-brief play-guide"),$("h3","","How to play"),$("p","guide-lede","This is a decision-driven GRC game, not a quiz. You decide what to investigate and what to defer."));
    const steps=$("ol","guide-steps");
    for(const [title,desc] of [
      ["Create a practitioner","Pick one of five specialties. Its related evidence reviews cost no work blocks."],
      ["Investigate the work board","Start with Marcus, then choose unlocked encounters. Review case records and their limitations."],
      ["Make and record decisions","Choose a response, record your reasoning and manage the limited work blocks, allowance and hire slot."],
      ["Debrief your engagement","Finish whenever your work is defensible. Review escalations, gaps and outstanding requests; export your report."]
    ])steps.append(add($("li"),$("strong","",title),$("span","",desc)));
    brief.append(steps,$("p","guide-principle","Success means defensible decisions, not closing every gate or reaching a perfect score."));
    const constraints=$("div","hero-stats");
    for(const [v,l] of [[String(P.limits.blocks),"Work blocks"],[money(P.limits.budget),"Simulated allowance"],[String(P.limits.hires),"Hire slot"]])constraints.append(add($("div"),$("strong","",v),$("span","",l)));
    hero.append(brief,constraints,small("One work block is an abstract unit of effort, not a real clock. The original case remains unchanged; dialogue, costs and board interruptions are invented for the simulation."),homeLink("← Return to Phase Zero main page","textlink"));
    const panel=card("character");
    if(saved&&!creating){
      panel.append(label("LOCAL ENGAGEMENT"),$("h2","","Resume your engagement"),add($("div","profile-big"),avatar(saved.player,"large"),add($("div"),$("h3","",saved.player.name),$("p","muted",role(saved.player.role).name))),small(saved.finished?"Completed engagement — open the debrief or replay.":E.done(saved).length+" encounters recorded · "+E.remaining(P,saved).blocks+" work blocks remaining"),button(saved.finished?"View completed report →":"Resume engagement →",()=>{run=saved;view=run.finished?"debrief":"board";status="";render();},"btn primary full"),button("Create another character",newDraft,"btn full secondary"),small("Your local save is on this device only."),button("Clear local save",clearSave,"back erase-save"));
    }else{
      panel.append(label("CREATE YOUR PRACTITIONER"),$("h2","","Choose your identity"));
      if(loadedError)panel.append($("p","alert","A prior save could not be loaded: "+loadedError));
      const form=$("form","character-form"); const profile=$("div","profile-big");const preview=avatar(draft,"large");
      const input=$("input");input.type="text";input.id="player-name";input.required=true;input.maxLength=48;input.placeholder="e.g. Alex Morgan";input.value=draft.name;input.autocomplete="off";
      const nameLabel=$("label","form-label","Practitioner name");nameLabel.htmlFor=input.id;
      profile.append(preview,add($("div","name-control"),nameLabel,input));
      input.addEventListener("input",()=>{draft.name=input.value;syncAvatar(preview,draft);});
      const palette=add($("div","palette"),$("span","form-label","Avatar accent"));
      const swatches=$("div","swatches");
      for(const color of E.avatars){const b=button(accentLabels[color],()=>{draft.avatar=color;preview.classList.remove(...E.avatars);preview.classList.add(color);for(const item of swatches.children)item.setAttribute("aria-pressed",String(item.dataset.accent===color));},"swatch "+color);b.dataset.accent=color;b.setAttribute("aria-pressed",String(color===draft.avatar));swatches.append(b);}
      palette.append(swatches);
      const roleBox=$("fieldset","role-list");roleBox.append($("legend","form-label","Professional background"));
      for(const r of P.roles){
        const radio=$("input");radio.type="radio";radio.name="role";radio.value=r.id;radio.checked=r.id===draft.role;radio.addEventListener("change",()=>{draft.role=r.id;syncAvatar(preview,draft);});
        roleBox.append(add($("label","role-choice"),radio,roleMark("role-code",r.id,r.code),add($("div"),$("strong","",r.name),$("small","",r.focus))));
      }
      const submit=$("button","btn primary full","Begin the engagement →");submit.type="submit";
      form.addEventListener("submit",event=>{event.preventDefault();try{run=E.newRun(P,draft);creating=false;view="board";active=null;status="Engagement opened. Start with Marcus’s mandate.";write(run);render();app.focus();}catch(e){form.prepend($("p","alert",e.message));}});
      form.append(profile,palette,roleBox,small("Your background gives you free case-packet review in its specialty areas. All roles may investigate any available encounter."),submit);
      panel.append(form);if(saved)panel.append(button("Return to saved engagement",()=>{creating=false;render();},"btn secondary full"));
    }
    const saveLabel=$("span","",persistence);saveLabel.id="save-status";panel.append(add($("p","save-info"),$("span","save-dot"),saveLabel));wrap.append(hero,panel);return wrap;
  }
  function navigate(next,id=null){view=next;active=id;picked=null;rationale="";status="";render();window.scrollTo({top:0,behavior:"instant"});app.focus();}
  function resources(){
    const left=E.remaining(P,run), div=$("div","metrics");
    for(const [v,l,progress] of [[left.blocks,"Work blocks left",left.blocks/P.limits.blocks],[money(left.budget),"Tool allowance left",left.budget/P.limits.budget],[left.hires+" / "+P.limits.hires,"Hire slots",left.hires/P.limits.hires]]){
      const track=$("div","track"),bar=$("div","meter");bar.style.width=Math.max(0,progress*100)+"%";track.append(bar);div.append(add($("div","metric"),$("strong","",v),$("span","",l),track));
    }return div;
  }
  function sidebar(){
    const side=$("aside","side"),s=E.summarize(P,run,R),profile=add($("div","side-profile"),avatar(run.player),add($("div"),$("strong","",run.player.name),$("small","",role(run.player.role).name)));
    side.append(profile,add($("div","side-caption"),$("strong","","Husky Engines"),$("small","",run.finished?"Simulation completed":"Fictional engagement in progress")));
    const nav=$("nav","sim-nav");nav.setAttribute("aria-label","Simulation views");
    for(const [id,name,count] of [["board","Work board",E.done(run).length+"/"+P.scenes.length],["evidence","Evidence locker",s.known.length],["requests","Evidence requests",s.requested.length],["log","Decision journal",s.all.length],["debrief","Debrief",null]]){
      const b=button("",()=>navigate(id),"nav-btn");b.setAttribute("aria-current",String(view===id||view==="scene"&&id==="board"));b.append($("span","",name));if(count!==null)b.append($("small","",count));nav.append(b);
    }
    side.append(nav,add($("div","side-bottom"),add($("div","save-info"),$("span","save-dot"),add($("span","",persistence))),button("Exit to character screen",()=>{saved=run;run=null;status="";render();window.scrollTo(0,0);},"btn secondary full"),homeLink("← Phase Zero main page","btn secondary full home-side")));
    side.querySelector(".save-info span:last-child").id="save-status";return side;
  }
  function board(){
    const div=$("div","view");
    div.append(header("ASSIGNMENT DESK","Your work board","Choose the next conversation or review. Every encounter is a decision opportunity, not a task you must mark complete."));
    const s=E.summarize(P,run,R),left=s.remaining;
    const triage=add($("div","triage-strip"),add($("div"),$("strong","","Immediate considerations"),small("The two reported events warrant qualified owner review independent of later gate approval.")));
    for(const item of s.critical)triage.append(add($("div","triage-item"),pill(item.done?"Escalated":"Unresolved",item.done?"good":"warn"),$("strong","",item.label)));
    div.append(triage);
    if(left.blocks===0)div.append(add($("p","alert"),$("strong","","Your allocated work blocks are exhausted. "),$("span","","Review available records, then finish your engagement.")));
    if(run.finished)div.append($("p","alert","This engagement is complete. The journal and case records remain available for review."));
    const grid=$("div","encounters");
    for(const sc of P.scenes){
      const isAvailable=E.available(P,run,sc),last=E.recent(run,sc.id),cls=sc.urgent?" urgent":sc.event?" event":"";
      const item=card("encounter"+cls+(!isAvailable?" locked":""));
      const top=add($("div","encounter-top"),label(sc.area),pill(last?"Recorded":!isAvailable?"Locked":sc.urgent?"Urgent":sc.event?"New event":"Available",last?"good":sc.urgent&&isAvailable?"warn":""));
      item.append(top,$("h2","",sc.title),$("p","person-line",sc.person+" · "+sc.position),$("p","",sc.intro));
      if(!isAvailable){let why=sc.minBlocks&&E.spent(run)<sc.minBlocks?"Unlocks after "+sc.minBlocks+" work blocks.":sc.any?"Unlocks after "+sc.any.map(x=>scene(x).title.replace(/[?!.]$/,"")).join(" or ")+".":"Complete "+sc.after.map(x=>scene(x).title).join(", ")+" first.";item.append(small(why));}
      else {if(!last&&role(run.player.role).specialties.includes(sc.id))item.append(pill("Specialty · free packet review","good"));item.append(button(last?"Review encounter →":"Enter conversation →",()=>navigate("scene",sc.id),"btn "+(sc.urgent&&!last?"priority":"secondary")+" full"));}
      grid.append(item);
    }
    div.append(grid,add($("div","end-call"),$("p","","You can complete the engagement with unresolved work. Defend the limits of your conclusions."),button("Open debrief →",()=>navigate("debrief"),"btn primary")));
    return div;
  }
  function sourceCard(id,compact=false){
    const r=source(id),el=add($("article","source-card"),add($("div","record-top"),idChip(id),pill(classes[r.classification]||r.classification)),$("h3","",r.locator),$("p","",r.observation),add($("div","limitation"),$("strong","","Limitation: "),$("span","",r.limitations)),a("Open pinned source ↗",r.url,"textlink"));
    if(compact)el.classList.add("compact");return el;
  }
  function encounter(){
    const sc=scene(active);if(!sc||!E.available(P,run,sc))return board();
    const div=$("div","view"),last=E.recent(run,sc.id),reviewed=E.reviewed(run,sc.id),known=E.evidence(P,run);
    div.append(button("← Work board",()=>navigate("board"),"back"),header(sc.area+" / "+sc.priority,sc.title,sc.intro));
    const speaker=add($("div","speaker"),add($("div","contact-avatar"),$("span","",initials(sc.person))),add($("div"),$("h2","",sc.person),$("p","muted",sc.position)));
    const conversation=add(card("conversation"),speaker,label("SIMULATED DIALOGUE"),$("blockquote","",sc.dialogue),small("This is authored simulation dialogue, not a quotation from the original case."));
    if(last){const o=opt(sc,last.option);conversation.append(add($("div","response"),label("LAST RECORDED RESPONSE"),$("p","",o.response),small(last.supersedes?"Revised earlier decision: "+opt(sc,last.supersedes).label:"Decision: "+o.label)));}
    div.append(conversation);
    const packet=add(card("packet"),add($("div","panel-heading"),add($("div"),$("h2","","Case packet"),small("Original packet observations are read-only. Reviewing them does not establish control effectiveness."))));
    if(!reviewed){
      const cost=E.reviewCost(P,run,sc);
      packet.append(add($("div","packet-list"),...sc.sources.map(id=>add($("div"),idChip(id),$("span","",source(id).locator),known.includes(id)?pill("In locker","good"):null))));
      if(!run.finished)packet.append(button("Review packet · "+(cost===0?"no work block":cost+" work block"),()=>{try{setRun(E.review(P,run,sc.id),"Packet reviewed. Observations and limitations added to your evidence locker.");}catch(e){status=e.message;render();}},"btn primary",!E.canReview(P,run,sc.id)));
      if(!run.finished&&!E.canReview(P,run,sc.id))packet.append(small("No work blocks available for this packet review."));
    }
    const visible=sc.sources.filter(id=>known.includes(id));if(visible.length){const sources=$("div","source-grid");for(const id of visible)sources.append(sourceCard(id,true));packet.append(sources);}
    div.append(packet);
    const decision=add(card("decision"),$("h2","",last?"Record a revised decision":"Make a decision"),small("Choose a response, optionally document your rationale, and commit it to the journal. A revision consumes additional effort; earlier decisions and resource commitments remain in the history."));
    if(last){const o=opt(sc,last.option);decision.append(add($("div","response decision-feedback"),label("RECORDED DECISION REVIEW"),$("p","",o.feedback),last.missing.length?small("Missing specified supporting records at decision time: "+last.missing.join(", ")):small("Reviewed basis and resource use are recorded in your journal.")));}
    if(run.finished){decision.append(small("Read-only: this engagement is complete."));div.append(decision);return div;}
    const choices=$("div","choices");
    for(const o of sc.options){
      const error=E.reasonUnavailable(P,run,sc.id,o.id),missing=(o.requires||[]).filter(id=>!known.includes(id));
      const b=button("",()=>{picked=o.id;for(const choice of choices.children)choice.setAttribute("aria-pressed",String(choice.dataset.option===picked));updateConfirm();},"choice",!!error);b.dataset.option=o.id;b.setAttribute("aria-pressed",String(picked===o.id));
      const cost=[o.cost+" work block"+(o.cost!==1?"s":""),o.spend?money(o.spend)+" hypothetical spend":null,o.hire?"1 hire slot":null].filter(Boolean).join(" · ");
      b.append(add($("div","choice-top"),$("strong","",o.label),$("span","choice-dot")), $("p","",o.description),add($("div","choice-meta"),pill(cost),error?pill(error,"warn"):null));
      if(picked===o.id&&missing.length)b.append(small("Some specified supporting records have not been reviewed."));
      choices.append(b);
    }
    const noteLabel=$("label","form-label","Your rationale (optional)");noteLabel.htmlFor="note";const note=$("textarea");note.id="note";note.maxLength=1200;note.rows=3;note.placeholder="What supports your decision? What are you explicitly not claiming?";note.value=rationale;note.addEventListener("input",()=>{rationale=note.value;});
    const confirmButton=button("Record decision",()=>{if(!picked)return;try{const o=opt(sc,picked);const next=E.choose(P,run,sc.id,picked,rationale);picked=null;rationale="";setRun(next,"Decision recorded: "+o.label+".");}catch(e){status=e.message;render();}},"btn primary",!picked);
    const hint=$("p","small muted","Select a response to continue.");
    function updateConfirm(){confirmButton.disabled=!picked;const o=picked&&opt(sc,picked);if(o){const missing=(o.requires||[]).filter(id=>!known.includes(id));hint.textContent=missing.length?"You can proceed, but the journal will record missing basis: "+missing.join(", ")+".":"This records your recommendation and resource use, not actual control approval.";}else hint.textContent="Select a response to continue.";}
    updateConfirm();decision.append(choices,add($("div","rationale"),noteLabel,note,hint,confirmButton));div.append(decision);return div;
  }
  function evidenceLocker(){
    const div=$("div","view"),known=E.evidence(P,run);
    div.append(header("SOURCE LINEAGE","Evidence locker",known.length+" of "+R.sources.length+" case records reviewed. These are supplied source observations, not independently collected primary evidence."));
    const grid=$("div","source-grid");
    for(const id of known)grid.append(sourceCard(id));div.append(grid);return div;
  }
  function requests(){
    const div=$("div","view"),s=E.summarize(P,run,R);
    div.append(header("DISCOVERY","Evidence requests",s.requested.length+" requests initiated by your decisions. None have been received or accepted; they are future evidence, not unlocked control proof."));
    if(!s.requested.length)div.append(add(card(),$("p","","No requests initiated yet. Explore an encounter and make a targeted discovery decision."),button("Work board →",()=>navigate("board"),"btn primary")));
    const grid=$("div","request-list");for(const id of s.requested){const q=request(id);grid.append(add(card("record"),add($("div","record-top"),idChip(id),pill("Not received","warn")),$("h3","",q.request),$("p","muted","Proposed owner: "+q.owner),add($("div","limitation"),$("strong","","Acceptance: "),$("span","",q.acceptance)),a("Reference request ↗","../#requests/"+id,"textlink")));}div.append(grid);return div;
  }
  function journal(){
    const div=$("div","view"),log=run.log;
    div.append(header("DECISION HISTORY","Decision journal","The journal preserves resource use, contemporaneous evidence and prior decisions—even when you revise them."));
    if(!log.length)div.append(add(card(),$("p","","No actions yet. Start with the first meeting.")));
    for(const item of log){const sc=scene(item.scene),record=card("journal-row");record.append(add($("div","record-top"),pill("Block "+item.at),label(item.type==="review"?"PACKET REVIEW":"DECISION")));
      if(item.type==="review"){record.append($("h3","",sc.title),$("p","",item.evidence.join(" · ")+" · "+item.cost+" work block(s)"));}
      else{const o=opt(sc,item.option);record.append($("h3","",o.label),small(sc.title+(item.supersedes?" · Revises: "+opt(sc,item.supersedes).label:"")),$("p","",o.response),small("Evidence at the time: "+(item.evidence.join(", ")||"None")+" · Cost: "+item.cost+" block(s)"+(item.spend?" · "+money(item.spend):"")+(item.hire?" · 1 hire":"")));if(item.missing.length)record.append($("p","alert","Missing specified basis: "+item.missing.join(", ")));if(item.flags.length)record.append($("p","alert",item.flags.map(x=>flags[x]||x).join(" · ")));if(item.note)record.append(add($("div","limitation"),$("strong","","Your rationale: "),$("span","",item.note)));record.append(add($("div","limitation"),$("strong","","Review: "),$("span","",o.feedback)),button("Open encounter →",()=>navigate("scene",sc.id),"back"));}
      div.append(record);
    }return div;
  }
  function download(name,content,type){const url=URL.createObjectURL(new Blob([content],{type}));const l=$("a");l.href=url;l.download=name;document.body.append(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);}
  function debrief(){
    const s=E.summarize(P,run,R),div=$("div","view");
    div.append(header("DECISION REVIEW",run.finished?"Engagement report":"Prepare the debrief",run.finished?"Your local engagement is complete. Export the report or review the evidence trail.":"Review the state of your engagement. You may finish before all encounters are investigated; document what remains uncertain."));
    if(run.finished)div.append(add($("div","report-exit"),add($("div"),$("strong","","Engagement complete"),small("Your completed report can be reopened from the game on this browser if local saving is available.")),homeLink("Return to main page →","btn primary")));
    const verdict=add(card("debrief-hero"),$("h2","","Evidence readiness, not a grade"),$("p","","A strong engagement may leave every assurance gate held. This review evaluates your recorded basis, escalation and restraint, not a certification or numerical compliance score."));
    const metrics=$("div","debrief-metrics");
    for(const [v,l] of [[s.supported+" / "+s.decisions.length,"Latest decisions with specified reviewed basis"],[s.critical.filter(x=>x.done).length+" / "+s.critical.length,"Urgent escalation topics addressed"],[s.requested.length,"Evidence requests outstanding"],[s.flags.length,"Current shortcut flags"]])metrics.append(add($("div"),$("strong","",v),$("span","",l)));
    verdict.append(metrics);div.append(verdict);
    const urgent=add(card(),$("h2","","Immediate triage"));for(const item of s.critical)urgent.append(add($("div","review-line"),pill(item.done?"Escalation recorded":"Not escalated",item.done?"good":"warn"),add($("div"),$("strong","",item.label),$("p","",item.detail))));div.append(urgent);
    const review=add(card(),$("h2","","Review decision integrity"));
    if(!s.flags.length&&!s.gaps.length)review.append(small("No active shortcut flags or missing specified basis in the latest decisions. This is not evidence sufficiency."));
    for(const f of s.flags)review.append(add($("div","review-line"),pill("Review","warn"),add($("div"),$("strong","",scene(f.scene).title),$("p","",flags[f.flag]||f.flag))));
    for(const g of s.gaps)review.append(add($("div","review-line"),pill("Missing basis","warn"),add($("div"),$("strong","",scene(g.scene).title),$("p","","Not reviewed at decision time: "+g.missing.join(", ")))));
    review.append(small("Historical shortcut flags: "+s.historyFlags.length+". Corrections remain visible in the journal; hypothetical spending and hires cannot be undone."),button("Inspect journal →",()=>navigate("log"),"btn secondary"));div.append(review);
    const gate=add(card(),$("h2","","Decision gate disposition"),small("The original register's gates remain held. The simulation provides no primary artifacts or actual approvals."));
    for(const g of s.gates)gate.append(add($("div","review-line"),idChip(g.id),add($("div"),$("strong","",g.decision),$("p","",g.recommendation)),pill("Held","warn")));div.append(gate);
    const outstanding=add(card(),$("h2","","Work remaining"),$("p","",s.open.length?s.open.map(id=>scene(id).title).join(" · "):"All encounters have a decision recorded. Primary evidence and actual approvals still remain outstanding."),small(s.requested.length+" initiated evidence requests have not been received. Absence of a request does not mean a gap is closed."),$("h3","","Practitioner reflection"),$("p","",role(run.player.role).review));
    div.append(outstanding);
    const actions=add(card("report-actions"),$("h2","","Your engagement deliverable"),$("p","muted","Export an evidence-linked Markdown report or portable JSON audit trail. Exports contain your chosen local character name and rationale."));
    if(!run.finished)actions.append(button("Finish engagement",()=>{if(!E.done(run).length){status="Record a decision before completing the engagement.";render();return;}if(confirm("Finish this local engagement? Its journal becomes read-only; any unresolved work stays in the report.")){setRun(E.finish(P,run),"Engagement completed. Your report is ready.");}},"btn primary",!E.done(run).length));
    actions.append(add($("div","report-buttons"),button("Export Markdown",()=>download("husky-engagement-report.md",E.report(P,run,R),"text/markdown"),"btn secondary"),button("Export JSON audit trail",()=>download("husky-engagement-run.json",JSON.stringify({notice:"Simulation only; original register unchanged",run,review:s},null,2),"application/json"),"btn secondary")));
    if(run.finished)actions.append(add($("div","report-finish-actions"),homeLink("Return to Phase Zero main page →","btn primary"),button("New engagement",()=>{saved=run;run=null;status="";view="board";creating=true;draft={name:"",role:"lead",avatar:"emerald"};render();window.scrollTo(0,0);},"btn secondary")));div.append(actions);return div;
  }
  function render(){
    if(!run){app.replaceChildren(startScreen());document.title="The Husky Engagement | Phase Zero Simulation";return;}
    const body=$("div","workspace"),main=$("section","work-area");
    main.append(resources());
    if(status){const banner=$("div","action-status",status);banner.setAttribute("role","status");main.append(banner);}
    const views={board,scene:encounter,evidence:evidenceLocker,requests,log:journal,debrief};
    main.append((views[view]||board)());body.append(sidebar(),main);app.replaceChildren(body);document.title="Husky Engines | "+(view==="scene"?scene(active).title:"Simulation");
  }
  init();
})();

