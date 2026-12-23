"use strict";
// Render static public case data using safe text nodes. No API, no storage, no user data collection.
const payload=window.PHASE_ZERO;
const main=document.querySelector("#main");
const links={intro:"Start here",overview:"Overview",boundaries:"Assurance boundaries",evidence:"Evidence explorer",requests:"Discovery register",gates:"Decision gates",method:"Methodology"};
const repo="https://github.com/jtflack-grc/husky-engines-case-study/blob/main/";
function el(tag,cls,txt){const x=document.createElement(tag);if(cls)x.className=cls;if(txt!==undefined)x.textContent=txt;return x;}
function add(parent,...children){for(const x of children)parent.append(x);return parent;}
function link(text,href,cls){const a=el("a",cls,text);a.href=href;if(href.startsWith("https://")){a.target="_blank";a.rel="noopener"}return a;}
function heading(kicker,title,desc){return add(el("header","heading"),el("span","eyebrow",kicker),el("h1","",title),el("p","",desc))}
function badge(text,kind="neutral"){return el("span","status "+kind,text)}
function idLabel(id){return el("span","id",id)}
function route(id){let k={S:"evidence",A:"evidence",F:"evidence",B:"boundaries",E:"requests",G:"gates"}[id[0]];return "#"+k+"/"+id}
function chips(parent,ids){const box=el("div","chips");if(!ids.length)box.append(el("span","muted small","None recorded"));for(const id of ids)box.append(link(id,route(id),"chip"));parent.append(box);}
function fields(parent, label, value){const box=add(el("div","field"),el("div","meta",label));if(Array.isArray(value))chips(box,value);else box.append(el("p","",value??"Not recorded"));parent.append(box);return box;}
function section(title,href){const box=el("section","section");const head=add(el("div","sectionhead"),el("h2","",title));if(href)head.append(link("Explore ↗",href));box.append(head);return box}
function stateLabel(r){return r.state.replaceAll("_"," ")}
function rowline(id,title,sub,tag,kind){return add(el("div","rowline"),link(id,route(id),"id"),add(el("div"),link(title,route(id)),el("p","",sub)),badge(tag,kind))}
function notice(text){return add(el("div","notice"),el("strong","","Evidence limitation. "),document.createTextNode(text))}
function displayKind(r){return r.recommendation?.includes("safety")?"urgent":r.state==="released"?"good":r.state==="held"?"":"neutral"}
function gateStatus(g){return g.state==="held"?"HELD":g.state.toUpperCase()}
function gateRecommendation(g){return g.recommendation==="hold"?"No release recommended":g.recommendation}
function titleFor(kind,r){return ({sources:r.locator,claims:r.statement,findings:r.observation,boundaries:r.name,requests:r.request,gates:r.decision})[kind]}
const model=payload?.register;
if(!model){main.append(el("p","","Generated register not available. See the repository for the methodology."));}
else{
document.querySelector("#version").textContent="v"+model.meta.version;
document.querySelector("#snapshot").textContent=model.meta.as_of;
const kinds=["sources","claims","findings","boundaries","requests","gates"];
const byId=new Map(kinds.flatMap(k=>model[k].map(r=>[r.id,{kind:k,r}])));
function intro(){
 const hero=el("section","intro-hero");
 const lead=el("div","intro-copy");
 add(lead,el("span","eyebrow","i on GRC / assurance engineering"),el("h1","intro-title","Phase Zero"),el("h2","intro-proposition","Evidence readiness precedes assurance."),el("p","intro-lede","Before assessing controls or recommending a fix, establish the boundaries of the engagement, what the evidence actually supports, and which decisions can credibly proceed."));
 const action=el("div","intro-actions");
 action.append(link("Explore the engagement →","#overview","intro-primary"),link("Read the methodology","#method","intro-secondary"));
 lead.append(action,el("p","intro-note","An independent methodology and interactive worked example by John Flack. Built for practitioners who need to defend decisions, not just produce compliance artifacts."));
 const console=el("aside","intro-console");
 add(console,el("span","eyebrow","FIRST REFERENCE ENGAGEMENT"),el("h2","","Husky Engines"),el("p","","A fictional autonomous transport company faces safety, cloud, AI, logistics and supplier assurance questions. Its leadership asks an outside team to prioritize fixes with limited resources."));
 const flow=el("div","intro-flow");
 for(const [n,name,desc] of [["01","Establish the scope","Map systems, data and trust boundaries."],["02","Trace the evidence","Separate source records, assertions and unresolved findings."],["03","Decide what can proceed","Identify evidence requests and hold or escalate decisions."]]){
   flow.append(add(el("div","intro-step"),el("span","step-num",n),add(el("div"),el("h3","",name),el("p","",desc))));
 }
 console.append(flow);
 const counts=el("div","intro-counts");
 for(const [k,label,route] of [["boundaries","Boundaries","#boundaries"],["requests","Requests","#requests"],["gates","Gates","#gates"]]){
   const a=link("",route,"intro-count");a.append(el("strong","",payload.counts[k]),el("span","",label));counts.append(a);
 }
 console.append(counts);
 hero.append(lead,console);
 const bottom=el("section","intro-context");
 const caveat=add(el("div","intro-context-copy"),el("h3","","What you're looking at"),el("p","","This is a decision-readiness explorer, not an audited company, a compliance score or a production system. The case records are incomplete by design; no real systems have been accessed or tested. The explorer follows the available evidence without inventing the missing architecture."));
 const credit=add(el("div","intro-context-copy"),el("h3","","Original scenario"),el("p","","Husky Engines was created by Ky Kyler and shared through the GRC Engineering Club. Phase Zero is a separately authored companion, preserving the original case and extending its engagement-lead perspective."),link("Read the source case ↗","https://github.com/GRCEngClub/husky-engines-case-study"));
 bottom.append(caveat,credit);
 main.append(hero,bottom);
}

function overview(){
 main.append(heading("Engagement inception / reference implementation","Evidence readiness precedes assurance.","Establish what is known, what remains unresolved, and which decisions the available evidence can actually support."));
 main.append(notice("Husky Engines is fictional. All source observations are packet-level; no systems were accessed or tested and no gate is approved."));
 const stats=el("div","stats");
 for(const [k,label,view] of [["boundaries","Scope boundaries","boundaries"],["sources","Source records","evidence"],["requests","Evidence requests","requests"],["gates","Decision gates","gates"]]){const a=link("","#"+view,"stat");a.append(el("strong","",payload.counts[k]),el("span","",label));stats.append(a)}
 main.append(stats);
 const left=section("Decision readiness","#gates");
 const summary=el("p","small muted",payload.gate_states.released+" released · "+payload.gate_states.held+" held · "+payload.gate_states.conditional+" conditional · "+payload.gate_states.referred+" referred");
 left.append(summary);
 for(const g of model.gates)left.append(rowline(g.id,g.decision,gateRecommendation(g),gateStatus(g),displayKind(g)));
 const right=section("Immediate triage","#evidence/F01");
 for(const f of model.findings.filter(x=>x.priority.startsWith("Immediate")))right.append(rowline(f.id,f.observation.split(";")[0],f.priority,"REVIEW","urgent"));
 const caveat=el("p","small muted","Triage is a recommendation to qualified owners, not a definitive root cause or approved production change.");
 right.append(caveat);
 const brief=section("Engagement constraints");brief.append(el("p","","One additional hire, roughly $150,000 for tools, and continuing AI development. These are constraints—not allocated resources or proof of approval."),el("div","divider"),el("p","",payload.review_flags.length+" review flags from the structural validator. A clean register does not establish evidence sufficiency."));
 main.append(add(el("div","two"),left,add(el("div"),right,el("div","divider"),brief)));
}
function detail(kind,r,box){
 box.replaceChildren();
 if(!r){box.append(el("p","empty","Select a record."));return}
 add(box,add(el("div","badge-row"),idLabel(r.id),badge(stateLabel(r),r.state==="held"?"":"neutral")),el("h2","",titleFor(kind,r)));
 if(kind==="sources"){fields(box,"Record type",({N:"Narrative",A:"Assertion",S:"Summary",P:"Primary artifact",R:"Reperformed test"})[r.classification]);fields(box,"Observation",r.observation);fields(box,"Limitations",r.limitations);const f=fields(box,"Pinned source",r.locator);f.append(link("Open source at analyzed revision ↗",r.url));fields(box,"Related evidence requests",r.requests);fields(box,"Potential downstream impact (conservative)",payload.impact[r.id]||[])}
 if(kind==="claims"){fields(box,"Assessment",r.assessment);fields(box,"Source records",r.sources);fields(box,"Resolution",r.resolution);fields(box,"Requests",r.requests)}
 if(kind==="findings"){fields(box,"Priority",r.priority);fields(box,"Basis / confidence",r.basis);fields(box,"Proposed action / closure",r.action);fields(box,"Sources",r.sources);fields(box,"Reconciliation records",r.claims)}
 if(kind==="boundaries"){fields(box,"Known at packet level",r.known);fields(box,"Unresolved interfaces",r.unknown);fields(box,"Source records",r.sources);fields(box,"Evidence requests",r.requests)}
 if(kind==="requests"){fields(box,"Proposed owner",r.owner);fields(box,"Target",r.target);fields(box,"Acceptance criteria",r.acceptance);fields(box,"Gates potentially informed",r.gates);fields(box,"Evidence received",r.evidence);fields(box,"Acceptance record",r.acceptance_record?.rationale??null)}
 if(kind==="gates"){fields(box,"Recorded disposition",r.disposition);fields(box,"Recommendation",gateRecommendation(r));fields(box,"Proposed approver",r.owner);fields(box,"Acceptance criteria",r.criteria);fields(box,"Required requests",r.requests);fields(box,"Gate prerequisites",r.dependencies);fields(box,"Approval",r.approval?.approver??null);fields(box,"Approved scope",r.scope);if(r.conditions)fields(box,"Limits",r.conditions.allowed+" / Excluded: "+r.conditions.excluded+" / Expires: "+r.conditions.expires)}
}
function browse(view,id){
 const specs={boundaries:["Discovery scope","Assurance boundaries","Provisional boundary inventory. Discovery scope does not establish final authorization or legal scope."],evidence:["Source lineage","Evidence explorer","Read packet observations, reconciliation tasks and preliminary findings. Follow stable record IDs to linked requests and decisions."],requests:["Outstanding discovery","Evidence request register","Requests define what is needed, who might supply it, and what it would unlock. None have been accepted."],gates:["Decision integrity","Decision gates","Recorded status is distinct from a recommendation. Held gates do not prevent qualified owners from escalating immediate issues."]};
 main.append(heading(...specs[view]));
 const allowed=view==="evidence"?["sources","claims","findings"]:[view];
 let kind=id&&allowed.includes(byId.get(id)?.kind)?byId.get(id).kind:allowed[0];
 let selection=id&&byId.has(id)&&byId.get(id).kind===kind?id:null;
 const tabs=el("div","tabs"), toolbar=el("div","toolbar"), list=el("div","record-list"), panel=el("article","detail");
 const filter=el("input");filter.type="search";filter.placeholder="ID, title, owner or detail";filter.setAttribute("aria-label","Filter records");
 const selector=el("select");selector.setAttribute("aria-label","Filter status");
 const counter=el("span","counter");toolbar.append(add(el("label"),document.createTextNode("Search"),filter),add(el("label"),document.createTextNode("Status"),selector),counter);
 const labels={sources:"Source records",claims:"Assertions",findings:"Findings"};
 function switchKind(k){kind=k;selection=null;filter.value="";renderTabs();renderOptions();renderList()}
 function renderTabs(){tabs.replaceChildren();if(allowed.length>1)for(const k of allowed){const b=el("button","tab",labels[k]);b.type="button";b.setAttribute("aria-pressed",String(k===kind));b.addEventListener("click",()=>switchKind(k));tabs.append(b)}}
 function renderOptions(){selector.replaceChildren();const all=el("option","","All statuses");all.value="";selector.append(all);for(const s of [...new Set(model[kind].map(r=>r.state))]){const o=el("option","",s);o.value=s;selector.append(o)}}
 function renderList(){let rows=model[kind].filter(r=>(!selector.value||r.state===selector.value)&&JSON.stringify(r).toLowerCase().includes(filter.value.toLowerCase()));counter.textContent=rows.length+" / "+model[kind].length+" records";if(!rows.some(r=>r.id===selection))selection=rows[0]?.id;list.replaceChildren();if(!rows.length)list.append(el("p","empty","No matching records."));for(const r of rows){const b=el("button");b.type="button";b.dataset.id=r.id;b.setAttribute("aria-pressed",String(selection===r.id));b.append(idLabel(r.id),el("strong","",titleFor(kind,r)),el("small","",stateLabel(r)));b.addEventListener("click",()=>{selection=r.id;for(const n of list.querySelectorAll("button"))n.setAttribute("aria-pressed",String(n.dataset.id===selection));detail(kind,r,panel);history.replaceState(null,"",route(r.id));if(window.innerWidth<591)panel.scrollIntoView({block:"nearest"})});list.append(b)}detail(kind,rows.find(r=>r.id===selection),panel)}
 filter.addEventListener("input",renderList);selector.addEventListener("change",renderList);renderTabs();renderOptions();renderList();
 main.append(tabs,toolbar,add(el("div","records"),list,panel));
}
function method(){
 main.append(heading("Reusable approach","Methodology","Phase Zero is the discovery and evidence-readiness layer—not a certification, a risk score or proof of control effectiveness."));
 const steps=[["Decision mandate","Name the requested action, recipient, accountable authority and consequence of error."],["Provisional scope","Map systems, services, data, identities, trust boundaries and outsourced dependencies."],["Source facts and assertions","Record what the evidence says; distinguish narrative, assertion, summary, primary evidence and independently reperformed tests."],["Evidence sufficiency","Identify gaps, conflicts, coverage and provenance; request the smallest decision-relevant artifact."],["Decision gate","Record explicit approval, scope, conditions and criteria. Escalate urgent issues independently."],["Reopen and review","When evidence changes, identify affected records; prior releases must be reconsidered."]];
 const proc=section("Workflow");steps.forEach(([title,body],i)=>proc.append(add(el("div","step"),el("b","",String(i+1).padStart(2,"0")),add(el("div"),el("h3","",title),el("p","",body)))));
 const evidence=section("Evidence classes");for(const [code,meaning] of Object.entries({N:"Narrative: scenario constraints",A:"Assertion: stakeholder or owner claim",S:"Summary: supplied record extract",P:"Primary: original artifact with lineage",R:"Reperformed: independently documented test"})){evidence.append(add(el("div","rowline"),idLabel(code),el("p","",meaning)))}
 const checks=section("Integrity and provenance");checks.append(el("p","","The generated report checks structure, references and recorded gate prerequisites. It cannot assess actual evidence authenticity, legal applicability or vehicle safety. All records remain unapproved in the supplied case."),el("div","divider"),el("div","meta","Canonical register SHA-256"),el("div","hash",payload.source_sha256),add(el("div","linklist"),link("Generated report ↗",repo+"phase-zero/DECISION-REPORT.md"),link("JSON register ↗",repo+"phase-zero/data/husky.json"),link("Validation tooling ↗",repo+"phase-zero/tools/validate.py"),link("Reusable worksheet ↗",repo+"phase-zero/08-workbook.md"),link("Complete methodology ↗",repo+"phase-zero/02-methodology.md")));
 main.append(add(el("div","two"),proc,add(el("div"),evidence,el("div","divider"),checks)));
}
function render(){
 const [raw,id]=location.hash.slice(1).split("/");
 const view=Object.hasOwn(links,raw)?raw:"intro";
 document.body.classList.toggle("intro-mode",view==="intro");
 main.classList.remove("view-enter");
 void main.offsetWidth;
 main.classList.add("view-enter");
 main.replaceChildren();
 for(const a of document.querySelectorAll("#nav a")){if(a.dataset.view===view)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")}
 document.title="Phase Zero | "+links[view];
 if(view==="intro")intro();else if(view==="overview")overview();else if(view==="method")method();else browse(view,id);
}
document.querySelector(".skip").addEventListener("click",e=>{e.preventDefault();main.focus();main.scrollIntoView({block:"start"});});
window.addEventListener("hashchange",()=>{render();main.focus();window.scrollTo({top:0,behavior:"instant"});});render();
}
