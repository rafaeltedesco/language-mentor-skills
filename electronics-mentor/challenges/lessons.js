/* Electronics lessons for a lab page. Uses the page's helpers: el, btn, mix, sound, keep, push, go, store, app,
   bandInfo, bench, roadmap, tabs, labChanged, view, home, goNext (see daily-plan.js). Add each done lesson's cards to the page's spaced recall as
   {key:"L-"+id+"-"+i, m:lesson, q:card}; card = [question, [correct answer, ...others]]. */
/* ===== Lessons: theory with a question on every page; their cards join spaced recall ===== */
const art=(h,label,body)=>{const d=el("div");d.innerHTML=`<svg viewBox="0 0 320 ${h}" width="100%" role="img" aria-label="${label}" text-anchor="middle" style="display:block;fill:var(--text);color:var(--text);font:12px system-ui">${body}</svg>`;return d};
const aw=d=>`<path d="${d}" fill="none" stroke="currentColor" stroke-width="2"/>`,at=(x,y,t)=>`<text x="${x}" y="${y}">${t}</text>`,ar=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" style="fill:#d9b382;stroke:currentColor"/>`,ad=(x,y)=>`<circle cx="${x}" cy="${y}" r="3"/>`;
const ART={
pullup:()=>art(180,"5 volts through a resistor to pin D2, and a button from D2 to ground",aw("M110 25V90M110 90H200M110 90V118M110 145V165M110 118L132 140")+at(110,16,"5 V")+ar(101,40,18,36)+at(65,62,"pull-up")+ad(110,90)+at(230,94,"D2")+at(170,135,"button")+at(110,178,"GND")),
ohm:()=>art(140,"A 5 volt source driving current around a loop through one resistor",aw("M50 35H270V105H50Z")+`<rect x="28" y="52" width="44" height="36" rx="4" style="fill:var(--card);stroke:currentColor"/>`+at(50,75,"5 V")+ar(125,26,70,18)+at(160,18,"R = 1 kΩ")+at(160,70,"current I →")+at(160,128,"GND (0 V)")),
series:()=>art(150,"Two resistors in series: one path, the same current through both",aw("M30 45H290V115H30")+at(30,32,"5 V")+at(30,135,"GND")+ar(75,36,60,18)+ar(185,36,60,18)+at(105,24,"R1 220 Ω")+at(215,24,"R2 330 Ω")+ad(160,45)+at(160,72,"point A")+at(160,100,"one path: the same I everywhere")),
parallel:()=>art(170,"Two resistors in parallel between the same two points, the current splits",aw("M40 30H240M40 140H240M140 30V140M240 30V140")+at(40,18,"5 V")+at(40,160,"GND")+ar(131,60,18,50)+ar(231,60,18,50)+ad(140,30)+ad(140,140)+at(105,90,"1 kΩ")+at(275,90,"1 kΩ")+at(140,160,"I1")+at(240,160,"I2")+at(85,48,"I = I1 + I2")),
divider:()=>art(185,"Voltage divider: R1 from 5 volts to the output point, R2 from the output point to ground",aw("M100 25V165M100 95H210")+at(100,16,"5 V")+ar(91,40,18,40)+ar(91,110,18,40)+at(60,65,"R1 (top)")+at(52,135,"R2 (bottom)")+ad(100,95)+at(250,99,"Vout")+at(100,181,"GND"))};
const LESSONS=[
{id:"ohm",icon:"⚡",title:"Voltage, current, resistance",pages:[
{h:"Three words",art:"ohm",res:1000,p:["Voltage (V) is the push between two points. Current (A) is how much charge flows. Resistance (Ω) holds the flow back.","Voltage is always measured between two points. 'This pin is 5 V' means 5 V compared with GND."],ask:["Which one do you always measure between two points?",["Voltage","Current","Resistance of a wire loop"],"Voltage is a difference between two points. Current is measured at one place, in the path."]},
{h:"Ohm's law",p:["I = V ÷ R. Also V = I × R and R = V ÷ I.","Example: 5 V across 1 kΩ gives 5 ÷ 1000 = 0.005 A = 5 mA."],ask:["5 V across 10 kΩ. How much current?",["0.5 mA","5 mA","50 mA"],"5 ÷ 10000 = 0.0005 A. Ten times the resistance, a tenth of the current."]},
{h:"With an LED",res:220,p:["An LED is not a resistor: it keeps about 2 V for itself. The resistor gets what is left.","(5 V − 2 V) ÷ 220 Ω ≈ 14 mA. A pin is comfortable up to about 20 mA."],ask:["Same LED, but with 330 Ω. About how much current?",["9 mA","15 mA","23 mA"],"3 V ÷ 330 Ω ≈ 9 mA. A bigger resistor gives a slightly dimmer LED."]}],
try:"In the Free lab, build pin D13 → 220 Ω → LED → GND. Predict whether 1 kΩ makes it brighter or dimmer, then swap it and run.",
cards:[["Ohm's law for current is…",["V ÷ R","V × R","R ÷ V"]],["5 V across 1 kΩ gives…",["5 mA","50 mA","0.5 mA"]],["In an LED circuit, the resistor's voltage is…",["supply minus LED voltage","the full supply voltage","the LED voltage"]]]},
{id:"series",icon:"🔗",title:"Series connections",pages:[
{h:"One path",art:"series",p:["Parts are in series when they sit one after another with no branch between them.","There is only one path, so the same current goes through every part. Current is not used up along the way."],ask:["The current before R1 is 9 mA. What is it after R2?",["9 mA","Less than 9 mA","0 mA"],"Whatever goes in one end comes out the other. Energy drops, current does not."]},
{h:"Resistances add",res:330,p:["Total R = R1 + R2. Here 220 + 330 = 550 Ω.","Current: 5 V ÷ 550 Ω ≈ 9 mA."],ask:["Two 1 kΩ resistors in series across 5 V. Current?",["2.5 mA","10 mA","5 mA"],"Total is 2 kΩ, so 5 ÷ 2000 = 2.5 mA."]},
{h:"Voltage is shared",art:"series",p:["Each resistor takes I × R. R1: 9.09 mA × 220 Ω = 2 V. R2: 9.09 mA × 330 Ω = 3 V.","2 V + 3 V = 5 V. The drops always add up to the supply."],ask:["Which resistor takes more of the voltage?",["The bigger one","The smaller one","The first in the path"],"Same current through both, so the bigger resistance takes the bigger share. Order does not matter."]},
{h:"One break stops all",p:["Because there is one path, opening it anywhere stops the current everywhere. A button in series works exactly like this.","Your LED and its resistor are in series. That is why the resistor protects the LED on either side of it."],ask:["Two red LEDs (2 V each) and 220 Ω in series on 5 V. Current?",["About 4.5 mA","About 14 mA","About 23 mA"],"The LEDs keep 4 V, leaving 1 V for the resistor: 1 ÷ 220 ≈ 4.5 mA. Dim, but lit."]}],
try:"In the Free lab, put two resistors and one LED in series. Predict the voltage at each joint, then check with 📏 Measure.",
cards:[["In a series circuit, what is the same in every part?",["current","voltage","resistance"]],["220 Ω and 330 Ω in series make…",["550 Ω","132 Ω","110 Ω"]],["In series, the voltage drops…",["add up to the supply","each equal the supply","are always equal"]]]},
{id:"parallel",icon:"🔀",title:"Parallel connections",pages:[
{h:"Same two points",art:"parallel",res:1000,p:["Parts are in parallel when both ends of each one join the same two points.","So each part gets the same voltage."],ask:["Both 1 kΩ resistors sit between 5 V and GND. Voltage across each?",["5 V","2.5 V","10 V"],"Each one touches both 5 V and GND directly."]},
{h:"Current splits, then adds",art:"parallel",p:["Each branch follows Ohm's law by itself: 5 V ÷ 1 kΩ = 5 mA.","The source supplies the sum: 10 mA. One branch can break and the other keeps working."],ask:["You add a third 1 kΩ branch. What happens to the first branch's current?",["Stays at 5 mA","Drops to 3.3 mA","Rises to 15 mA"],"Its voltage and resistance did not change. Only the total rises, to 15 mA."]},
{h:"Total resistance goes down",p:["1 ÷ R = 1 ÷ R1 + 1 ÷ R2. For two equal ones it is half: two 1 kΩ make 500 Ω.","More paths, less resistance. The total is always smaller than the smallest branch."],ask:["Two 220 Ω resistors in parallel make…",["110 Ω","440 Ω","220 Ω"],"Equal resistors in parallel: divide one by how many there are."]},
{h:"Your traffic light",res:220,p:["Each LED branch (220 Ω + LED) draws about 14 mA. Each has its own pin, and they share only GND.","Parts are fully parallel only when BOTH ends are shared."],ask:["Move all three branches onto ONE pin. What does that pin supply?",["About 41 mA: too much","About 14 mA: fine","About 5 mA: dim"],"The currents add: 3 × 13.6 ≈ 41 mA, past the pin's 40 mA absolute limit. Try it only in the simulator."]}],
try:"Simulator only for more than one LED per pin. Put two resistors in parallel before one LED, predict the total resistance, then run.",
cards:[["In a parallel circuit, what is the same across every branch?",["voltage","current","power"]],["Two 1 kΩ resistors in parallel make…",["500 Ω","2 kΩ","1 kΩ"]],["Adding another parallel branch makes the total current…",["go up","go down","stay the same"]]]},
{id:"divider",icon:"➗",title:"Voltage divider",pages:[
{h:"Series, tapped in the middle",art:"divider",res:10000,p:["Two resistors in series share the supply. Read the point between them and you get a smaller voltage.","Vout = 5 V × R2 ÷ (R1 + R2), where R2 is the one next to GND."],ask:["R1 = 10 kΩ, R2 = 10 kΩ. Vout?",["2.5 V","5 V","1 V"],"Equal resistors split the supply in half."]},
{h:"Unequal shares",art:"divider",p:["The bigger resistor keeps the bigger share.","R1 = 220 Ω and R2 = 330 Ω gives 5 × 330 ÷ 550 = 3 V."],ask:["Make R2 (bottom) much bigger. Vout…",["rises toward 5 V","falls toward 0 V","does not change"],"R2 takes almost all the voltage, and Vout is the voltage across R2."]},
{h:"Why you care",p:["A light sensor is a resistor that changes, so a divider turns light into a voltage the board can read.","The same trick protects a 3.3 V board from a 5 V signal."],ask:["A 5 V signal goes through 1 kΩ (top) and 2 kΩ (bottom). Vout?",["About 3.3 V","About 1.7 V","About 2.5 V"],"5 × 2000 ÷ 3000 ≈ 3.3 V. Check it with a meter before connecting a 3.3 V board."]}],
try:"In the Free lab, wire 5V → 220 Ω → column → 330 Ω → GND. Predict the middle voltage, then 📏 Measure it.",
cards:[["Vout of a divider is the voltage across…",["the bottom resistor","the top resistor","both resistors"]],["Two equal resistors on 5 V give…",["2.5 V","5 V","0 V"]]]},
{id:"pullup",icon:"🔘",title:"Buttons and pull-ups",before:"m4",pages:[
{h:"A button is a switch",art:"pullup",p:["A push button connects two points only while you press it.","Released: the two sides are separate, so no current flows. Pressed: the two sides are joined.","Your button has 4 legs in two pairs. Each pair is already joined inside. Put the button across the middle gap of the breadboard, so only pressing it connects the two sides."],ask:["The button is released. Does current cross it?",["No, the path is open","Yes, a small amount","Only if the pin is an input"],"A released button is a gap: no path, no current."]},
{h:"The problem: a floating pin",p:["An input pin reads a voltage. Near 5 V it reads HIGH. Near 0 V it reads LOW.","Imagine only a button between pin D2 and GND. When you press it, D2 is at 0 V, so it reads LOW.","When you release it, D2 is connected to nothing. Nothing sets its voltage, and noise from your hand or nearby wires can move it. We call this a floating pin."],ask:["The button is released. What does digitalRead(2) give?",["It can be HIGH or LOW","Always LOW","Always HIGH"],"Nothing sets the voltage, so you cannot trust the reading."]},
{h:"The fix: a pull-up resistor",art:"pullup",p:["Connect a resistor from D2 to 5 V. It gives the pin a value to rest at.","Released: the resistor holds D2 at 5 V, so it reads HIGH.","Pressed: the button connects D2 directly to GND. The direct path wins over the resistor, so it reads LOW.","The board already has this resistor inside. Turn it on with pinMode(2, INPUT_PULLUP), and you only need to wire the button."],ask:["With INPUT_PULLUP, a pressed button reads…",["LOW","HIGH","floating"],"Pressing connects the pin straight to GND. Pressed means LOW."]},
{h:"Why the resistor is large",res:10000,p:["While you press, current flows from 5 V, through the resistor, to GND.","A large resistor keeps that current small: 5 V ÷ 10 kΩ = 0.5 mA."],ask:["With no resistor, only a wire from 5 V to the pin and the button to GND, pressing would…",["short 5 V to GND","just read LOW","light nothing and be safe"],"The button would join 5 V and GND directly. Never try that on the real board."]}],
try:"In the Free lab, wire D2 → button → GND. Predict what you will read with and without INPUT_PULLUP, then check with 📏 Measure.",
cards:[["A pin connected to nothing is…",["floating","LOW","HIGH"]],["A pull-up resistor connects the pin to…",["5 V","GND","another pin"]],["With a pull-up, released reads…",["HIGH","LOW","random"]]]}];
const lrec=id=>(store.lessons||(store.lessons={}))[id]||(store.lessons[id]={done:false,page:0});
const lessonsDone=()=>LESSONS.filter(l=>lrec(l.id).done).length;
function lesson(l){const r=lrec(l.id);let i=r.done?0:Math.min(r.page||0,l.pages.length);
const show=()=>{window.scrollTo(0,0);const c=el("div",null,"card"),n=l.pages.length+1,pg=l.pages[i];c.append(el("p",`${l.title} · ${i+1} of ${n}`,"small"));
if(pg){c.append(el("h2",pg.h));if(pg.art)c.append(ART[pg.art]());pg.p.forEach(t=>c.append(el("p",t)));if(pg.res)c.append(bandInfo(pg.res));
const[q,opts,why]=pg.ask,box=el("div",null,"think"),nx=btn("Next",()=>{i++;r.page=i;keep();show()},"go");nx.hidden=true;box.append(el("b","🤔 "+q),...qpic(q));let done=false;
mix(opts).forEach(o=>box.append(btn(o,e=>{if(done)return;done=true;const ok=o===opts[0];e.target.classList.add(ok?"yes":"no");box.querySelectorAll("button").forEach(b=>{if(b.textContent===opts[0])b.classList.add("yes")});sound(ok?880:200);box.append(el("p",why,"hint"));nx.hidden=false})));c.append(box,nx)}
else{c.append(el("h2","🧪 Try it yourself"),el("p",l.try),btn("✓ Finish and continue →",()=>{r.done=true;r.page=0;r.at=new Date().toISOString();push("progress/lesson-"+l.id,{lesson:l.id,done:true,page:0,at:r.at});labChanged();goNext()},"go"),btn("Open the Free lab",()=>{view="activity";go(()=>bench(null));tabs()}))}
if(i)c.append(btn("Back",()=>{i--;show()},"quiet"));app.replaceChildren(view==="activity"?btn("← Today",()=>go(home)):btn("← Roadmap",()=>go(roadmap)),c)};show()}

/* ===== A drawing for every question. It shows the setup, never the answer ===== */
const qTxt=(x,y,t,s="")=>`<text x="${x}" y="${y}" ${s}>${t}</text>`;
/* series path: items are ["r",label], ["led",label], ["rev",label] */
const qChain=(from,items,to,ask="")=>{const step=220/items.length;let s=aw("M50 50H270")+ad(50,50)+ad(270,50)+qTxt(26,54,from)+qTxt(296,54,to);
items.forEach(([k,l],i)=>{const x=50+step*i+step/2;if(k==="r")s+=ar(x-22,41,44,18);else{const d=k==="rev"?-1:1;s+=`<rect x="${x-12}" y="38" width="24" height="24" style="fill:var(--card)"/><path d="M${x-9*d} 40L${x+9*d} 50L${x-9*d} 60Z" fill="#ff3b3b"/>`+aw(`M${x+9*d} 40V60`)}s+=qTxt(x,31,l||"")});
return art(90,"Circuit drawing: "+from+", "+items.map(i=>(i[0]==="r"?"resistor ":i[0]==="rev"?"reversed LED ":"LED ")+(i[1]||"")).join(", ")+", "+to,s+qTxt(160,82,ask,'style="font-weight:700"'))};
/* branches between the same two rails */
const qPar=(from,labels,ask="")=>{const n=labels.length,xs=labels.map((_,i)=>90+i*(n>2?80:110));let s=aw(`M40 30H${xs[n-1]}M40 110H${xs[n-1]}`)+qTxt(80,20,from)+qTxt(40,128,"GND");
xs.forEach((x,i)=>{s+=aw(`M${x} 30V110`)+ar(x-9,50,18,40)+labels[i].split(" + ").map((t,j)=>qTxt(x+36,74+j*15,(j?"+ ":"")+t)).join("")});return art(150,`${n} parallel branches between ${from} and GND`,s+qTxt(160,146,ask,'style="font-weight:700"'))};
const qDiv=(top,bot,ask="Vout = ?",out="Vout")=>art(170,`Divider: 5 V, ${top} on top, ${bot} at the bottom, ${out} between them`,aw("M120 22V148M120 82H220")+qTxt(120,14,"5 V")+ar(111,32,18,36)+qTxt(70,54,top)+ar(111,96,18,36)+qTxt(70,118,bot)+ad(120,82)+qTxt(250,86,out)+qTxt(120,163,"GND")+qTxt(240,135,ask,'style="font-weight:700"'));
const qCode=lines=>{const d=el("pre",lines.join("\n"),"serial");d.style.whiteSpace="pre-wrap";return d};
/* a piece of the breadboard, holes only: the hidden metal strips are what is being asked */
const qBoard=()=>{let s=`<rect x="70" y="8" width="180" height="150" rx="10" style="fill:var(--board);stroke:currentColor"/>`;[..."abcde"].forEach((r,j)=>{const y=38+j*26;s+=qTxt(84,y+4,r);[5,6,7,8,9].forEach((c,i)=>{const x=110+i*30,on=c===7&&(r==="a"||r==="e");s+=`<circle cx="${x}" cy="${y}" r="${on?8:5}" style="fill:${on?"#ff9500":"var(--hole)"}"/>`})});[5,6,7,8,9].forEach((c,i)=>s+=qTxt(110+i*30,22,c));return art(166,"Breadboard rows a to e, columns 5 to 9, with holes a7 and e7 highlighted",s+qTxt(286,42,"a7")+qTxt(286,146,"e7"))};
const qPin=(top,mid,bottom,label)=>art(170,label,qTxt(120,14,top)+aw("M120 22V148M120 85H220")+ar(111,32,18,36)+qTxt(60,54,mid)+`<circle cx="120" cy="105" r="3"/><circle cx="120" cy="132" r="3"/><rect x="110" y="108" width="20" height="21" style="fill:var(--card)"/>`+aw("M120 105L138 126")+qTxt(70,122,"button")+ad(120,85)+qTxt(255,89,"pin D2 = ?")+qTxt(120,163,bottom));
const box2=(x,y,w,t)=>`<rect x="${x}" y="${y}" width="${w}" height="34" rx="6" style="fill:var(--card);stroke:currentColor"/>`+qTxt(x+w/2,y+21,t);
/* [part of the question, drawing] */
const QPICS=[
["LED drops 2 V, resistor is 220",()=>qChain("5 V",[["r","220 Ω"],["led","2 V"]],"GND","current = ?")],
["a7 and e7",qBoard],
["delay(1000) makes",()=>qCode(["digitalWrite(13, HIGH);","delay(1000);","digitalWrite(13, LOW);"])],
["How often does setup",()=>qCode(["void setup() { /* ... */ }","void loop()  { /* ... */ }"])],
["each LED its own resistor",()=>qPar("pins D8, D9, D10",["220 Ω + LED","220 Ω + LED","220 Ω + LED"])],
["With INPUT_PULLUP and the button",()=>qPin("5 V (inside the chip)","pull-up","GND","Button from pin D2 to ground with the internal pull-up")],
["A pull-down resistor connects",()=>art(110,"An input pin with a pull-down resistor whose far end is unknown",qTxt(40,54,"input pin")+aw("M75 50H250")+ar(130,41,50,18)+qTxt(275,56,"?",'style="font-size:22px;font-weight:700"')+qTxt(155,30,"pull-down"))],
["An LED wired backwards",()=>qChain("5 V",[["r","220 Ω"],["rev","LED"]],"GND")],
["PWM dims",()=>qCode(["analogWrite(9, 64);   // dim","analogWrite(9, 255);  // full"])],
["In a divider, 5V",()=>qDiv("light sensor","10 kΩ","more light: A0 ?","A0")],
["divide the echo time",()=>qCode(["long time = pulseIn(6, HIGH);","float cm = time * 0.034 / 2;"])],
["motor driver from a separate battery",()=>art(120,"A board on one supply and a motor driver on a separate battery, with only the signal wire drawn",box2(20,20,100,"Arduino")+box2(200,20,100,"motor driver")+box2(200,80,100,"battery")+aw("M120 37H200M250 54V80")+qTxt(160,28,"signal")+qTxt(90,100,"what else to join?"))],
["LED wired from 5V to GND with no resistor",()=>qChain("5 V",[["led","LED"]],"GND")],
["If loop() turns the LED on",()=>qCode(["void loop() {","  digitalWrite(13, HIGH);","  delay(500);","  digitalWrite(13, LOW);","}"])],
["Three LEDs share one resistor",()=>art(150,"Three LEDs on pins D8, D9 and D10 joined to one resistor to ground",[["D8",30],["D9",65],["D10",100]].map(([p,y])=>qTxt(30,y+4,p)+aw(`M55 ${y}H190`)+`<path d="M100 ${y-9}L118 ${y}L100 ${y+9}Z" fill="#ff3b3b"/>`+aw(`M118 ${y-9}V${y+9}`)).join("")+aw("M190 30V100M190 65H290")+ar(215,56,44,18)+qTxt(237,48,"220 Ω")+qTxt(300,85,"GND"))],
["nothing but an open button",()=>art(110,"An input pin connected only to an open button",qTxt(50,54,"pin D2")+aw("M80 50H150M190 50H230")+ad(150,50)+ad(190,50)+aw("M150 50L185 30")+qTxt(170,80,"button open")+qTxt(270,54,"?"))],
["best first step on a circuit",()=>qChain("D13",[["r","220 Ω"],["led","LED"]],"GND","the LED stays dark")],
["analogRead gives 0-1023",()=>qCode(["int knob = analogRead(A0);  // 0-1023","analogWrite(9, knob);  // 0-255"])],
["An LDR alone between",()=>art(100,"A light sensor between 5 volts and pin A0 with nothing else",qTxt(30,54,"5 V")+aw("M50 50H270")+ar(130,41,60,18)+qTxt(160,30,"LDR")+qTxt(292,54,"A0"))],
["echo time of 1160",()=>art(100,"A distance sensor, an object, and an echo time of 1160 microseconds",box2(14,30,70,"sensor")+box2(236,30,70,"object")+aw("M90 40H230M230 56H90")+qTxt(160,28,"echo time 1160 µs")+qTxt(160,86,"distance = ?"))],
["signal wire is connected but its GND",()=>art(130,"A servo with signal and 5 volts connected and its ground wire loose",box2(20,45,80,"Arduino")+box2(220,45,80,"servo")+aw("M100 52H220M100 66H220M220 74H175")+qTxt(160,44,"signal")+qTxt(130,80,"5 V")+qTxt(190,96,"GND loose"))],
["measure between two points",()=>qChain("point A",[["r","1 kΩ"]],"point B")],
["5 V across 10 kΩ",()=>qChain("5 V",[["r","10 kΩ"]],"GND","current = ?")],
["but with 330",()=>qChain("5 V",[["r","330 Ω"],["led","2 V"]],"GND","current = ?")],
["current before R1 is 9",()=>qChain("5 V",[["r","R1"],["r","R2"]],"GND","9 mA goes in. After R2 = ?")],
["1 kΩ resistors in series across",()=>qChain("5 V",[["r","1 kΩ"],["r","1 kΩ"]],"GND","current = ?")],
["takes more of the voltage",()=>qChain("5 V",[["r","220 Ω"],["r","330 Ω"]],"GND")],
["Two red LEDs",()=>qChain("5 V",[["r","220 Ω"],["led","2 V"],["led","2 V"]],"GND","current = ?")],
["sit between 5 V and GND",()=>qPar("5 V",["1 kΩ","1 kΩ"],"voltage across each = ?")],
["add a third 1 kΩ branch",()=>qPar("5 V",["1 kΩ","1 kΩ","1 kΩ new"],"first branch current = ?")],
["220 Ω resistors in parallel",()=>qPar("5 V",["220 Ω","220 Ω"],"total R = ?")],
["onto ONE pin",()=>qPar("one pin",["220 Ω + LED","220 Ω + LED","220 Ω + LED"],"current from the pin = ?")],
["R1 = 10 kΩ, R2 = 10 kΩ",()=>qDiv("R1 10 kΩ","R2 10 kΩ")],
["Make R2 (bottom) much bigger",()=>qDiv("R1","R2 bigger","Vout ?")],
["1 kΩ (top) and 2 kΩ",()=>qDiv("1 kΩ","2 kΩ")],
["Ohm's law for current",()=>qChain("V",[["r","R"]],"GND","I = ?")],
["5 V across 1 kΩ gives",()=>qChain("5 V",[["r","1 kΩ"]],"GND","current = ?")],
["the resistor's voltage is",()=>qChain("supply",[["r","? V"],["led","LED V"]],"GND")],
["what is the same in every part",()=>qChain("5 V",[["r","R1"],["r","R2"],["r","R3"]],"GND")],
["220 Ω and 330 Ω in series make",()=>qChain("A",[["r","220 Ω"],["r","330 Ω"]],"B","total R = ?")],
["In series, the voltage drops",()=>qChain("5 V",[["r","V1 = ?"],["r","V2 = ?"]],"GND")],
["same across every branch",()=>qPar("5 V",["R1","R2"])],
["1 kΩ resistors in parallel make",()=>qPar("5 V",["1 kΩ","1 kΩ"],"total R = ?")],
["another parallel branch makes",()=>qPar("5 V",["R1","R2","new"],"total current ?")],
["Vout of a divider",()=>qDiv("top","bottom","Vout = ?")],
["Two equal resistors on 5 V",()=>qDiv("R","R")]];
const qpic=q=>{const hit=QPICS.find(p=>q.includes(p[0])),v=hit&&hit[1]();return v?[v]:[]};
