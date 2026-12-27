
/* joins the shared shop to a journey companion (six stages) */
const JKEYS=["egg","baby","young","adult","armored","golden"];
function journeyShop(cfg,o){const names=cfg.stages.map(s=>s[1]),stageNow=()=>Journey.where(cfg,o.points()).n;
Shop.init({data:o.data,save:o.save,coins:()=>Math.max(0,Math.floor(o.points()/5)-(o.data().spent||0)),spend:n=>{const d=o.data();d.spent=(d.spent||0)+n},
keys:JKEYS,stageKey:()=>JKEYS[stageNow()],baseName:names[0],baseStageNames:names,baseArt:(k,size)=>{const v=Journey.draw(JKEYS.indexOf(k),0,cfg.hue);v.setAttribute("width",size);v.setAttribute("height",size);v.style.cssText="width:"+size+"px;height:"+size+"px";return v},
redraw:o.redraw,sound:o.sound,earnText:"You earn 1 coin for every 5 XP.",potionText:o.potionText});
Journey.setSkin({art:n=>{const id=Shop.active();if(!id)return null;const v=Shop.charArt(id,JKEYS[n],112);v.setAttribute("class","pet");return Shop.decorate(v)},decorate:v=>Shop.decorate(v),name:n=>Shop.nameOf(JKEYS[n])})}
