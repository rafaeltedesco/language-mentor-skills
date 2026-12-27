/* ===== journey: the shared companion every journal uses. It grows with saved evidence and never shrinks ===== */
const Journey=(()=>{
const NS="http://www.w3.org/2000/svg";
/* stage 0..5, extras 0..5 small rewards earned inside the current stage. All shapes are original */
function draw(stage,extras,hue){const c=`hsl(${hue} 62% 52%)`,d=`hsl(${hue} 55% 34%)`,l=`hsl(${hue} 80% 86%)`,ink="#17202b",gold="#f2b01e";let s=`<ellipse cx="60" cy="112" rx="${24+stage*5}" ry="5" fill="#0002"/>`;
const eyes=(x,y,g,r)=>`<circle cx="${x-g}" cy="${y}" r="${r}" fill="#fff"/><circle cx="${x+g}" cy="${y}" r="${r}" fill="#fff"/><circle cx="${x-g}" cy="${y+1}" r="${r*.55}" fill="${ink}"/><circle cx="${x+g}" cy="${y+1}" r="${r*.55}" fill="${ink}"/>`;
if(stage===0){s+=`<rect x="38" y="66" width="44" height="42" rx="12" fill="${c}"/>`+[46,60,74].map(x=>`<rect x="${x-2}" y="58" width="4" height="9" fill="${d}"/><rect x="${x-2}" y="107" width="4" height="6" fill="${d}"/>`).join("")+`<path d="M46 85q5-6 10 0M64 85q5-6 10 0" stroke="${ink}" stroke-width="2.5" fill="none" stroke-linecap="round"/><text x="84" y="58" font-size="13" fill="${d}">z z</text>`}
else{const k=[0,.72,.84,.94,1.02,1.08][stage];let b="";
if(stage>=4)b+=`<path d="M36 62L6 40q2 26 28 40zM84 62l30-22q-2 26-28 40z" fill="${l}" stroke="${d}" stroke-width="2"/>`;
if(stage>=3)b+=`<rect x="30" y="66" width="60" height="30" rx="6" fill="${d}"/>`+[72,80,88].map(y=>`<circle cx="35" cy="${y}" r="2" fill="#7dffb0"/><circle cx="85" cy="${y}" r="2" fill="#7dffb0"/>`).join("");
b+=`<rect x="44" y="96" width="11" height="14" rx="4" fill="${d}"/><rect x="65" y="96" width="11" height="14" rx="4" fill="${d}"/><rect x="40" y="64" width="40" height="36" rx="11" fill="${c}"/>`;
if(stage>=2)b+=`<path d="M40 72q-14 4-13 20M80 72q14 4 13 20" stroke="${d}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
b+=`<rect x="32" y="24" width="56" height="44" rx="${stage>=3?14:20}" fill="${c}"/><rect x="38" y="32" width="44" height="28" rx="12" fill="${l}"/>`+eyes(60,45,10,stage<3?7:6)+`<path d="M53 55q7 5 14 0" stroke="${ink}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
if(stage>=2)b+=`<path d="M60 24V12" stroke="${d}" stroke-width="3"/><circle cx="60" cy="10" r="5" fill="${gold}"/>`;
if(stage>=3)b+=`<circle cx="60" cy="82" r="8" fill="${l}"/><path d="M61 76l-5 7h5l-2 6 6-8h-5z" fill="${gold}"/>`;
if(stage>=5)b+=`<path d="M40 24l2-16 9 9 9-14 9 14 9-9 2 16z" fill="${gold}" stroke="#a87408" stroke-width="1.5"/>`;
if(stage>=5)s+=`<circle cx="60" cy="66" r="54" fill="none" stroke="${gold}" stroke-width="2" stroke-dasharray="3 9"/>`;
s+=`<g transform="translate(60 110) scale(${k}) translate(-60 -110)">${b}</g>`}
const E=[`<path d="M14 98h14v12H14z" fill="${gold}"/><path d="M17 98v-4h8v4" stroke="${ink}" fill="none" stroke-width="1.5"/>`,`<circle cx="104" cy="92" r="9" fill="${l}" stroke="${d}" stroke-width="2"/><circle cx="104" cy="92" r="3" fill="${ink}"/><path d="M92 82h24" stroke="${d}" stroke-width="2"/>`,`<path d="M16 24l3 7 7 1-5 5 2 7-7-4-7 4 2-7-5-5 7-1z" fill="${gold}"/>`,`<path d="M102 110V76l16 7-16 7" fill="${c}" stroke="${d}" stroke-width="2"/>`,`<path d="M100 18l8 10-8 12-8-12z" fill="#63d3ff" stroke="${d}" stroke-width="1.5"/>`];
s+=E.slice(0,extras).join("");
const v=document.createElementNS(NS,"svg");v.setAttribute("viewBox","0 0 120 120");v.setAttribute("class","pet");v.setAttribute("role","img");v.innerHTML=s;return v}
const EXTRA=["a toolbox","a camera drone","a star","a flag","a crystal"];
const where=(cfg,points)=>{let n=0;cfg.stages.forEach((s,i)=>{if(points>=s[0])n=i});const next=cfg.stages[n+1],from=cfg.stages[n][0],step=next?(next[0]-from)/6:0,extras=next?Math.min(5,Math.floor((points-from)/step)):5;return{n,next,extras,name:cfg.stages[n][1],toExtra:next&&extras<5?Math.ceil(from+step*(extras+1)-points):0}};
/* a bought character can replace the default companion */
let skin=null;const setSkin=s=>{skin=s};
const paint=(stage,extras,hue)=>(skin&&skin.art(stage))||(skin?skin.decorate(draw(stage,extras,hue)):draw(stage,extras,hue)),named=(stage,name)=>(skin&&skin.name(stage))||name;
const h=(t,text,cls)=>{const e=document.createElement(t);if(text)e.textContent=text;if(cls)e.className=cls;return e};
/* goal block for the home page. cfg:{stages:[[points,name]],hue,goal,pct} */
function view(cfg,points){const w=where(cfg,points),box=h("section",null,"journey"),pic=paint(w.n,w.extras,cfg.hue);pic.setAttribute("aria-label",named(w.n,w.name));
const bar=h("div",null,"bar"),i=h("i");i.style.width=cfg.pct+"%";bar.append(i);
box.append(pic,h("b",named(w.n,w.name)),h("small",w.toExtra?`${w.toExtra} XP to ${EXTRA[w.extras]}`:w.next?`${w.next[0]-points} XP to grow into ${named(w.n+1,w.next[1])}`:"Fully grown"),h("small",`Goal: ${cfg.goal} · ${cfg.pct}%`),bar);return box}
function gallery(cfg,points){const w=where(cfg,points),g=h("div",null,"stages");cfg.stages.forEach((s,i)=>{const t=h("figure",null,i<=w.n?"won":"");t.append(paint(i,i<w.n?5:i===w.n?w.extras:0,cfg.hue),h("figcaption",`${named(i,s[1])} · ${s[0]} XP`));g.append(t)});return g}
/* plays once when a new stage is reached */
function evolve(cfg,from,to,sfx){document.querySelectorAll("dialog.evolve").forEach(x=>x.remove());const d=h("dialog",null,"evolve"),stage=h("div",null,"rays"),title=h("h2","Something is happening…"),ok=h("button","Continue","go");ok.type="button";ok.onclick=()=>d.close();d.onclose=()=>d.remove();
stage.append(paint(from,5,cfg.hue));stage.className="rays shaking";d.append(title,stage,ok);document.body.append(d);d.showModal();
const calm=matchMedia("(prefers-reduced-motion:reduce)").matches;setTimeout(()=>{stage.className="rays burst";stage.replaceChildren(paint(to,0,cfg.hue));title.textContent=`It grew into ${named(to,cfg.stages[to][1])}!`;sfx&&sfx()},calm?0:1400)}
return{view,gallery,evolve,where,draw,setSkin}})();
