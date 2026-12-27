/* ===== Character shop: buy other companions, each with its own evolutions ===== */
const CH_KEYS=["egg","baby","flying","young","adult","armored","golden"];
const chG=(x,w=2.2)=>`<g stroke="#1d2b33" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round">${x}</g>`;
const chP=(d,f)=>`<path d="${d}" fill="${f}"/>`,chC=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`,chR=(x,y,w,h,f,r=3)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`;
const chStar=(x,y,s,f="#ffd54a")=>`<path d="M${x} ${y-s}L${x+s*.3} ${y-s*.3}L${x+s} ${y}L${x+s*.3} ${y+s*.3}L${x} ${y+s}L${x-s*.3} ${y+s*.3}L${x-s} ${y}L${x-s*.3} ${y-s*.3}Z" fill="${f}" stroke="none"/>`;
const chAura=c=>`<circle cx="50" cy="55" r="47" fill="${c}" opacity=".22" stroke="none"/><circle cx="50" cy="55" r="36" fill="${c}" opacity=".22" stroke="none"/>`+chStar(9,24,6)+chStar(92,34,5)+chStar(14,78,4)+chStar(86,80,6);
/* chibi body shared by the people: size k, feet at y=96 */
const chSize=[.62,.72,.78,.86,.93,1,1];
const chHead=l=>{const k=chSize[l];return{y:96-58*k,r:19*k,k}};
function chBody(l,o){const{y,r,k}=chHead(l),top=y+r-3,hip=96-15*k,w=17*k;let s="";
s+=chR(50-10*k,hip-2,8*k,96-hip,o.legs)+chR(50+2*k,hip-2,8*k,96-hip,o.legs);
s+=chP(`M${50-w} ${hip}L${50-w*.72} ${top}Q50 ${top-4*k} ${50+w*.72} ${top}L${50+w} ${hip}Q50 ${hip+5*k} ${50-w} ${hip}Z`,o.body);
s+=chC(50-w-1*k,hip-8*k,4.5*k,o.hand)+chC(50+w+1*k,hip-8*k,4.5*k,o.hand);
s+=chC(50,y,r,o.skin||"#ffd9b3");
if(o.hair)s+=chP(`M${50-r} ${y}Q${50-r} ${y-r*1.25} 50 ${y-r}Q${50+r} ${y-r*1.25} ${50+r} ${y}Q${50+r*.3} ${y-r*.7} 50 ${y-r*.45}Q${50-r*.4} ${y-r*.3} ${50-r} ${y}Z`,o.hair);
return{s,y,r,k,top,hip,w}}
const chEyes=(y,r)=>`<g stroke="none">${chC(50-r*.38,y+r*.12,r*.13,"#14213d")}${chC(50+r*.38,y+r*.12,r*.13,"#14213d")}</g><path d="M${50-r*.2} ${y+r*.5}q${r*.2} ${r*.18} ${r*.4} 0" fill="none"/>`;
const chBlade=(x,y,len,c,h="#5a3a24")=>`<g transform="translate(${x} ${y}) rotate(28)">${chP(`M-2 0V${-len}l4 -5V0Z`,c)}${chR(-5,0,11,3,"#ffd54a",1)}${chR(-2,3,5,10,h,1)}</g>`;
const CHARS={
samurai:{name:"Samurai",names:["Village child","Dojo student","Kendo trainee","Ronin","Samurai","Armored samurai","Golden shogun"],draw(l){const g=l===6,arm=g?"#f4b81f":"#b3261e";
let back="";if(g)back+=chAura("#ffd54a");if(l>=5)back+=chR(74,14,3,68,"#5a3a24",1)+chR(77,16,18,30,g?"#fff3c4":"#fff",1)+chC(86,30,6,"#d93a2b");
const b=chBody(l,{legs:l>=3?"#26304a":"#6b7b94",body:["#8fbf8a","#f5f2ea","#3b4f8c","#4a3f5c","#26304a",arm,arm][l],hand:"#ffd9b3",hair:"#2a1e1a"});
const{y,r,k,top,hip,w}=b;let s=back+b.s+chEyes(y,r);
if(l>=1)s+=chP(`M${50-w*.7} ${top+1}L50 ${hip-6*k}L${50+w*.7} ${top+1}`,"none")+chR(50-w*.9,hip-5*k,w*1.8,4*k,l>=4?"#ffd54a":"#14213d",1);
if(l===1||l===2)s+=chBlade(50+w+2,hip-7*k,24*k+l*4,"#c99a5b");
if(l>=2&&l<5)s+=chR(50-r,y-r*.55,r*2,r*.26,l>=4?"#d93a2b":"#fff",1)+chC(50,y-r*.42,r*.11,"#d93a2b");
if(l>=3)s+=chBlade(50+w+3,hip-7*k,34*k,g?"#fff1a8":"#dfe6ee");
if(l>=4)s+=[-1,1].map(d=>chP(`M${50+d*w*.6} ${top}l${d*w*.85} 3l${-d*2} ${14*k}l${-d*w*.55} -3Z`,arm)).join("");
if(l>=5){const h=y-r*.35;s+=chP(`M${50-r*1.15} ${h+3}Q${50-r} ${y-r*1.45} 50 ${y-r*1.45}Q${50+r} ${y-r*1.45} ${50+r*1.15} ${h+3}L${50+r*1.5} ${h+9}L${50+r*.95} ${h}H${50-r*.95}L${50-r*1.5} ${h+9}Z`,arm)+chP(`M50 ${y-r*.95}C${50-r*.3} ${y-r*1.2} ${50-r*1.1} ${y-r*1.2} ${50-r*1.2} ${y-r*2}C${50-r*.6} ${y-r*1.5} ${50-r*.2} ${y-r*1.4} 50 ${y-r*1.2}C${50+r*.2} ${y-r*1.4} ${50+r*.6} ${y-r*1.5} ${50+r*1.2} ${y-r*2}C${50+r*1.1} ${y-r*1.2} ${50+r*.3} ${y-r*1.2} 50 ${y-r*.95}Z`,"#ffd54a")}
return chG(s)}},
ninja:{name:"Ninja",names:["Curious kid","Ninja initiate","Scout","Genin","Shadow ninja","Ninja master","Legendary shinobi"],draw(l){const g=l===6,suit=["#7fa7d9","#5b6b8c","#44587a","#2f3e5c","#232b40","#3a1f4d","#1c2340"][l],acc=g?"#ffd54a":l>=5?"#b86bff":"#d93a2b";
let back=g?chAura("#8fd3ff"):"";if(l>=4)back+=chBlade(32,38,30,"#dfe6ee")+(l>=5?`<g transform="translate(100 0) scale(-1 1)">${chBlade(32,38,30,"#dfe6ee")}</g>`:"");
const b=chBody(l,{legs:suit,body:suit,hand:l>=2?suit:"#ffd9b3",hair:l<1?"#2a1e1a":null});const{y,r,k,top,hip,w}=b;
if(l>=3)back+=chP(`M${50-w*.5} ${top+2}Q${50-w*2.4} ${top+4} ${50-w*2.6} ${top+20*k}L${50-w*1.6} ${top+12*k}L${50-w*1.5} ${top+24*k}Q${50-w} ${top+8} ${50} ${top+4}Z`,acc);
let s=back+b.s;
if(l>=1)s+=chC(50,y,r*1.04,suit)+chR(50-r*.82,y-r*.22,r*1.64,r*.62,"#ffd9b3",r*.3)+`<g stroke="none">${chC(50-r*.33,y+r*.08,r*.13,"#14213d")}${chC(50+r*.33,y+r*.08,r*.13,"#14213d")}</g>`;else s+=chEyes(y,r);
if(l>=2)s+=chR(50-r,y-r*.62,r*2,r*.34,acc,2)+chR(50-r*.3,y-r*.66,r*.6,r*.42,"#cfd8e3",2);
s+=chR(50-w*.88,hip-6*k,w*1.76,4*k,acc,1);
if(l===2||l===3)s+=chStar(50+w+9,hip-10*k,7*k+l,"#cfd8e3");
if(l>=5)s+=chStar(12,40,8,"#cfd8e3")+chStar(88,46,8,"#cfd8e3");
if(g)s+=chP(`M50 ${top+5}l4 7h-8Z`,"#ffd54a")+chP(`M8 92q14 -8 8 -20q14 8 6 22Z`,"#8fd3ff")+chP(`M92 92q-14 -8 -8 -20q-14 8 -6 22Z`,"#8fd3ff");
return chG(s)}},
kitsune:{name:"Kitsune fox",names:["Sleeping fox","Fox cub","Two-tail fox","Three-tail fox","Five-tail fox","Seven-tail spirit","Nine-tail golden kitsune"],
draw(l){const g=l===6,fur=g?"#ffcf3f":l===5?"#f4f1ff":"#f08a3c",tip=g?"#fff":l===5?"#8f7bff":"#fff5e8";
const tail=(a,len)=>`<g transform="translate(50 78) rotate(${a})">${chP(`M-4 0C-16 ${-len*.3} -14 ${-len*.8} 0 ${-len}C14 ${-len*.8} 16 ${-len*.3} 4 0Z`,fur)}${chP(`M-7 ${-len*.74}C-5 ${-len*.86} -3 ${-len*.94} 0 ${-len}C3 ${-len*.94} 5 ${-len*.86} 7 ${-len*.74}L2 ${-len*.78}L0 ${-len*.7}L-3 ${-len*.79}Z`,tip)}</g>`;
if(!l)return chG(chP("M22 90C12 66 38 56 56 62C82 66 88 92 66 93H34Z",fur)+chP("M62 93C92 92 90 62 70 66C84 76 74 86 56 82Z",fur)+chP("M24 74l-2 -18l14 10ZM40 66l9 -15l5 18Z",fur)+chC(36,77,14,fur)+chP("M24 80q12 14 24 0q-12 4 -24 0Z","#fff5e8")+`<path d="M28 74q4 3 8 0M41 74q3 3 6 0" fill="none"/>`+chC(36,82,2,"#14213d")+`<path d="M62 46h8l-8 8h8M76 30h10l-10 10h10" fill="none"/>`);
const n=[1,1,2,3,5,7,9][l],k=[.7,.72,.79,.86,.92,.97,1][l],spread=n<2?0:Math.min(200,34*n);let s=g?chAura("#ffd54a"):l===5?chAura("#8f7bff"):"";
for(let i=0;i<n;i++)s+=tail(n<2?55:-spread/2+spread*i/(n-1),(n>6?50:46)*k+6);
const hy=92-48*k;s+=chP(`M${50-17*k} 92C${50-19*k} ${hy+20*k} ${50-9*k} ${hy+10*k} 50 ${hy+10*k}C${50+9*k} ${hy+10*k} ${50+19*k} ${hy+20*k} ${50+17*k} 92Z`,fur)+chP(`M50 ${hy+16*k}l${9*k} ${9*k}l${-9*k} ${16*k}l${-9*k} ${-16*k}Z`,"#fff5e8")+chR(50-13*k,86,9*k,7,fur)+chR(50+4*k,86,9*k,7,fur);
s+=[-1,1].map(d=>chP(`M${50+d*18*k} ${hy-5*k}L${50+d*20*k} ${hy-30*k}L${50+d*3*k} ${hy-15*k}Z`,fur)+chP(`M${50+d*15*k} ${hy-11*k}L${50+d*17*k} ${hy-23*k}L${50+d*8*k} ${hy-15*k}Z`,"#ffb3b3")).join("");
s+=chP(`M${50-22*k} ${hy}Q${50-20*k} ${hy-20*k} 50 ${hy-19*k}Q${50+20*k} ${hy-20*k} ${50+22*k} ${hy}Q${50+12*k} ${hy+16*k} 50 ${hy+17*k}Q${50-12*k} ${hy+16*k} ${50-22*k} ${hy}Z`,fur)+chP(`M${50-18*k} ${hy+4*k}Q50 ${hy-2*k} ${50+18*k} ${hy+4*k}Q50 ${hy+22*k} ${50-18*k} ${hy+4*k}Z`,"#fff5e8");
s+=[-1,1].map(d=>`<ellipse cx="${50+d*9*k}" cy="${hy-2*k}" rx="${3*k}" ry="${(l>=4?2.4:3.6)*k}" fill="${l>=5?"#c0262c":"#14213d"}"/>`).join("")+chC(50,hy+8*k,2.4*k,"#14213d");
if(l>=3)s+=chP(`M50 ${hy-14*k}l${3*k} ${5*k}l${-3*k} ${4*k}l${-3*k} ${-4*k}Z`,"#d93a2b");
if(l>=4)s+=`<path d="M${50-19*k} ${hy+2*k}h${6*k}M${50+19*k} ${hy+2*k}h${-6*k}" stroke="#d93a2b"/>`+chR(50-12*k,hy+15*k,24*k,4*k,"#d93a2b")+chC(50,hy+21*k,3.5*k,"#ffd54a");
if(l>=5)s+=[[10,42],[90,42]].map(([x,y])=>chP(`M${x} ${y}q9 10 0 16q-9 -6 0 -16Z`,g?"#ff9d2e":"#6fd6ff")).join("");
return chG(s)}},
astronaut:{name:"Astronaut",names:["Stargazer kid","Space camper","Rocket trainee","Cadet","Astronaut","Spacewalker","Golden commander"],draw(l){const g=l===6,suit=["#6fa8dc","#e8894a","#8d99ae","#3f6fb5","#f4f6fa","#f4f6fa","#ffcf3f"][l],acc=g?"#b3261e":"#e8702a";
let back=g?chAura("#8fd3ff"):"";if(l>=5)back+=chR(20,48,14,32,"#aab6c6",5)+chR(66,48,14,32,"#aab6c6",5)+chP("M23 82h8l-4 14ZM69 82h8l-4 14Z","#ff9d2e");
const b=chBody(l,{legs:l>=3?suit:"#4b5668",body:suit,hand:l>=4?acc:"#ffd9b3",hair:"#7a4a26"});const{y,r,k,top,hip,w}=b;let s=back+b.s+chEyes(y,r);
if(l===0)s+=chR(50+w,hip-20*k,18,6,"#c9a227",2)+chStar(16,28,6)+chStar(84,18,4);
if(l===1)s+=chP(`M${50-r*1.05} ${y-r*.45}Q50 ${y-r*1.7} ${50+r*1.05} ${y-r*.45}Z`,"#3f9a62")+chStar(50,top+10*k,5*k);
if(l===2)s+=chP(`M${50+w+8} ${hip-30*k}q8 10 4 22h-8q-4 -12 4 -22Z`,"#f4f6fa")+chC(50+w+8,hip-18*k,3,"#4a7bd1")+chP(`M${50+w+4} ${hip-8*k}l4 10l4 -10Z`,"#ff9d2e");
if(l===3)s+=chP(`M${50-r*1.05} ${y-r*.5}Q50 ${y-r*1.6} ${50+r*1.05} ${y-r*.5}H${50-r*1.5}Z`,"#26304a");
if(l>=1)s+=chR(50-w*.45,top+7*k,w*.9,8*k,l>=3?"#dfe6ee":"#fff",2)+chC(50-w*.2,top+11*k,1.8*k,"#d93a2b")+chC(50+w*.2,top+11*k,1.8*k,"#3f9a62");
if(l>=3)s+=chR(50-w*.85,hip-6*k,w*1.7,4*k,acc,1);
if(l>=4)s+=`<circle cx="50" cy="${y}" r="${r*1.3}" fill="#9fdcff" fill-opacity=".28" stroke="${g?"#e0a800":"#cfd8e3"}" stroke-width="${4*k}"/><path d="M${50-r*.9} ${y-r*.5}q${r*.2} ${-r*.5} ${r*.7} ${-r*.6}" fill="none" stroke="#fff"/>`;
if(l>=5)s+=chC(12,22,7,"#e3c27a")+`<ellipse cx="12" cy="22" rx="13" ry="3.5" fill="none"/>`;
if(g)s+=chStar(50,y-r*1.6,8)+chR(83,50,3,44,"#8d99ae",1)+chP("M86 50h13l-4 7l4 7h-13Z","#b3261e");
return chG(s)}},
knight:{name:"Knight",names:["Village child","Page","Squire","Guard","Knight","Paladin","Golden champion"],draw(l){const g=l===6,m=g?"#ffcf3f":"#c3ccd9",cl=g?"#b3261e":l>=5?"#6b3fa0":"#2f6fc4";
let back=g?chAura("#ffd54a"):"";const sz=chHead(l);if(l>=4)back+=chP(`M${50-12*sz.k} ${sz.y+sz.r}L${50-30*sz.k} 93Q50 101 ${50+30*sz.k} 93L${50+12*sz.k} ${sz.y+sz.r}Z`,cl);
const b=chBody(l,{legs:l>=4?m:"#6b4f3a",body:["#c98d4b","#3f9a62",cl,cl,m,m,m][l],hand:l>=3?m:"#ffd9b3",hair:"#b9792f"});const{y,r,k,top,hip,w}=b;let s=back+b.s+chEyes(y,r);
if(l===1)s+=chR(50+w,hip-24*k,5,22*k,"#a8743f",2)+chP(`M${50-r} ${y-r*.5}q${r} ${-r*.9} ${r*2} 0Z`,"#3f9a62");
if(l===2)s+=chBlade(50+w+2,hip-7*k,24*k,"#c99a5b")+chR(50-w*.3,top+4*k,w*.6,14*k,"#fff",1);
if(l>=3)s+=chBlade(50+w+3,hip-7*k,(l>=5?40:32)*k,g?"#fff1a8":"#dfe6ee");
if(l>=2)s+=chR(50-w*.85,hip-6*k,w*1.7,4*k,"#5a3a24",1);
if(l===3)s+=chP(`M${50-r*1.1} ${y-r*.3}Q50 ${y-r*1.9} ${50+r*1.1} ${y-r*.3}Z`,m);
if(l>=3){const x=50-w-4;s+=chP(`M${x-10*k} ${top+8*k}h${20*k}v${9*k}q0 ${10*k} ${-10*k} ${15*k}q${-10*k} ${-5*k} ${-10*k} ${-15*k}Z`,l>=4?cl:"#a8743f")+chStar(x,top+18*k,6*k)}
if(l>=4)s+=chP(`M${50-r*1.12} ${y+r*.3}V${y-r*.2}Q${50-r} ${y-r*1.35} 50 ${y-r*1.35}Q${50+r} ${y-r*1.35} ${50+r*1.12} ${y-r*.2}V${y+r*.3}L${50+r*.8} ${y-r*.35}H${50-r*.8}Z`,m)+chP(`M50 ${y-r*1.3}q${-r*.2} ${-r*.8} ${r*.8} ${-r*.8}q${-r*.3} ${r*.3} ${-r*.3} ${r*.7}Z`,"#d93a2b")+[-1,1].map(d=>chC(50+d*w*.85,top+4*k,6*k,m)).join("");
if(l>=5)s+=[-1,1].map(d=>chP(`M${50+d*r*1.05} ${y-r*.6}q${d*r*.9} ${-r*.2} ${d*r*1.1} ${-r*1.1}q${d*r*.1} ${r*.9} ${-d*r*.9} ${r*1.5}Z`,"#fff")).join("");
if(g)s+=chP(`M${50-r*.7} ${y-r*1.2}l${r*.1} ${-r*.8}l${r*.3} ${r*.45}l${r*.3} ${-r*.65}l${r*.3} ${r*.65}l${r*.3} ${-r*.45}l${r*.1} ${r*.8}Z`,"#ffd54a");
return chG(s)}},
phoenix:{name:"Phoenix",names:["Ember egg","Hatchling","Fledgling","Firebird","Phoenix","Blazing phoenix","Golden phoenix"],
draw(l){const g=l===6,c=g?"#ffcf3f":l>=5?"#f0442e":"#f2762e",c2=g?"#fff3b0":"#ffc23a";
const flame=(x,y,s,f)=>chP(`M${x} ${y-s*1.6}q${s*.2} ${s*.7} ${s*.8} ${s}q${s*.5} ${s*1.2} ${-s*.8} ${s*1.2}q${-s*1.3} 0 ${-s*.8} ${-s*1.2}q${s*.1} ${s*.3} ${s*.4} ${s*.2}q${-s*.1} ${-s*.6} ${s*.4} ${-s*1.2}Z`,f);
if(!l)return chG(chAura("#ff9d2e")+chP("M50 16C31 16 20 48 20 66c0 18 13 28 30 28s30-10 30-28C80 48 69 16 50 16Z","#fff0d9")+flame(38,66,11,c)+flame(62,52,8,c2)+flame(56,80,7,c));
const k=[.7,.68,.74,.82,.9,.96,1][l],hy=52-18*k;let s=g?chAura("#ffd54a"):l===5?chAura("#ff6a3d"):"";
const n=[0,0,1,3,4,5,6][l];for(let i=0;i<n;i++){const a=-40+80*(n<2?.5:i/(n-1));s+=`<g transform="translate(50 72) rotate(${180+a*.9})">${chP(`M-3 0Q-9 ${-14*k} 0 ${-(20+l*1.5)*k}Q9 ${-14*k} 3 0Z`,i%2?c2:c)}</g>`}
if(l>=2){const sp=[0,0,20,28,36,42,45][l];s+=[-1,1].map(d=>chP(`M${50+d*10*k} 58Q${50+d*sp*.6} ${58-sp*.9} ${50+d*(sp+4)} ${58-sp*.7}L${50+d*sp*.86} ${58-sp*.3}L${50+d*sp} ${58-sp*.12}L${50+d*sp*.7} ${58+sp*.1}L${50+d*sp*.76} ${58+sp*.3}Q${50+d*sp*.4} ${58+sp*.42} ${50+d*9*k} 72Z`,c)+chP(`M${50+d*12*k} 62Q${50+d*sp*.55} ${62-sp*.4} ${50+d*sp*.7} ${62-sp*.3}Q${50+d*sp*.45} ${66} ${50+d*11*k} 70Z`,c2)).join("")}
s+=`<ellipse cx="50" cy="66" rx="${19*k}" ry="${20*k}" fill="${c}"/><ellipse cx="50" cy="${70}" rx="${11*k}" ry="${13*k}" fill="${c2}"/>`;
s+=`<path d="M${50-7*k} ${66+19*k}v7h-5M${50+7*k} ${66+19*k}v7h5" fill="none"/>`+chC(50,hy,14*k,c);
if(l>=3)for(let i=0;i<Math.min(3,l-2);i++)s+=flame(50+(i-(Math.min(3,l-2)-1)/2)*9*k,hy-16*k-(i===1?3:0),5*k,i%2?c2:c);
if(l===1)s+=chP("M28 76l7 7l7 -6l8 7l8 -7l7 6l7 -7q0 21 -22 21t-22 -21Z","#fff0d9");
s+=[-1,1].map(d=>chC(50+d*5*k,hy-2*k,2.6*k,"#14213d")).join("")+chP(`M${50-4*k} ${hy+3*k}h${8*k}L50 ${hy+10*k}Z`,"#ffb000");
return chG(s)}}};

/* ===== The shop every journal shares: buy, use and sell ===== */
const Shop=(()=>{
const h=(t,x,c)=>{const e=document.createElement(t);if(x!=null)e.textContent=x;if(c)e.className=c;return e};
const svgEl=(inner,size,label,vb="0 0 100 100")=>{const d=document.createElement("div");d.innerHTML=`<svg viewBox="${vb}" width="${size}" height="${size}" role="img" aria-label="${label}">${inner}</svg>`;return d.firstChild};
const PETS={cat:["Lucky cat",chG(chP("M7 36q-2-16 4-22l-2-10 9 6h4l9-6-2 10q6 6 4 22Z","#fff")+chP("M11 7l1 7 5-4ZM29 7l-1 7-5-4Z","#f08a3c")+chC(15,19,2,"#14213d")+chC(25,19,2,"#14213d")+chR(11,26,18,4,"#d93a2b",2)+chC(20,32,3,"#ffd54a"))],
drone:["Helper drone",chG(chR(10,16,20,14,"#aab6c6",7)+chC(20,23,4,"#37c6e0")+`<path d="M12 18L5 10M28 18l7-8M0 10h11M29 10h11" fill="none"/>`+chP("M16 31l4 7 4-7Z","#ff9d2e"))],
koi:["Koi friend",chG(chP("M27 20l11-10v20Z","#fff")+`<ellipse cx="17" cy="20" rx="15" ry="10" fill="#ff8c2b"/>`+chC(8,18,2,"#14213d")+chP("M16 11q6 8 0 18q-4-9 0-18Z","#fff"))]};
const SCENES={sakura:["Sakura garden",`<rect width="100" height="100" rx="14" fill="#ffe3ee"/><path d="M0 84q50-14 100 0v2q0 14-14 14H14Q0 100 0 86Z" fill="#b9dc9c"/>`+[[12,16],[26,8],[84,14],[92,34],[8,44],[74,6]].map(([x,y])=>chC(x,y,5,"#f6a5c0")+chC(x,y,1.6,"#fff")).join("")],
city:["Neon city",`<rect width="100" height="100" rx="14" fill="#1d2350"/>`+[[2,52,16],[18,66,13],[68,60,14],[82,44,16]].map(([x,y,w])=>chR(x,y,w,100-y,"#323b7a",2)+chR(x+3,y+6,3,4,"#ffd54a",0)+chR(x+w-6,y+16,3,4,"#5ff0ff",0)).join("")+chC(80,18,8,"#fff3c4")],
space:["Deep space",`<rect width="100" height="100" rx="14" fill="#0f1030"/>`+[[10,12],[30,6],[88,22],[72,8],[6,60],[94,70],[20,84],[82,90]].map(([x,y])=>chStar(x,y,2.5,"#fff")).join("")+chC(16,30,8,"#e3c27a")+`<ellipse cx="16" cy="30" rx="14" ry="4" fill="none" stroke="#cfd8e3" stroke-width="1.5"/>`]};
const IDS=["samurai","ninja","kitsune","astronaut","knight","phoenix"],PRICE={char:30,pet:15,scene:20,potion:5};
const sellFor=k=>Math.floor(PRICE[k]/2);
let cfg,armed="",timer;
const data=()=>{const d=cfg.data();d.chars=d.chars||[];d.owns=d.owns||[];d.potions=d.potions||0;return d};
const active=()=>{const d=data();return CHARS[d.char]&&d.chars.includes(d.char)?d.char:null};
const nameOf=key=>{const id=active();return id?CHARS[id].names[CH_KEYS.indexOf(key)]:null};
const charArt=(id,key,size)=>{const l=CH_KEYS.indexOf(key);return svgEl(CHARS[id].draw(l),size,CHARS[id].names[l])};
/* adds the chosen scene behind and the chosen pet beside a companion picture */
function decorate(svg){const d=data(),vb=(svg.getAttribute("viewBox")||"0 0 100 100").split(" ").map(Number),[x,y,w,ht]=vb,g=inner=>{const e=document.createElementNS("http://www.w3.org/2000/svg","g");e.innerHTML=inner;return e};
if(SCENES[d.scene]&&d.owns.includes("scene-"+d.scene))svg.prepend(g(`<g transform="translate(${x} ${y}) scale(${w/100} ${ht/100})">${SCENES[d.scene][1]}</g>`));
if(PETS[d.pet]&&d.owns.includes("pet-"+d.pet))svg.append(g(`<g transform="translate(${x+w*.68} ${y+ht*.66}) scale(${w*.3/40})">${PETS[d.pet][1]}</g>`));
return svg}
const done=(sound)=>{armed="";cfg.save();sound&&cfg.sound&&cfg.sound();cfg.redraw()};
const button=(text,fn,cls,off)=>{const b=h("button",text,cls);b.type="button";b.style.cssText="width:100%;text-align:center;margin:6px 0 0";b.disabled=!!off;b.onclick=fn;return b};
const buy=(price,give)=>()=>{if(cfg.coins()<price)return;cfg.spend(price);give();done(true)};
const buyText=price=>cfg.coins()>=price?`Buy · ${price} 🪙`:`${price} 🪙 · need ${price-cfg.coins()} more`;
/* selling takes two taps */
const sell=(key,back,take)=>button(armed===key?`Tap again to sell for ${back} 🪙`:`Sell · ${back} 🪙`,()=>{if(armed!==key){armed=key;clearTimeout(timer);cfg.redraw();timer=setTimeout(()=>{armed=""},6000);return}cfg.spend(-back);take();done(false)});
const card=(...k)=>{const c=h("div",null,"card");c.style.textAlign="center";c.append(...k.filter(Boolean));return c};
const pic=el=>{el.style.cssText+=";display:block;margin:0 auto 6px";return el};
function item(kind,id,label,art){const d=data(),key=kind+"-"+id,own=d.owns.includes(key),using=own&&d[kind]===id;
return card(pic(art),h("b",label),
own?button(using?"✓ In use · tap to remove":"Use this one",()=>{d[kind]=using?"":id;done(false)},using?"":"go"):button(buyText(PRICE[kind]),buy(PRICE[kind],()=>{d.owns.push(key);d[kind]=id}),"go",cfg.coins()<PRICE[kind]),
own&&sell(key,sellFor(kind),()=>{d.owns=d.owns.filter(o=>o!==key);if(d[kind]===id)d[kind]=""}))}
function character(id){const d=data(),own=!id||d.chars.includes(id),using=active()===id,keys=cfg.keys,now=cfg.stageKey(),name=id?CHARS[id].name:cfg.baseName,names=keys.map((k,i)=>id?CHARS[id].names[CH_KEYS.indexOf(k)]:cfg.baseStageNames[i]),art=(k,size)=>id?charArt(id,k,size):cfg.baseArt(k,size);
const det=h("details"),grid=h("div");grid.style.cssText="display:grid;grid-template-columns:repeat(3,1fr);gap:8px";det.append(h("summary",`See all ${keys.length} evolutions`),grid);keys.forEach((k,i)=>{const c=h("div");const a=art(k,76);a.style.cssText+=";max-width:100%;height:auto";c.append(a,h("small",names[i]));grid.append(c)});
const c=card(pic(art(now,104)),h("b",name),h("div",`Now: ${names[keys.indexOf(now)]}`),
button(using?"✓ In use":own?"Use this one":buyText(PRICE.char),own?()=>{d.char=id||"";done(false)}:buy(PRICE.char,()=>{d.chars.push(id);d.char=id}),using?"":"go",using||(!own&&cfg.coins()<PRICE.char)),
own&&id&&sell("char-"+id,sellFor("char"),()=>{d.chars=d.chars.filter(o=>o!==id);if(d.char===id)d.char=""}),det);if(using)c.style.borderWidth="3px";return c}
function potion(){const d=data();return card(h("div","🧪"),h("b",`Defense potion · you have ${d.potions}`),h("p",cfg.potionText),
button(buyText(PRICE.potion),buy(PRICE.potion,()=>{d.potions++;d.potionOn=true}),"go",cfg.coins()<PRICE.potion),
d.potions>0&&button(d.potionOn?"✓ Equipped · tap to unequip":"Equip",()=>{d.potionOn=!d.potionOn;done(false)}),
d.potions>0&&sell("potion",sellFor("potion"),()=>{d.potions--}))}
function page(){return[h("h2",`🛒 Shop · ${cfg.coins()} 🪙`),h("p",`${cfg.earnText} Selling gives back half the price.`),
h("h2","🧪 Potions"),potion(),h("h2","🎭 Characters"),character(null),...IDS.map(character),
h("h2","🐾 Pets"),...Object.entries(PETS).map(([id,p])=>item("pet",id,p[0],svgEl(p[1],64,p[0],"0 0 40 40"))),
h("h2","🖼️ Scenes"),...Object.entries(SCENES).map(([id,p])=>item("scene",id,p[0],svgEl(p[1],96,p[0])))]}
/* spends one potion if it is equipped */
function shield(){const d=data();if(!d.potionOn||!(d.potions>0))return false;d.potions--;cfg.save();const n=h("div","🧪 Potion used: your progress is safe","shopnote");document.body.append(n);setTimeout(()=>n.remove(),2800);return true}
const init=c=>{cfg=c;const s=h("style");s.textContent=".shopnote{position:fixed;left:50%;top:14px;transform:translateX(-50%);z-index:99;background:#14603f;color:#fff;font-weight:700;border-radius:20px;padding:9px 16px;width:max-content;max-width:92vw}";document.head.append(s)};
return{init,page,decorate,active,nameOf,charArt,shield,count:()=>cfg.coins()}})();
