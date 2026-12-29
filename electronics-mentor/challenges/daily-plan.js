/* Daily guided session: recall, new concept, then 1-3 projects by complexity. Each step unlocks the next.
   Uses the page's helpers: el, btn, go, store, keep, app, day, rec, lrec, dueCards, review, intro, lesson, bench,
   tabs, home, view, LESSONS, MISSIONS, localDate (ISO time -> local yyyy-mm-dd).
   When a mission passes set rec.passedOn=day() the first time; when a recall round ends set store.recallDay=day();
   end every activity with nextBtn() or goNext(). After loading saved progress, drop store.plan and redraw.
   WEIGHT maps each mission id to its complexity: 1 simple, 2 medium, 3 hard. */
const introDone=()=>!!store.intro||MISSIONS.some(m=>rec(m.id).passed);
const WEIGHT={m1:1,m2:1,m3:1,m4:2,m5:1,m6:1,m7:2,m8:3,m9:2},BUDGET=3;
const builtToday=m=>{const r=rec(m.id);return r.passed&&(r.passedOn||(r.at?localDate(r.at):""))===day()};
const lessonSteps=id=>LESSONS.filter(l=>l.before===id&&!lrec(l.id).done).map(l=>({t:"lesson",id:l.id}));
function makePlan(){const items=[];
if(dueCards().length||store.recallDay===day())items.push({t:"review"});
if(!introDone())items.push({t:"intro"});
LESSONS.filter(l=>{const r=lrec(l.id);return r.done&&r.at&&localDate(r.at)===day()}).forEach(l=>items.push({t:"lesson",id:l.id}));
const built=MISSIONS.filter(builtToday);let pts=built.reduce((a,m)=>a+WEIGHT[m.id],0),n=built.length;
built.forEach(m=>items.push({t:"mission",id:m.id}));
for(const m of MISSIONS.filter(m=>!rec(m.id).passed)){if(n&&pts+WEIGHT[m.id]>BUDGET)break;items.push(...lessonSteps(m.id),{t:"mission",id:m.id});pts+=WEIGHT[m.id];n++}
if(!items.some(i=>i.t==="lesson")){const l=LESSONS.find(l=>!lrec(l.id).done);if(l){const at=items.findIndex(i=>i.t==="mission");items.splice(at<0?items.length:at,0,{t:"lesson",id:l.id})}}
if(!items.some(i=>i.t==="mission"))items.push({t:"free"});
return{date:day(),v:5,items,done:[]}}
function plan(){if(!store.plan||store.plan.date!==day()||store.plan.v!==5){store.plan=makePlan();keep()}return store.plan}
const stepDone=it=>(store.plan.done||[]).includes(it.t)||(it.t==="review"?store.recallDay===day()||!dueCards().length:it.t==="intro"?introDone():it.t==="mission"?!!rec(it.id).passed:it.t==="lesson"?lrec(it.id).done:false);
const markStep=t=>{if(!store.plan)return;store.plan.done=[...new Set([...(store.plan.done||[]),t])];keep()};
function stepInfo(it){if(it.t==="review")return["🔁","Recall first",`${Math.min(dueCards().length,6)||"No"} cards · 5 min`,()=>review(dueCards().slice(0,6))];
if(it.t==="intro")return["📘","Lesson 0: the basics","Read and try · 10 min",intro];
if(it.t==="lesson"){const l=LESSONS.find(x=>x.id===it.id);return[l.icon,"Lesson: "+l.title,"New concept · 10 min",()=>lesson(l)]}
if(it.t==="mission"){const m=MISSIONS.find(x=>x.id===it.id);return[m.icon,"Build: "+m.title,"Lab project · required",()=>bench(m)]}
return["🧪","Free lab: rebuild one circuit from memory","15 min",()=>{markStep("free");bench(null)}]}
const nextItem=()=>plan().items.find(i=>!stepDone(i));
const openStep=it=>{planStep=it;view="activity";go(stepInfo(it)[3]);tabs()};
const goNext=()=>{const it=nextItem();if(it)openStep(it);else go(home)};
const nextBtn=()=>{const it=nextItem();return btn(it?`Next: ${stepInfo(it)[1]} →`:"✓ Day done · back to Today",goNext,"go")};
function stepCheck(){if(!planStep||planStep.t!=="free"||view==="today"||!stepDone(planStep))return;if(document.querySelector(".nextstep"))return;const b=btn("✓ Step done · next",()=>{b.remove();goNext()},"go nextstep");document.body.append(b)}
/* Inside home(), after the header: */
function todaySteps(){const p=plan(),left=p.items.filter(i=>!stepDone(i));
const projects=p.items.filter(i=>i.t==="mission"&&stepDone(i)).length,extra=MISSIONS.find(m=>!rec(m.id).passed);
if(left.length)app.append(btn(left.length===p.items.length?"▶ Start":"▶ Continue",goNext,"go"));
app.append(el("h2","Today"),el("p","🧑‍🏫 "+(!left.length?`Session complete: ${projects} project${projects===1?"":"s"} built today.`:left[0].t==="review"?"First, recall. Answer before you look at the options.":"Recall, then the concept, then you build it. A project is part of every day."),"hint"));
p.items.forEach((it,i)=>{const[ic,title,sub]=stepInfo(it),ok=stepDone(it),locked=!ok&&it!==left[0],b=btn("",()=>openStep(it),"mission"+(ok?" yes":""));b.append(el("div",`${ok?"✅":locked?"🔒":ic} ${i+1}. ${title}`,"row"),el("div",sub,"small"));if(locked){b.disabled=true;b.style.opacity=".55"}app.append(b)});
if(!left.length&&extra)app.append(btn(`＋ Extra project (optional): ${extra.title}`,()=>{p.items.push(...lessonSteps(extra.id),{t:"mission",id:extra.id});keep();goNext()}));}
