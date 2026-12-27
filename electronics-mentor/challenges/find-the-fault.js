/* ===== Find the fault: measure, then name the cause ===== */
const FAULTS=[
{id:"led",icon:"💡",title:"The LED stays dark",story:"Pin D13 is set HIGH by the sketch you were given. The LED should light.",V:5,src:"D13",
parts:[["w","Jumper wire"],["r","220 Ω resistor",220],["led","LED",0],["w","Ground wire"]],
causes:{w0:"The jumper from D13 is not making contact",r1:"The resistor is not making contact",rv:"A 100 kΩ resistor was used instead of 220 Ω",rev:"The LED is in backwards",burn:"The LED is burnt out",w3:"The ground wire is not connected",pin:"The pin is not driving: OUTPUT was never set"}},
{id:"hot",icon:"🔥",title:"The LED is far too bright",story:"It glows very hard and the LED gets warm. It should glow gently.",V:5,src:"D13",
parts:[["w","Jumper wire"],["r","Resistor (should be 220 Ω)",220],["led","LED",0],["w","Ground wire"]],
causes:{short:"Both resistor legs are in the same row, so it is bypassed",r10:"A 10 Ω resistor was used",r47:"A 47 Ω resistor was used"}},
{id:"ldr",icon:"🌗",title:"The light reading never changes",story:"A0 reads the same value in light and in the dark. In normal room light it should read about half.",V:5,src:"5V",
parts:[["w","5 V wire"],["r","Light sensor (about 10 kΩ)",10000],["r","10 kΩ resistor",10000],["w","Ground wire"]],
causes:{w0:"The 5 V wire is not connected",r1:"The light sensor has a broken leg",r2:"The 10 kΩ resistor is not making contact",s2:"The 10 kΩ resistor is bypassed by its own row",w3:"The ground wire is not connected",low:"A 100 Ω resistor was used instead of 10 kΩ"}},
{id:"btn",icon:"🔘",title:"The button does nothing",story:"D2 should read HIGH only while the button is held. The reading never changes. Hold it and measure.",V:5,src:"5V",button:true,
parts:[["w","5 V wire"],["btn","Push button"],["r","10 kΩ pull-down",10000],["w","Ground wire"]],
causes:{w0:"The 5 V wire is not connected",open:"The button legs are in rows that never connect",stuck:"The button is wired across two legs that are always joined",r2:"The pull-down resistor is not making contact",w3:"The ground wire is not connected"}},
{id:"buzz",icon:"🔔",title:"The buzzer is silent",story:"D8 is HIGH while the alarm should sound.",V:5,src:"D8",
parts:[["w","Jumper wire"],["r","Active buzzer (about 150 Ω)",150],["w","Ground wire"]],
causes:{w0:"The jumper from D8 is not making contact",r1:"The buzzer is broken inside",w2:"The ground wire is not connected",pin:"The pin is not driving: OUTPUT was never set",short:"The buzzer legs are in the same row"}}];
/* the circuit with one fault applied: a series chain from the source to ground */
function broken(C,f,pressed){let V=C.V;const P=C.parts.map(([k,n,o])=>({k,n,ohm:o||0,open:false,short:false,rev:false}));
const at=+f.slice(1);
if(/^w\d$/.test(f)||/^r\d$/.test(f))P[at].open=true;
if(f==="s2")P[2].short=true;if(f==="low")P[2].ohm=100;if(f==="rv")P[1].ohm=1e5;if(f==="r10")P[1].ohm=10;if(f==="r47")P[1].ohm=47;
if(f==="short")P[1].short=true;if(f==="rev")P[2].rev=true;if(f==="burn")P[2].open=true;if(f==="pin")V=0;
P.forEach(p=>{if(p.k==="btn"){p.open=f==="open"||(f!=="stuck"&&!pressed);if(f==="stuck")p.open=false}});
return{V,P}}
function volts(C,f,pressed){const {V,P}=broken(C,f,pressed),stop=P.findIndex(p=>p.open||p.rev);
if(stop>=0)return P.map((p,i)=>i<=stop?V:0).concat(0);
const vf=P.some(p=>p.k==="led")?2:0,R=P.reduce((a,p)=>a+(p.short||p.k!=="r"?0:p.ohm),0),I=Math.max(0,(V-vf)/(R||8));
let v=V;const out=[V];P.forEach(p=>{if(!p.short){if(p.k==="r")v-=I*p.ohm;if(p.k==="led")v-=Math.min(vf,v)}out.push(Math.max(0,v))});out[out.length-1]=0;return out}
function testPart(C,f,i){const p=broken(C,f,false).P[i];
if(C.parts[i][0]==="btn")return f==="open"?"released OL · held OL":f==="stuck"?"released 0 Ω · held 0 Ω":"released OL · held 0 Ω";
if(p.k==="led")return p.rev?"OL this way · 1.9 V with probes swapped":p.open?"OL both ways":"1.9 V · OL with probes swapped";
if(p.open)return"OL (no connection)";if(p.short||p.k==="w")return"0 Ω";return p.ohm>=1000?`${p.ohm/1000} kΩ`:`${p.ohm} Ω`}
const faultRec=id=>(store.faults||(store.faults={}))[id]||{stars:0,tries:0,open:false,last:""};
const faultXp=()=>Object.values(store.faults||{}).reduce((a,r)=>a+(r.stars||0)*20,0);
function faultList(){view="practice";const c=el("div",null,"card");c.append(el("p","Something is broken. Measure with the multimeter, then name the cause. Fewer measurements, more stars. Each visit can hide a different fault."));app.replaceChildren(btn("← Practice",()=>go(practice)),el("h1","🕵️ Find the fault"),c);
[...FAULTS].sort((a,b)=>faultRec(b.id).open-faultRec(a.id).open).forEach(C=>{const r=faultRec(C.id);app.append(btn(`${C.icon} ${C.title}  ${r.open?"↩ unsolved":"★".repeat(r.stars)+"☆".repeat(3-r.stars)}`,()=>go(()=>faultCase(C))))});tabs()}
function faultCase(C){view="activity";const r=faultRec(C.id),ids=Object.keys(C.causes),f=mix(ids.filter(x=>x!==r.last))[0];let probes=0,pressed=false,done=false;
const log=el("div",null,"card"),count=el("p","Measurements: 0 · 3 stars for 2 or fewer","small"),answers=el("div",null,"card");log.append(el("h3","🔎 Readings"));
const note_=t=>{if(done)return;probes++;count.textContent=`Measurements: ${probes} · ${probes<=2?"3":probes===3?"2":"1"} star${probes>3?"":"s"} available`;log.append(el("p",t,"hint"));sound(660,60)};
const board=el("div",null,"card");board.append(el("p",C.story),el("p","Tap a point to read volts to ground. Tap a part to test it with the power off.","small"));
if(C.button){const hold=btn("👇 Button: released",()=>{pressed=!pressed;hold.textContent=pressed?"👇 Button: held down":"👇 Button: released"});board.append(hold)}
const names="ABCDE";C.parts.forEach(([k,n],i)=>{board.append(btn(`⚡ Point ${names[i]}${i===0?" · at "+C.src:""}`,()=>{const v=volts(C,f,pressed)[i];note_(`Point ${names[i]}${C.button?(pressed?" (held)":" (released)"):""}: ${v.toFixed(2)} V`)},"go"),btn(`🔧 ${n}`,()=>note_(`${n}: ${testPart(C,f,i)}`)))});
board.append(el("p","⏚ GND · 0 V","small"),count);
answers.append(el("h3","What is wrong?"));
mix(ids).forEach(id=>answers.append(btn(C.causes[id],e=>{if(done)return;if(!probes){note("Measure something first.");return}done=true;const ok=id===f,stars=ok?(probes<=2?3:probes===3?2:1):0;
store.faults[C.id]={stars:Math.max(r.stars,stars),tries:r.tries+1,open:!ok,last:f};push("meta/faults",{...store.faults});grown();
e.target.classList.add(ok?"yes":"no");sound(ok?880:200,200);answers.querySelectorAll("button").forEach(b=>{if(b.textContent===C.causes[f])b.classList.add("yes")});
const res=el("div",null,"card"+(ok?" win":""));res.append(el("h2",ok?"★".repeat(stars)+" Found it":"Not that one"),el("p",ok?`Solved with ${probes} measurement${probes>1?"s":""}.`:`It was: ${C.causes[f]}. This case stays open and will hide a different fault next time.`),btn(ok?"Next case":"Try it again",()=>go(()=>faultCase(ok?FAULTS[(FAULTS.indexOf(C)+1)%FAULTS.length]:C)),"go"),btn("All cases",()=>go(faultList)));answers.append(res);res.scrollIntoView({behavior:"smooth",block:"nearest"})})));
store.faults=store.faults||{};app.replaceChildren(btn("← Cases",()=>go(faultList)),el("h2",`${C.icon} ${C.title}`),board,log,answers);tabs()}
