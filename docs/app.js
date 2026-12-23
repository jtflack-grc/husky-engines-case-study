"use strict";
// Render static public case data using safe text nodes. No API, no storage, no user data collection.
const payload=window.PHASE_ZERO;
const main=document.querySelector("#main");
const links={intro:"Start here",overview:"Overview",boundaries:"Assurance boundaries",evidence:"Evidence explorer",requests:"Discovery register",gates:"Decision gates",method:"Methodology"};
const repo="https://github.com/jtflack-grc/husky-engines-case-study/blob/main/";
// Fictional roles from the analyzed case's people file; display context only.
const people=[
 ["Marcus Hale","Interim CEO / sponsor","Former engineering lead; accountable for the engagement and business priorities.","Marcus"],
 ["Priya Raman","Head of safety","Owns safety review and can halt a driving-software release.","Priya"],
 ["Joanne Bright","Compliance lead","Oversees a three-person team and company policies.","Joanne"],
 ["Tom Lindqvist","Security lead","Leads six staff focused mainly on corporate IT and cloud; the portal is outside his team.","Tom"],
 ["Anil Mehra","Cloud architect","Runs the separate government and healthcare portal with a four-person team.","Anil"],
 ["Mei-Lin Zhao","Procurement lead","Signs most vendor contracts and coordinates supplier reviews.","Mei-Lin"],
 ["Karl Brandt","Munich engineering lead","Runs the European engineering office and test-car garage.","Karl"],
 ["Rhea Calloway","Founder (departed)","Formerly managed the Merlion supplier relationship; the board appointed Marcus after she left.","Rhea"]
];
const original="https://github.com/GRCEngClub/husky-engines-case-study/blob/d0229092d561dee82e7dd54b6bc8165b0b80e9c3/";
function ownerContext(value){return typeof value==="string"?people.filter(p=>new RegExp("\\b"+p[3]+"\\b","i").test(value)):[];}
function el(tag,cls,txt){const x=document.createElement(tag);if(cls)x.className=cls;if(txt!==undefined)x.textContent=txt;return x;}
function add(parent,...children){for(const x of children)parent.append(x);return parent;}
function link(text,href,cls){const a=el("a",cls,text);a.href=href;if(href.startsWith("https://")){a.target="_blank";a.rel="noopener"}return a;}
function heading(kicker,title,desc){return add(el("header","heading"),el("span","eyebrow",kicker),el("h1","",title),el("p","",desc))}
function badge(text,kind="neutral"){return el("span","status "+kind,text)}
function idLabel(id){return el("span","id",id)}
function route(id){let k={S:"evidence",A:"evidence",F:"evidence",B:"boundaries",E:"requests",G:"gates"}[id[0]];return "#"+k+"/"+id}
function chips(parent,ids){const box=el("div","chips");if(!ids.length)box.append(el("span","muted small","None recorded"));for(const id of ids)box.append(link(id,route(id),"chip"));parent.append(box);}
function fields(parent, label, value){const box=add(el("div","field"),el("div","meta",label));if(Array.isArray(value))chips(box,value);else box.append(el("p","",value??"Not recorded"));if(label==="Proposed owner"||label==="Proposed approver"){const matches=ownerContext(value);if(matches.length){const roles=el("div","owner-context");for(const [name,role] of matches)roles.append(el("span","",""+name+" · "+role));box.append(roles)}}parent.append(box);return box;}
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
 add(lead,el("span","eyebrow","i on GRC / worked assurance engagement"),el("h1","intro-title","Phase Zero"),el("h2","intro-proposition","Evidence readiness precedes assurance."),el("p","intro-lede","Husky Engines, a fictional autonomous vehicle company, needs to know what to fix first, which obligations apply, and how to prove its controls work. Interim CEO Marcus Hale has engaged an outside compliance team."));
 lead.append(el("p","intro-mandate","Phase Zero begins with the evidence: establish scope, reconcile conflicting records and determine which decisions can responsibly proceed."));
 const mode=add(el("section","experience-choice"),el("h3","","Choose your experience"));
 const choices=el("div","experience-grid");
 const explorer=add(el("article","experience-card"),el("span","eyebrow","Professional reference"),el("h4","","Explore the case"),el("p","","Browse the completed Phase Zero analysis, evidence register, discovery requests and decision gates."),link("Open the explorer →","#overview","intro-secondary"));
 const game=add(el("article","experience-card game-choice"),el("span","eyebrow","Playable simulation"),el("h4","","Play the GRC game"),el("p","","Become the practitioner. Choose a role, investigate the case, manage limited resources and defend your decisions in a final report."),link("Play the game →","sim/","intro-primary"));
 choices.append(explorer,game);mode.append(choices);
 lead.append(mode,add(el("p","intro-note"),document.createTextNode("An independent Phase Zero methodology by John Flack, applied to Ky Kyler’s Husky Engines case. "),link("Read the methodology →","#method")));
 const console=el("aside","intro-console");
 add(console,el("span","eyebrow","THE FICTIONAL CLIENT"),el("h2","","Husky Engines"),el("p","","Based in Columbus, Ohio, Husky builds autonomous driving technology and has two distinct lines of business."));
 const business=el("div","intro-flow");
 for(const [title,desc] of [["US freight operations","Driverless trucks carry commercial freight, hospital supplies, specimens and repatriated remains. Fleet operators monitor telemetry but do not drive the trucks."],["European driving systems","Husky sells its autonomous driving system for commercial fleet cars in Germany, France and the UK. Its safety and engineering teams handle vehicle approval." ]]){
   business.append(add(el("div","brief-business"),el("h3","",title),el("p","",desc)));
 }
 const counts=el("div","intro-counts");
 for(const [number,label] of [["~1,400","Employees"],["140","US trucks"],["~60","European test cars"]])counts.append(add(el("div","intro-count"),el("strong","",number),el("span","",label)));
 console.append(business,counts,add(el("div","brief-source"),link("Source: company story ↗",original+"case/story.md")));
 hero.append(lead,console);
 const mandate=el("section","brief-mandate");
 add(mandate,add(el("div","brief-why"),el("h2","","Why this engagement exists"),el("p","","After founder Rhea Calloway’s departure, the board appointed Marcus, formerly VP of Engineering. Investors and prospective partners now want assurance, the fuel-card bank wants PCI compliance, and leadership needs a credible baseline without interrupting product development."),link("Original engagement brief ↗",original+"case/engagement.md")),add(el("div","brief-constraints"),el("h3","","The constraints"),add(el("div","constraint-grid"),add(el("div"),el("strong","","1"),el("span","","Additional hire")),add(el("div"),el("strong","","~$150K"),el("span","","Tool budget")),add(el("div"),el("strong","","No pause"),el("span","","AI development")))));
 const context=el("section","brief-section");
 context.append(add(el("header","brief-heading"),el("h2","","The operating environment"),el("p","","A starting inventory, not a verified architecture.")));
 const contextGrid=el("div","brief-grid");
 for(const [title,desc,record] of [
 ["Main AWS account","Fleet Operations receives location, speed, temperature and fault telemetry; AI Engineering trains models using road recordings, labeled data and maps. Cab-camera footage also resides here.","B02"],
 ["Separate AWS account","The government and healthcare portal handles orders, delivery records and medical shipments. Its segregation and obligations still need evidence.","B03"],
 ["Vehicle and release chain","Vehicle Engineering owns the driving software; Merlion supplies compute hardware and firmware. Corporate IT, the source repository and build pipeline support software delivery.","B01"],
 ["Beyond the cloud","Shipping documents move among paper, tablets, scans and the portal. Driver records, fuel cards, fuel-stop procedures, carriers and external AI tools add further scope questions.","B06"]
 ]){
   contextGrid.append(add(el("article","brief-card"),el("h3","",title),el("p","",desc),link("View provisional boundary ↗",route(record),"brief-card-link")));
 }
 context.append(contextGrid,add(el("div","brief-source"),link("Source: systems and data inventory ↗",original+"case/systems-and-data.md"),link("Vehicle and shipping terminology ↗",original+"case/terminology.md")));
 const stakeholders=el("section","brief-section");
 stakeholders.append(add(el("header","brief-heading"),el("h2","","Who you will encounter"),el("p","","These fictional case participants appear throughout the discovery requests and decision gates. Their roles provide context; their statements are not independently verified.")));
 const directory=el("div","people-grid");
 for(const [name,role,desc] of people)directory.append(add(el("article","person-card"),el("h3","",name),el("div","person-role",role),el("p","",desc)));
 stakeholders.append(directory,add(el("p","brief-external"),el("strong","","External dependencies: "),document.createTextNode("Merlion (compute and firmware), Liberty Wireless (US cellular service), FuelPoint (fueling and vehicle checks), Patriot Commerce Bank (fuel cards), Roadwise (driver screening and training), Veterans Affairs and Northeast Health Partners (healthcare customers).")));
 stakeholders.append(add(el("div","brief-source"),link("Source: people ↗",original+"case/people.md"),link("Customers and vendors ↗",original+"case/customers-and-vendors.md")));
 const incidents=el("section","brief-section");
 incidents.append(add(el("header","brief-heading"),el("h2","","Two worst-day scenarios"),el("p","","The case packet includes two events Marcus wants the company to be ready for. Both are starting points for investigation, not established root causes.")));
 const scenarioGrid=el("div","scenario-grid");
 for(const [name,label,desc,record,source] of [
 ["The Hot Box","Vehicle safety / Exhibit D","During a closed-course validation drive, a truck’s main computer stopped reporting and the fallback brought it to a stop partly across the lane. The internal report treated it as an isolated hardware fault. Could the available evidence justify that conclusion or demonstrate safe fallback?", "F01","exhibits/hot-box.md"],
 ["The Regional Blackout","Resilience / Exhibit E","A regional cellular outage interrupted fleet visibility during a software rollout. Two trucks carrying specimens were unreachable; a recovered temperature log showed an excursion. How can Husky establish service continuity, actual software state and shipment disposition?", "F04","exhibits/regional-blackout.md"]
 ]){
   scenarioGrid.append(add(el("article","scenario-card"),el("span","eyebrow",label),el("h3","",name),el("p","",desc),add(el("div","brief-source"),link("Read the exhibit ↗",original+source),link("Our initial finding →",route(record)))));
 }
 incidents.append(scenarioGrid);
 const bridge=el("section","brief-bridge");
 const bridgeCopy=add(el("div"),el("h2","","Where Phase Zero takes over"),el("p","","Stakeholder requests do not establish legal or contractual scope. Reported control performance does not prove effectiveness. Before promising a fix, we need to establish service and data boundaries, identify contradictory statements, specify the evidence required and record the approval criteria for subsequent work."));
 const next=add(el("div","brief-next"),el("span","eyebrow","THE WORKED EXAMPLE"),add(el("div","intro-counts"),...[[ "boundaries","Boundaries","#boundaries"],["requests","Requests","#requests"],["gates","Gates","#gates"]].map(([k,label,href])=>add(link("",href,"intro-count"),el("strong","",payload.counts[k]),el("span","",label)))),link("Explore the engagement →","#overview","intro-primary"),link("Play the GRC game →","sim/","intro-secondary sim-launch"));
 bridge.append(bridgeCopy,next);
 const bottom=el("section","intro-context");
 const caveat=add(el("div","intro-context-copy"),el("h3","","Scope of our work"),el("p","","This is a demonstration of engagement and evidence readiness, not a completed audit, a compliance certification or an operational safety determination. No real systems were accessed or tested; no gate has been approved and neither incident has a verified resolution."));
 const credit=add(el("div","intro-context-copy"),el("h3","","Original scenario"),el("p","","Husky Engines was created by Ky Kyler and shared through the GRC Engineering Club. Phase Zero is a separately authored companion; the case, exhibits and fictional stakeholders are hers."),link("Read the complete source case ↗","https://github.com/GRCEngClub/husky-engines-case-study"));
 bottom.append(caveat,credit);
 main.append(hero,mandate,context,stakeholders,incidents,bridge,bottom);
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


