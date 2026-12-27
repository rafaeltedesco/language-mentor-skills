/* ===== Learn the song: pick one, study it line by line, fill the gaps ===== */
const LearnSong=(()=>{
let cfg,mcp,list=null,note="";
const get=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v??d}catch(e){return d}};
const put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const st=()=>stats.learn||(stats.learn={});
const rec=id=>st()[id]||(st()[id]={done:[],n:0,best:0});
const key=t=>t.toLowerCase().replace(/[^a-z0-9' ]/g,"").replace(/\s+/g," ").trim();
const bare=w=>w.replace(/^[^A-Za-z']+|[^A-Za-z']+$/g,"");
const css=document.createElement("style");css.textContent=`.lsong{display:flex;gap:12px;align-items:center;text-align:left;width:100%}.lsong img,.lcover{width:64px;height:64px;border-radius:12px;object-fit:cover;background:linear-gradient(135deg,#7a5cd6,#e0567a);display:flex;align-items:center;justify-content:center;font-size:28px;flex:none}.lsong span{flex:1;min-width:0}.lsong b{display:block}.lbar{height:8px;border-radius:6px;background:var(--line);overflow:hidden;margin-top:6px}.lbar i{display:block;height:100%;background:var(--ok)}.lline{font-size:24px;font-weight:700;line-height:1.5;margin:14px 0}.lline button{font:inherit;background:none;border:0;border-bottom:2px dotted var(--line);color:inherit;padding:0 2px;margin:0 2px;width:auto;display:inline}.lline input{font:inherit;width:6.5em;text-align:center;padding:2px;margin:2px;display:inline-block;border:0;border-bottom:3px solid var(--acc);border-radius:0;background:transparent;color:inherit}.lline input.ok{border-color:var(--ok);color:var(--ok)}.lline input.no{border-color:var(--acc);color:var(--acc)}.eq{display:flex;gap:4px;justify-content:center;height:26px;align-items:flex-end}.eq i{width:6px;background:var(--acc);border-radius:3px;animation:eq .9s ease-in-out infinite}@keyframes eq{0%,100%{height:6px}50%{height:26px}}@media (prefers-reduced-motion:reduce){.eq i{animation:none;height:14px}}.play{display:block;text-align:center;padding:14px;margin:10px 0;border-radius:14px;background:#ff7a6b;color:#1a1216;font-weight:700;text-decoration:none}`;document.head.append(css);
const eq=()=>{const d=el("div",null,"eq");for(let i=0;i<7;i++){const b=el("i");b.style.animationDelay=(i*.13)+"s";d.append(b)}return d};
const bar=p=>{const b=el("div",null,"lbar"),f=el("i");f.style.width=Math.round(100*p)+"%";b.append(f);return b};
const playLink=id=>{const a=el("a","▶ Play the song in Suno","play");a.href="https://suno.com/song/"+encodeURIComponent(id);a.target="_blank";a.rel="noopener noreferrer";return a};
async function call(tool,args){mcp=mcp||await window.claude?.use("mcp");if(!mcp)throw new Error("no mcp");const r=await mcp.callTool("Suno",tool,args);let d=r&&r.payload;if(typeof d==="string")d=JSON.parse(d);if(!d)throw new Error("empty");return d}
/* songs: the ones made in this journal plus the Suno playlist */
function local(){return (stats.songs||[]).filter(x=>x.ids&&x.lyrics).map(x=>({id:x.chosen||x.ids[0],ids:x.ids,title:x.title||x.set,lyrics:x.lyrics})).reverse()}
function songsNow(){const mine=local(),have=new Set(mine.flatMap(s=>s.ids));return [...mine,...get(cfg.store+"-list",[]).filter(s=>!have.has(s.id))]}
let loading=false,loaded=false;
async function refresh(){if(loading||loaded)return;loading=true;note="Loading your Suno playlist…";
try{const p=await call("playlists-list",{query:cfg.playlist}),pl=(p.playlists||[]).find(x=>x.name===cfg.playlist);let out=[],cursor;
if(pl)for(let i=0;i<6;i++){const r=await call("playlists-list-clips",{id:pl.id,limit:50,...(cursor?{cursor}:{})});out.push(...(r.items||[]).map(c=>({id:c.id,title:c.title||"Untitled",img:c.cover_image_url||""})));cursor=r.next_cursor;if(!cursor)break}
put(cfg.store+"-list",out);note="";loaded=true}catch(e){note="Your Suno playlist loads when the journal is open in Claude with Suno connected."}
loading=false;if(onList)picker(false)}
let onList=false;
function picker(all){onList=true;const songs=songsNow(),page=[btn("← Back",()=>{onList=false;show(home)}),el("h2","🎤 Learn the song")];
const info=el("div",null,"card");info.append(eq(),el("p","Pick a song. Meet each line, fill its gaps, then sing it from memory.","small"));if(note)info.append(el("p",note,"small"));page.push(info);
const rows=songs.map((s,i)=>({s,i,r:st()[s.id]})).sort((a,b)=>(b.r?.at||0)-(a.r?.at||0)||a.i-b.i);
if(!rows.length&&!loading)page.push(el("p","No songs yet. Make one from a daily goal, or add one to your Suno playlist.","small"));
rows.slice(0,all===true?rows.length:4).forEach(({s,r},n)=>{const b=btn("",()=>{onList=false;show(()=>open(s))},"lsong");const img=el("div","🎵","lcover");if(s.img){const im=document.createElement("img");im.src=s.img;im.alt="";im.className="lcover";im.onerror=()=>im.replaceWith(img);b.append(im)}else b.append(img);
const t=el("span");t.append(el("b",s.title));if(r&&r.n){const left=r.n-r.done.length;t.append(el("small",left?`${n===0?"▶ Continue · ":""}${left} of ${r.n} lines left`:`⭐ Learned · best gap run ${r.best}%`),bar(r.done.length/r.n))}else t.append(el("small","Not started"));b.append(t);page.push(b)});
if(all!==true&&rows.length>4)page.push(btn(`Show all ${rows.length} songs`,()=>picker(true)));app.replaceChildren(...page)}
function pageFor(s,...n){app.replaceChildren(btn("← Songs",()=>show(()=>picker(false))),el("h2",`🎵 ${s.title}`),...n)}
async function open(s){onList=false;let ly=s.lyrics||get(cfg.store+"-ly-"+s.id,"");
if(!ly){pageFor(s,el("p","Fetching the lyrics…","small"));try{const d=await call("audio-retrieve",{id:s.id});ly=d.metadata&&d.metadata.lyrics||"";if(ly)put(cfg.store+"-ly-"+s.id,ly)}catch(e){}}
if(!ly){pageFor(s,el("p","The lyrics couldn't be loaded. Open the journal in Claude with Suno connected and try again.","small"),playLink(s.id),btn("Try again",()=>open(s),"go"));return}
const seen=new Set(),lines=[];ly.split("\n").forEach(t=>{t=t.trim();const k=key(t);if(!t||t[0]==="["||!k||seen.has(k)||!cfg.studyable(t))return;seen.add(k);lines.push({t,k})});
if(!lines.length){pageFor(s,el("p","This song has no lines to study.","small"),playLink(s.id));return}
const tr=get(cfg.store+"-tr-"+s.id,{});if(lines.some(l=>!tr[l.k])){pageFor(s,el("p","Getting the meaning of each line…","small"));await meanings(lines,tr,s.id)}
hub(s,lines,tr)}
async function meanings(lines,tr,id){try{const ai=await window.claude?.use("sample");if(!ai)return;const r=await ai.json(cfg.prompt+JSON.stringify(lines.map(l=>l.t))+` Answer only with JSON {"lines":[[meaning,reading]]} with exactly ${lines.length} items in the same order.`,{modelTier:"complex"});
if(r&&Array.isArray(r.lines)&&r.lines.length===lines.length){lines.forEach((l,i)=>{const x=r.lines[i];if(Array.isArray(x)&&typeof x[0]==="string")tr[l.k]=[x[0],typeof x[1]==="string"?x[1]:""]});put(cfg.store+"-tr-"+id,tr)}}catch(e){}}
function hub(s,lines,tr){const r=rec(s.id);r.n=lines.length;r.done=r.done.filter(k=>lines.some(l=>l.k===k));keepStats();
const next=lines.findIndex(l=>!r.done.includes(l.k)),c=el("div",null,"card");c.append(eq(),el("div",`${r.done.length} of ${lines.length} lines learned`,"ro2"),bar(r.done.length/lines.length),playLink(s.id));
c.append(btn(next<0?"🔁 Go through it again":r.done.length?`▶ Continue at line ${next+1}`:"▶ Start line by line",()=>study(s,lines,tr,next<0?0:next),"go"),btn(`🧩 Fill the gaps · whole song${r.best?` (best ${r.best}%)`:""}`,()=>gapRun(s,lines,tr)));
const d=el("details");d.append(el("summary","All lines"));lines.forEach((l,i)=>d.append(btn(`${r.done.includes(l.k)?"✅":"○"} ${l.t}`,()=>study(s,lines,tr,i))));pageFor(s,c,d)}
/* blank the longer words: n of them */
function gaps(l,n){const w=l.t.split(/\s+/),c=mix(w.map((x,i)=>[bare(x),i]).filter(x=>x[0].length>2)),pick=(c.length?c:w.map((x,i)=>[bare(x),i])).slice(0,n).map(x=>x[1]);return {w,pick:new Set(pick)}}
function gapLine(l,g){const d=el("div",null,"lline"),inputs=[];g.w.forEach((x,i)=>{if(g.pick.has(i)){const a=bare(x),inp=el("input");inp.autocomplete="off";inp.autocapitalize="off";inp.spellcheck=false;inp.setAttribute("aria-label","missing word");inp.style.width=Math.max(4,a.length+1)*.65+"em";inp.dataset.a=a;inputs.push(inp);const [pre,post]=x.split(a);d.append(pre||"",inp,post||""," ")}else d.append(x+" ")});return {d,inputs}}
const same=(a,b)=>loose(a)===loose(b);
function study(s,lines,tr,start){const q=lines.slice(start).map((l,i)=>({l,n:start+i,step:0}));let combo=0;
const go=()=>{const r=rec(s.id);if(!q.length){const c=el("div",null,"card");c.append(el("div","🎤","pic"),el("h1","Now sing it"),el("p","Play the song and sing along. Every line you learned is in there.","small"),playLink(s.id),btn("Song page",()=>hub(s,lines,tr),"go"));pageFor(s,c);chime();confetti(40);return}
const it=q.shift(),l=it.l,m=tr[l.k],c=el("div",null,"card");c.append(el("p",`Line ${it.n+1} of ${lines.length} · step ${it.step+1} of 3${combo>1?` · 🔥 ${combo}`:""}`,"small"),bar(r.done.length/lines.length));
const listen=()=>btn("🔊 Hear the line",()=>say(cfg.spoken(l.t,m)),"snd");
const after=(ok,extra)=>{if(ok){combo++;chime();if(it.step<2){it.step++;q.unshift(it)}else if(!r.done.includes(l.k)){r.done.push(l.k);stats.earned=(stats.earned||0)+1;if(r.done.length===lines.length)confetti(60)}}else{combo=0;buzz();q.splice(Math.min(2,q.length),0,it)}r.at=Date.now();keepStats();
c.querySelectorAll("input").forEach(x=>x.disabled=true);c.querySelectorAll("button.act").forEach(x=>x.remove());c.append(el("p",ok?(it.step===2&&r.done.includes(l.k)?"⭐ Line learned! +1 🪙":"✓ Right!"):"✗ Not yet. This line comes back.",ok?"ok":"no"),...(extra||[]));const b=btn("Next",go,"go");c.append(b);b.focus()};
if(it.step===0){const d=el("div",null,"lline");l.t.split(/\s+/).forEach(w=>d.append(btn(w,()=>say(bare(w)))," "));c.append(d);if(m){if(m[1])c.append(el("div",m[1],"kana"));c.append(el("p",m[0]))}
c.append(el("p","Tap a word to hear it. Then say the whole line out loud.","small"),listen(),btn("I said it",()=>{it.step=1;q.unshift(it);go()},"go"))}
else if(it.step===1){const {d,inputs}=gapLine(l,gaps(l,l.t.split(/\s+/).length>5?2:1));if(m)c.append(el("p",m[0],"ro2"));c.append(d);
const check=()=>{if(inputs.some(x=>!x.value.trim()))return;let ok=true;inputs.forEach(x=>{const y=same(x.value,x.dataset.a);x.className=y?"ok":"no";ok=ok&&y});after(ok,ok?[]:[el("div",l.t,"ro2")])};inputs.forEach(x=>x.onkeydown=e=>{if(e.key==="Enter"&&!e.isComposing){e.preventDefault();check()}});
c.append(btn("Check",check,"go act"),btn("💡 First letter",()=>inputs.forEach(x=>{if(!x.value)x.value=x.dataset.a[0]}),"act"),btn("🤷 I don't remember",()=>after(false,[el("div",l.t,"ro2")]),"act"));setTimeout(()=>inputs[0]?.focus(),0)}
else{c.append(el("p",m?"Write the whole line from memory:":"Write the line from memory. First word: "+l.t.split(/\s+/)[0]),el("div",m?m[0]:"","ro2"));const i=el("input");i.placeholder=cfg.placeholder;i.autocomplete="off";i.autocapitalize="off";
const check=()=>{if(i.disabled||!i.value.trim())return;const ok=same(i.value,l.t);after(ok,[el("div",l.t,"ro2"),listen()])};i.onkeydown=e=>{if(e.key==="Enter"&&!e.isComposing){e.preventDefault();check()}};c.append(i,btn("Check",check,"go act"),btn("🤷 I don't remember",()=>after(false,[el("div",l.t,"ro2")]),"act"));setTimeout(()=>i.focus(),0)}
pageFor(s,c)};go()}
/* karaoke sheet: one gap per line, 6 lines a screen, missed gaps come back */
function gapRun(s,lines,tr){let q=lines.slice(),first=0,round=0;const total=lines.length;
const go=()=>{if(!q.length){const pct=Math.round(100*first/total),r=rec(s.id);r.best=Math.max(r.best,pct);r.at=Date.now();keepStats();const c=el("div",null,"card");c.append(el("div",pct>=90?"🌟🌟🌟":pct>=70?"🌟🌟":"🌟","pic"),el("h1",`${pct}% on the first try`),el("p","Every gap is filled now. Play it and sing."),playLink(s.id),btn("Play again",()=>gapRun(s,lines,tr),"go"),btn("Song page",()=>hub(s,lines,tr)));pageFor(s,c);confetti(40);chime();return}
const batch=q.splice(0,6),c=el("div",null,"card"),parts=batch.map(l=>({l,...gapLine(l,gaps(l,1))}));round++;c.append(el("p",`${total-q.length-batch.length} of ${total} lines done · fill the gaps`,"small"));parts.forEach(p=>{c.append(p.d);if(tr[p.l.k])c.append(el("p",tr[p.l.k][0],"small"))});
const check=btn("Check",()=>{const miss=[];parts.forEach(p=>{const x=p.inputs[0];if(!x)return;const ok=same(x.value,x.dataset.a);x.className=ok?"ok":"no";x.disabled=true;if(ok){if(!p.l.missed)first++}else{p.l.missed=true;miss.push(p);p.d.after(el("p",`✗ ${x.dataset.a}`,"no"))}});q.push(...miss.map(p=>p.l));miss.length?buzz():chime();check.remove();const b=btn("Next",go,"go");c.append(b);b.focus()},"go");c.append(check);pageFor(s,c)};
lines.forEach(l=>delete l.missed);go()}
return {init:o=>cfg=o,open:()=>{refresh();picker(false)}};
})();
