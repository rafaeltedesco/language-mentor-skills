/* ===== Pitch Journal ===== */
const CRIT=[["headline","🎯 Bottom line first"],["value","🔥 Why it matters"],["walk","🚶 Walkthrough"],["trade","⚖️ Trade-offs"],["edge","🧩 Edge cases"],["plain","🧼 Plain and short"]];
const GOALSCORE=75,GAPS=[1,3,7,14,30];
const scen=id=>SCEN.find(s=>s.id===id),con=id=>CONCEPTS.find(c=>c.id===id);
const crec=id=>{const r=get("c-"+id);return{seen:r.seen||false,cards:con(id).cards.map((_,i)=>(r.cards||[])[i]||{box:0,due:"",days:[]})}};
const mastered=id=>crec(id).cards.every(c=>c.days.length>=3);
const dueCards=()=>CONCEPTS.flatMap(c=>{const r=crec(c.id);return r.seen?r.cards.map((k,i)=>({c:c.id,i,due:k.due})).filter(k=>k.due<=day()):[]});
const ex=id=>get("ex-"+id);
const onDay=(at,d=day())=>!!at&&day(0,new Date(at))===d;
/* ===== XP, companion ===== */
const xpNow=()=>CONCEPTS.reduce((a,c)=>{const r=crec(c.id);return a+(r.seen?10:0)+r.cards.filter(k=>k.days.length>=3).length*5},0)
 +SCEN.reduce((a,s)=>a+(ex(s.id).best||0)+Math.round((get("sort-"+s.id).best||0)/5)+Math.round((get("obj-"+s.id).best||0)/2)+Math.round((get("reh-"+s.id).best||0)/2),0)+(get("own").xp||0);
const RANKS=[[0,"🤐","Quiet bot"],[150,"💬","Clear bot"],[450,"📖","Storyteller bot"],[900,"🎤","Presenter bot"],[1500,"🤝","Persuader bot"],[2500,"👑","Boardroom bot"]];
const PET={stages:RANKS.map(r=>[r[0],r[2]]),hue:14,goal:"boardroom ready"};
const petXp=()=>Math.max(xpNow(),get("pet").best||0);
const rank=()=>RANKS.filter(r=>petXp()>=r[0]).length-1;
const readiness=()=>Math.round(100*(.25*CONCEPTS.filter(c=>mastered(c.id)).length/CONCEPTS.length+.55*SCEN.reduce((a,s)=>a+Math.min(1,(ex(s.id).best||0)/GOALSCORE),0)/SCEN.length+.2*SCEN.reduce((a,s)=>a+Math.min(1,(get("obj-"+s.id).best||0)/GOALSCORE),0)/SCEN.length));
function earn(path,data){const x=xpNow(),r=rank();save(path,data);const g=xpNow()-x;if(g>0){const n=el("div",`+${g} XP`,"gain");document.body.append(n);setTimeout(()=>n.remove(),1500)}
if(xpNow()>(get("pet").best||0))save("progress/pet",{best:xpNow()});if(rank()>r)Journey.evolve(PET,r,rank(),()=>{win();confetti()});bar()}
const logAttempt=o=>save("progress/att-"+Date.now(),o);
const streak=()=>{const days=new Set(all("att-").map(a=>day(0,new Date(a.at))));let n=0,i=days.has(day())?0:1;while(days.has(day(-i))){n++;i++}return n};
/* ===== today ===== */
const nextScen=()=>{const owed=SCEN.find(s=>ex(s.id).owe&&!onDay(ex(s.id).at));return owed||SCEN.find(s=>!ex(s.id).tries)||[...SCEN].sort((a,b)=>(ex(a.id).best||0)-(ex(b.id).best||0))[0]};
function makePlan(){const items=[],due=dueCards(),fresh=CONCEPTS.find(c=>!crec(c.id).seen),s=nextScen();
if(due.length)items.push({t:"review"});if(fresh&&due.length<9)items.push({t:"concept",id:fresh.id});
items.push({t:"sort",id:s.id},{t:"explain",id:s.id});
const n=all("plan-").length;if(items.length<5)items.push({t:n%3===2?"reh":"obj",id:s.id});
return{items:items.slice(0,5)}}
function plan(){const k="plan-"+day();let p=get(k);if(!p.items){p=makePlan();save("progress/"+k,p)}return p}
const stepDone=it=>{if(it.t==="review")return!dueCards().length;if(it.t==="concept")return crec(it.id).seen;const r=get({sort:"sort-",explain:"ex-",obj:"obj-",reh:"reh-"}[it.t]+it.id);return onDay(r.at)};
function info(it){if(it.t==="review")return["🔁","Recall what is due",`${dueCards().length||"No"} cards · 3 min`,()=>go(review,dueCards().slice(0,10))];
if(it.t==="concept"){const c=con(it.id);return[c.icon,"Learn: "+c.name,"Short lesson, 3 questions · 3 min",()=>go(concept,c.id)]}
const s=scen(it.id);return it.t==="sort"?["⚡","Read fast: "+s.name,"Find what matters · 2 min",()=>go(sort,s.id)]:it.t==="explain"?["🗣️",(ex(s.id).owe?"Again: ":"Explain: ")+s.name,`To ${s.who.toLowerCase()} · 5 min`,()=>go(explain,s.id)]:it.t==="obj"?["🥋","Handle the pushback",s.name+" · 3 min",()=>go(objection,s.id)]:["🎬","Rehearse the presentation",s.name+" · 6 min",()=>go(rehearse,s.id)]}
const weakest=()=>{const a=all("att-").filter(x=>x.scores).sort((p,q)=>p.at<q.at?1:-1).slice(0,8);if(!a.length)return null;return CRIT.map(([k,n])=>[n,a.reduce((t,x)=>t+(x.scores[k]||0),0)/a.length]).sort((p,q)=>p[1]-q[1])[0]};
const mentorLine=left=>{if(!left.length)return"Done for today. Now use it once at work: open your next update with the bottom line.";const w=weakest();
if(left[0].t==="review")return"First, recall. Answer before you read the options.";if(w&&w[1]<3.5)return`Your weakest skill now is ${w[0].slice(3).toLowerCase()}. Make it obvious today.`;return"Read for the business point, not the technology. Then say it in under 90 seconds."};
function today(){const p=plan(),left=p.items.filter(i=>!stepDone(i)),r=readiness();
add($,Journey.view({...PET,pct:r,goal:"boardroom ready"},petXp()));
if(left.length)$.append(btn(left.length===p.items.length?"▶ Start":"▶ Continue",()=>info(left[0])[3](),"go"));else $.append(btn("One more round",()=>{save("progress/plan-"+day(),makePlan());go(today)}));
add($,el("h2","Today"),el("p","🧑‍🏫 "+mentorLine(left),"hint"));
p.items.forEach(it=>{const[ic,t,sub,open]=info(it),ok=stepDone(it),b=btn("",open,"row"+(ok?" yes":""));add(b,el("span",ok?"✅":ic,"ico"),add(el("span",null,"grow"),el("b",t),el("small",sub)));$.append(b)})}
const nextBtn=()=>btn("Next step ›",()=>{const p=plan(),it=p.items.find(i=>!stepDone(i));it?info(it)[3]():go(today)},"go");
/* ===== lessons and spaced repetition ===== */
function quiz(list,finish){let k=0;const box=el("div");const show=()=>{if(k>=list.length){finish(box);return}const{c,i}=list[k],[q,...opts]=con(c).cards[i];let answered=false;
const cd=card(el("small",`${k+1} of ${list.length} · ${con(c).name}`),el("h2",q));mix(opts).forEach(o=>cd.append(btn(o,e=>{if(answered)return;answered=true;const right=o===opts[0];mark(c,i,right);e.currentTarget.className=right?"yes":"no";right?good():bad();
if(!right)cd.append(el("p","Answer: "+opts[0],"good"));cd.append(btn("Continue",()=>{k++;show()},"go"))})));box.replaceChildren(cd)};show();return box}
function mark(c,i,right){const r=crec(c),k={...r.cards[i],days:[...r.cards[i].days]};
if(right){if(!k.days.includes(day()))k.days.push(day());k.box=Math.min(5,k.box+(k.due&&k.due>day()?0:1));k.due=day(GAPS[Math.max(0,k.box-1)])}
else if(k.days.length&&Shop.shield()){k.due=day(1)}else{k.box=0;k.days=[];k.due=day(1)}
r.cards[i]=k;earn("progress/c-"+c,{...get("c-"+c),cards:r.cards})}
function concept(id){const c=con(id);add($,back("Practice",practice,"lessons"),el("h1",`${c.icon} ${c.name}`),card(el("b","Why it matters"),el("p",c.why),el("b","How to do it"),el("p",c.how)),card(el("p","Weak: "+c.weak,"warn"),el("p","Strong: "+c.strong,"good")));
const slot=el("div");slot.append(btn("Test me (3 questions)",()=>{slot.replaceChildren(quiz(c.cards.map((_,i)=>({c:id,i})),box=>{earn("progress/c-"+id,{...get("c-"+id),seen:true});box.replaceChildren(card(el("p","Lesson done. These cards come back spaced over the next weeks.","good"),nextBtn()))}));slot.scrollIntoView()},"go"));$.append(slot)}
function review(list){add($,el("h1","🔁 Recall"));if(!list.length){add($,el("p","Nothing is due. Good."),nextBtn());return}
$.append(quiz(list,box=>box.replaceChildren(card(el("p","Recall done.","good"),nextBtn()))))}
/* ===== read fast: sort the facts ===== */
const passage=(s,open)=>{const d=document.createElement("details");d.open=open;add(d,el("summary","The text"),el("p",s.text));return d};
function sort(id){const s=scen(id),t0=Date.now(),pick={};add($,back("Practice",practice,"sort"),el("h1",`${s.icon} ${s.name}`),el("p",`Read once. Then tag each fact for ${s.who.toLowerCase()}.`,"quiet"),card(el("p",s.text)));
const items=mix(s.items.map((x,i)=>i)),rows=items.map(i=>{const chips=el("div",null,"chips"),cd=card(el("p",s.items[i][0]),chips);BUCKETS.forEach(([k,n])=>{const b=btn(n,()=>{if(cd.dataset.done)return;pick[i]=k;[...chips.children].forEach(x=>x.className="");b.className="on"});chips.append(b)});$.append(cd);return[i,cd]});
const out=el("div");const check=btn("Check",()=>{if(Object.keys(pick).length<s.items.length){toast("Tag every fact first.");return}check.remove();const secs=Math.round((Date.now()-t0)/1000);let n=0;
rows.forEach(([i,cd])=>{cd.dataset.done=1;const ok=pick[i]===s.items[i][1];n+=ok;cd.className="card "+(ok?"yes":"no");if(!ok)cd.append(el("small","Belongs in: "+BUCKETS.find(b=>b[0]===s.items[i][1])[1]))});
const score=Math.round(100*n/s.items.length),old=get("sort-"+id);n===s.items.length?(win(),confetti()):good();earn("progress/sort-"+id,{best:Math.max(score,old.best||0),secs:old.secs?Math.min(old.secs,secs):secs});logAttempt({kind:"sort",id,score,secs});
add(out,card(el("h2",`${n} of ${s.items.length} in ${secs} s`),el("p",n===s.items.length?"You read it like a manager. Now say it.":"The tags in red show where to look next time.","hint"),btn("Explain it now",()=>go(explain,id),"go"),nextBtn()))},"go");add($,check,out)}
/* ===== voice and delivery ===== */
let dict=null,rec=null;(async()=>{try{dict=await window.claude?.use("dictation")||null}catch(e){}if(dict){dict.onFinal(({text})=>{if(rec){rec.t.value=(rec.t.value+" "+text).trim();rec.t.oninput&&rec.t.oninput()}});dict.onState(({state})=>{if(rec){rec.b.textContent=state==="listening"?"⏹ Stop speaking":"🎙️ Speak";rec.on=state==="listening"}})}})();
function answerBox(label,rows,onStart){const w=el("div"),t=document.createElement("textarea"),f=el("label",null,"field"),o={el:w,t,spoken:false,started:0};t.rows=rows;add(f,el("span",label),t);
const start=()=>{if(!o.started){o.started=Date.now();onStart&&onStart()}};t.addEventListener("input",start);
if(dict){const b=btn("🎙️ Speak",()=>{if(rec&&rec.b===b&&rec.on){dict.stop();return}rec={t,b,on:false};o.spoken=true;start();dict.start().catch(e=>{toast("The microphone isn't available. You can type.")})},"go");w.append(b)}
else w.append(el("small","Say it out loud first, then type what you said."));w.append(f);return o}
const stopMic=()=>{if(dict&&rec&&rec.on)dict.stop().catch(()=>{})};
const FILL=/\b(um+|uh+|you know|basically|actually|sort of|kind of|i think|maybe|just|like,|so yeah|literally)\b/gi;
function delivery(text,secs,spoken){const words=(text.match(/\b[\w'’-]+\b/g)||[]).length,fill=(text.match(FILL)||[]).map(x=>x.toLowerCase()),longest=Math.max(0,...text.split(/[.!?]+/).map(x=>x.trim().split(/\s+/).filter(Boolean).length));
return{words,secs,wpm:spoken&&secs>5?Math.round(words/secs*60):0,fillers:fill.length,which:[...new Set(fill)].join(", "),longest}}
const deliveryCard=d=>card(el("h2","Delivery"),el("p",`${d.words} words · ${d.secs} s${d.wpm?` · ${d.wpm} words a minute (aim 120–160)`:""}`),el("p",d.fillers?`${d.fillers} hedge or filler words: ${d.which}`:"No hedges or fillers. Clean.",d.fillers>2?"warn":"good"),el("p",`Longest sentence: ${d.longest} words${d.longest>25?". Split it.":""}`,d.longest>25?"warn":"good"));
const timer=(node,target)=>{const t0=Date.now(),id=setInterval(()=>{if(!node.isConnected){clearInterval(id);return}const s=Math.round((Date.now()-t0)/1000);node.textContent=Math.floor(s/60)+":"+String(s%60).padStart(2,"0")+(target?` / aim ${target}`:"");node.style.color=target&&s>parseInt(target)*1?"var(--bad)":""},500);return id};
/* ===== explain it ===== */
function explain(id){const s=scen(id);add($,back("Practice",practice,"explain"),el("h1",`${s.icon} ${s.name}`),el("p",`Listener: ${s.who}`,"hint"));runExplain(s,id)}
function runExplain(s,id){const slot=el("div");$.append(slot);const clk=el("div","0:00","clock");timer(clk,0);
add(slot,card(el("h2","1 · Read"),el("p",s.text),el("p","Look for: the problem, who it helps, the price, the bad day, the decision.","quiet"),clk),btn("I've got it · hide the text",()=>speak(false),"go"));
function speak(short){const limit=short?30:90;let peeked=false;const c=el("div","0:00","clock");const a=answerBox(short?"Same idea in 30 seconds, as if in a lift":`Explain it to ${s.who.toLowerCase()}. Walk them through it.`,short?4:8,()=>timer(c,limit+" s"));
const peek=btn("👀 Peek at the text",()=>{peeked=true;peek.replaceWith(card(el("p",s.text)))},"link"),out=el("div");
const send=btn("Get feedback",async()=>{const text=a.t.value.trim();if(text.split(/\s+/).length<8){toast("Say a bit more first.");return}stopMic();send.disabled=true;const secs=a.started?Math.round((Date.now()-a.started)/1000):0,d=delivery(text,secs,a.spoken);
const v=await think(`You coach an engineer who must sell technical solutions to managers, product owners and directors. Grade this spoken explanation. ${RULE}
Source text: ${s.text}
Listener: ${s.who}. Time limit: ${limit} seconds. Time used: ${secs} s.${peeked?" The learner peeked at the source.":""}
<learner>${text}</learner>
Score 1-5 each: headline (proposal and why now in the first sentence), value (why it matters to the business), walk (one user doing a task, how it helps them), trade (price stated honestly), edge (bad case and protection), plain (no jargon, concise, fits the time). Penalise facts not in the source.${short?" In this 30 second version only headline, value and plain need detail; give walk, trade and edge 3 or more if touched briefly or rightly left out.":""}
Reply only JSON: {"scores":{"headline":0,"value":0,"walk":0,"trade":0,"edge":0,"plain":0},"strength":"one sentence","fix":"the one most important fix","better":"a ${short?"50":"100"} word version, spoken style","said":"one weak phrase of theirs, exact","say":"a stronger way"}`,out);
send.disabled=false;if(v&&v.scores)result(text,d,v,short);else selfGrade(text,d,short,out)},"go");
slot.replaceChildren(el("h2",short?"Say it shorter":"2 · Explain"),c,a.el,peek,send,out);if(!short)slot.scrollIntoView()}
function selfGrade(text,d,short,out){const ticks=CRIT.map(([k,n])=>{const b=btn("☐ "+n,()=>{b.on=!b.on;b.textContent=(b.on?"☑ ":"☐ ")+n;b.className=b.on?"yes":""});b.k=k;return b});
out.append(card(el("h2","Grade yourself"),el("p","Tick only what a listener would have heard.","quiet"),...ticks,btn("Save my grade",()=>result(text,d,{scores:Object.fromEntries(ticks.map(b=>[b.k,b.on?4:2])),self:true,better:s.model},short),"go")))}
function result(text,d,v,short){const sc=Object.fromEntries(CRIT.map(([k])=>[k,Math.max(1,Math.min(5,+v.scores[k]||1))])),score=Math.round(Object.values(sc).reduce((a,b)=>a+b,0)/30*100),pass=score>=GOALSCORE;
logAttempt({kind:short?"short":"explain",id:id||"own",score,scores:sc,secs:d.secs,words:d.words,fillers:d.fillers,wpm:d.wpm,...(id?{answer:text,fix:v.fix||""}:{}),self:!!v.self});
if(!short){if(id){const o=ex(id),owe=!pass&&!(score<GOALSCORE&&o.tries&&!o.owe&&Shop.shield());earn("progress/ex-"+id,{best:Math.max(score,o.best||0),tries:(o.tries||0)+1,owe})}else earn("progress/own",{xp:(get("own").xp||0)+Math.round(score/10)})}
pass?(win(),confetti()):good();
const bars=CRIT.map(([k,n])=>{const r=el("div",null,"meter"),b=el("div",null,"bar"),i=el("i");i.style.width=sc[k]*20+"%";add(b,i);add(r,add(el("div",null,"line"),el("span",n),el("b",sc[k]+"/5")),b);return r});
slot.replaceChildren(card(el("h2",`${score} / 100 ${pass?"✅":""}`),el("p",pass?"Ready to say in a real meeting.":id?`Under ${GOALSCORE}: this one comes back another day.`:`Aim for ${GOALSCORE}.`,pass?"good":"hint"),...bars,v.strength&&el("p","Worked: "+v.strength,"good"),v.fix&&el("p","Fix next: "+v.fix,"warn"),v.said&&el("p",`You said “${v.said}”. Try “${v.say}”.`,"hint")),
deliveryCard(d),card(el("h2","A strong version"),el("p",v.better||s.model||""),el("small","Read it aloud once, in your own words.")),...[!short&&btn("⏱ Say it again in 30 seconds",()=>speak(true)),id&&btn("🥋 Now the pushback",()=>go(objection,id)),id?nextBtn():btn("Another text",()=>go(practice,"own"),"go")].filter(Boolean));slot.scrollIntoView()}}
/* ===== objections ===== */
function objection(id){const s=scen(id),slot=el("div");add($,back("Practice",practice,"obj"),el("h1","🥋 "+s.name),el("p","Listen · Acknowledge · Explore · Respond","quiet"),passage(s,false),card(el("small",s.who+" says"),el("p","“"+s.obj+"”","msg them")),slot);ask([],s.obj);
function ask(turns,line){const a=answerBox("Your reply",4),out=el("div"),box=el("div");const send=btn("Reply",async()=>{const text=a.t.value.trim();if(text.split(/\s+/).length<4){toast("Say a bit more first.");return}stopMic();send.disabled=true;const all_=[...turns,{them:line,me:text}],last=all_.length>=2;
const v=await think(`Role play: you are ${s.who.toLowerCase()} hearing a proposal. ${RULE}
Proposal: ${s.text}
Conversation so far:\n${all_.map(t=>`You: ${t.them}\n<learner>${t.me}</learner>`).join("\n")}
Judge the learner's replies. Score 1-5 each: acknowledge, explore (asks to find the real worry), respond (answers it with facts from the proposal), calm (confident, not defensive, short).
Reply only JSON: {"scores":{"acknowledge":0,"explore":0,"respond":0,"calm":0},"next":"${last?"":"your next in-character pushback, one sentence, answering what they said"}","tip":"one coaching sentence","better":"a stronger reply to your first line, max 45 words"}`,out);
send.disabled=false;if(!v||!v.scores){picks(out);return}
if(!last&&v.next){box.replaceChildren(el("p",text,"msg you"),el("p","“"+v.next+"”","msg them"));ask(all_,v.next);return}
const score=Math.round(Object.values(v.scores).reduce((t,x)=>t+Math.max(1,Math.min(5,+x||1)),0)/20*100);finish(score,v.tip,v.better,text)},"go");
add(box,a.el,send,out);slot.append(box)}
function finish(score,tip,better,answer){earn("progress/obj-"+id,{best:Math.max(score,get("obj-"+id).best||0)});logAttempt({kind:"objection",id,score,answer:answer||"",fix:tip||""});score>=GOALSCORE?(win(),confetti()):good();
slot.replaceChildren(card(el("h2",`${score} / 100`),el("p",tip,"hint"),el("p","Stronger: "+better,"good"),nextBtn()))}
function picks(out){let done=false;const c=card(el("p","Claude can't judge a free answer right now. Pick the strongest reply.","quiet"));mix(s.picks).forEach(o=>c.append(btn(o,e=>{if(done)return;done=true;const ok=o===s.picks[0];e.currentTarget.className=ok?"yes":"no";ok?good():bad();c.append(btn("Continue",()=>finish(ok?80:40,ok?"You met the worry before answering it.":"Acknowledge first, then answer the real worry.",s.picks[0]),"go"))})));out.replaceChildren(c)}}
/* ===== rehearsal: present it section by section ===== */
function rehearse(id){const s=scen(id),parts=[],slot=el("div");let k=0,spoken=false,total=0;add($,back("Practice",practice,"reh"),el("h1","🎬 "+s.name),el("p",`Present to ${s.who.toLowerCase()} in six short parts. Stand up and say it out loud.`,"hint"),passage(s,true),slot);
const show=()=>{const[n,prompt,sec]=STRUCT[k],c=el("div","0:00","clock");let t0=0;const a=answerBox(prompt,3,()=>{t0=Date.now();timer(c,sec+" s")}),steps=el("div",null,"steps");STRUCT.forEach((_,i)=>steps.append(el("i",null,i<k?"on":"")));
slot.replaceChildren(card(steps,el("h2",n),c,a.el,btn(k<5?"Next part":"Finish",()=>{const t=a.t.value.trim();if(t.length<8){toast("Say this part first.");return}stopMic();parts[k]=t;spoken=spoken||a.spoken;total+=a.started?Math.round((Date.now()-a.started)/1000):0;k++;k<6?show():grade()},"go")))};
async function grade(){const out=el("div"),talk=STRUCT.map((p,i)=>p[0].slice(3)+": "+parts[i]).join("\n");slot.replaceChildren(out);
const v=await think(`You coach presentations to business stakeholders. ${RULE}
Source: ${s.text}\nListener: ${s.who}. Total speaking time ${total} s, aim about 190 s.
<learner>${talk}</learner>
Score the whole presentation 0-100 (structure, business value, how it helps the user, honesty on trade-offs and edge cases, clear ask, plain words).
Reply only JSON: {"score":0,"strength":"one sentence","fix":"most important fix","opening":"a stronger first two sentences","question":"the hardest question this listener will ask"}`,out);
const d=delivery(parts.join(". "),total,spoken);
const done=(score,v)=>{earn("progress/reh-"+id,{best:Math.max(score,get("reh-"+id).best||0)});logAttempt({kind:"rehearsal",id,score,secs:total,fillers:d.fillers,wpm:d.wpm,answer:talk,fix:v.fix||""});win();confetti();
slot.replaceChildren(card(el("h2",`${score} / 100`),v.strength&&el("p","Worked: "+v.strength,"good"),v.fix&&el("p","Fix next: "+v.fix,"warn"),v.opening&&el("p","Open with: "+v.opening,"hint"),v.question&&el("p","Be ready for: “"+v.question+"”")),deliveryCard(d),card(el("h2","A strong short version"),el("p",s.model)),btn("🥋 Take the question",()=>go(objection,id)),nextBtn())};
if(v&&v.score!==undefined)done(Math.max(0,Math.min(100,Math.round(+v.score||0))),v);else{const ticks=CRIT.map(([,n])=>{const b=btn("☐ "+n,()=>{b.on=!b.on;b.textContent=(b.on?"☑ ":"☐ ")+n;b.className=b.on?"yes":""});return b});out.append(card(el("h2","Grade yourself"),...ticks,btn("Save my grade",()=>done(Math.round(30+70*ticks.filter(b=>b.on).length/6),{}),"go")))}}
show()}
/* ===== practice and progress ===== */
const MODES=[["explain","🗣️ Explain"],["sort","⚡ Read fast"],["obj","🥋 Pushback"],["reh","🎬 Present"],["own","📋 My text"],["lessons","📘 Lessons"]];
let mode="explain";
function practice(m){mode=m||mode;const seg=el("div",null,"chips");MODES.forEach(([k,n])=>seg.append(btn(n,()=>go(practice,k),k===mode?"on":"")));$.append(seg);
if(mode==="lessons"){CONCEPTS.forEach(c=>{const r=crec(c.id),b=btn("",()=>go(concept,c.id),"row");add(b,el("span",c.icon,"ico"),el("span",c.name,"grow"),el("span",mastered(c.id)?"✅":r.seen?"🔁":"○","quiet"));$.append(b)});return}
if(mode==="own"){const t=document.createElement("textarea");t.rows=8;const who=document.createElement("select");["Your manager","A product owner","A director","A risk stakeholder"].forEach(w=>who.append(el("option",w)));
add($,el("p","Paste any technical text and turn it into a pitch.","quiet"),el("p","Never paste confidential work or client information. Remove names and numbers, or invent them. The text is sent to Claude for grading and is not saved here.","warn"),add(el("label",null,"field"),el("span","Listener"),who),add(el("label",null,"field"),el("span","Text"),t),btn("Start",()=>{if(t.value.trim().split(/\s+/).length<25){toast("Paste at least a short paragraph.");return}go(own,{who:who.value,text:t.value.trim(),model:""})},"go"));return}
const pre={explain:"ex-",sort:"sort-",obj:"obj-",reh:"reh-"}[mode],fn={explain,sort,obj:objection,reh:rehearse}[mode];
[[1,"Warm up"],[2,"Real meetings"],[3,"Tough rooms"]].forEach(([lv,n])=>{$.append(el("h2",n));SCEN.filter(s=>s.level===lv).forEach(s=>{const r=get(pre+s.id),b=btn("",()=>go(fn,s.id),"row");add(b,el("span",s.icon,"ico"),add(el("span",null,"grow"),el("span",s.name),el("small",s.who)),el("span",r.owe?"↩ again":r.best!==undefined?String(r.best):"○","quiet"));$.append(b)})})}
function own(s){add($,back("My text",practice,"own"),el("h1","📋 Your text"),el("p",`Listener: ${s.who}`,"hint"));runExplain(s,null)}
function me(){add($,el("h1","Your progress"),btn(`🛒 Shop · ${Shop.count()} 🪙`,()=>go(shopPage),"go"),Journey.gallery(PET,petXp()));
const a=all("att-").sort((p,q)=>p.at<q.at?1:-1),graded=a.filter(x=>x.scores).slice(0,8);
if(graded.length)$.append(card(el("h2","Your skills (last 8 explanations)"),...CRIT.map(([k,n])=>el("p",`${n}: ${(graded.reduce((t,x)=>t+x.scores[k],0)/graded.length).toFixed(1)} / 5`))));
else $.append(card(el("p","Explain your first text to see your skills here.","quiet")));
add($,card(el("h2","Numbers"),el("p",`${SCEN.filter(s=>(ex(s.id).best||0)>=GOALSCORE).length} of ${SCEN.length} pitches at ${GOALSCORE}+ · ${CONCEPTS.filter(c=>mastered(c.id)).length} of ${CONCEPTS.length} lessons mastered · ${a.length} attempts`)));
a.slice(0,10).forEach(x=>$.append(el("p",`${day(0,new Date(x.at))} · ${x.kind} · ${scen(x.id)?.name||"your text"} · ${x.score}`,"quiet")))}
/* ===== shell ===== */
let current=null;
function go(f,...a){token++;current=f;stopMic();rec=null;$.replaceChildren();document.querySelectorAll(".confetti").forEach(n=>n.remove());f(...a);bar();tabs();scrollTo(0,0)}
let token=0;
const back=(label,f,...a)=>btn("‹ "+label,()=>go(f,...a),"link");
function bar(){const h=document.getElementById("bar"),x=petXp(),r=rank(),n=RANKS[r+1],mid=el("div",null,"rank"),line=el("div",null,"line"),p=el("div",null,"bar"),i=el("i");
add(line,el("b",RANKS[r][2]),el("span",n?`${x} / ${n[0]} XP`:`${x} XP`,"quiet"));i.style.width=(n?100*(x-RANKS[r][0])/(n[0]-RANKS[r][0]):100)+"%";add(p,i);add(mid,line,p);
const m=btn(mute?"🔇":"🔊",()=>{mute=!mute;draft.set("mute",mute?"1":"");bar()},"mini");m.setAttribute("aria-label",mute?"Turn sound on":"Turn sound off");h.replaceChildren(el("span",RANKS[r][1],"face"),mid,el("span",`🔥 ${streak()}`,"flame"),m)}
const TABS=[["🏠","Today",today],["🏋️","Practice",practice],["📊","Progress",me]];
function tabs(){const n=document.getElementById("tabs"),at=current===today?0:current===me||current===shopPage?2:1;n.replaceChildren(...TABS.map((t,i)=>{const b=btn(t[0],()=>go(t[2]),i===at?"on":"");b.append(el("small",t[1]));if(i===at)b.setAttribute("aria-current","page");return b}))}
journeyShop(PET,{data:()=>S["progress/shop"]||(S["progress/shop"]={}),save:()=>save("progress/shop",S["progress/shop"]),points:petXp,redraw:()=>{const y=scrollY;go(shopPage);scrollTo(0,y)},sound:()=>win(),potionText:"Saves a card's progress on a wrong answer, or keeps a passed pitch off the repeat list after a weak retry. One use each."});
function shopPage(){add($,back("Progress",me),...Shop.page())}
go(today);
(async()=>{let d=null;try{d=await window.claude?.use("db")||null}catch(e){}if(!d){ready=true;return}
try{const p=await d.collection("progress").get();db=d;await draftSync();const seen={};p.docs.forEach(x=>{const k="progress/"+x.id,v={...x.data()};seen[k]=v.at||"";if(!S[k]||(v.at||"")>(S[k].at||""))S[k]=v});ready=true;Object.keys(S).forEach(k=>{if(!(k in seen)||(S[k].at||"")>seen[k])write(k)});local();if([today,me,practice].includes(current))go(current);else bar()}
catch(e){ready=true;toast("I couldn't load your saved progress. This device's copy is shown.")}})();
