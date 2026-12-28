/* RENAI GVTL Identity Studio V1.1 — precision controls, smooth editing and side-aware navigation. */
(()=>{'use strict';
const $=id=>document.getElementById(id);
const style=document.createElement('link');style.rel='stylesheet';style.href='./css/v1.1-performance.css?v=1.1';document.head.appendChild(style);

/* Add tactile one-step controls to every range slider, including dynamically-created sliders. */
function enhanceRange(input){
 if(!input||input.dataset.renaiStepper==='1'||input.type!=='range')return;
 input.dataset.renaiStepper='1';
 const wrap=document.createElement('div');wrap.className='renai-range-control';
 const minus=document.createElement('button'),plus=document.createElement('button');
 minus.type=plus.type='button';minus.className=plus.className='renai-range-step';
 minus.textContent='−';plus.textContent='+';
 minus.setAttribute('aria-label','Kurangi satu langkah');plus.setAttribute('aria-label','Tambah satu langkah');
 minus.title='Kurangi satu langkah';plus.title='Tambah satu langkah';
 input.parentNode.insertBefore(wrap,input);wrap.append(minus,input,plus);
 const decimals=n=>{const s=String(n);return s.includes('.')?s.split('.')[1].length:0;};
 const stepOf=()=>{const st=input.getAttribute('step');return !st||st==='any'?1:Math.max(Number(st)||1,0.000001);};
 const move=delta=>{
  const step=stepOf(),precision=Math.min(5,Math.max(decimals(step),decimals(input.min),decimals(input.max)));
  const min=Number(input.min||0),max=Number(input.max||100);
  const next=Math.min(max,Math.max(min,Number((Number(input.value)+delta*step).toFixed(precision))));
  if(next===Number(input.value))return;
  input.value=String(next);input.dispatchEvent(new Event('input',{bubbles:true}));input.dispatchEvent(new Event('change',{bubbles:true}));
  minus.disabled=next<=min;plus.disabled=next>=max;
 };
 minus.addEventListener('click',()=>move(-1));plus.addEventListener('click',()=>move(1));
 input.addEventListener('input',()=>{minus.disabled=Number(input.value)<=Number(input.min||0);plus.disabled=Number(input.value)>=Number(input.max||100);});
 minus.disabled=Number(input.value)<=Number(input.min||0);plus.disabled=Number(input.value)>=Number(input.max||100);
}
document.querySelectorAll('input[type="range"]').forEach(enhanceRange);
const sliderObserver=new MutationObserver(records=>records.forEach(r=>r.addedNodes.forEach(node=>{
 if(node.nodeType!==1)return;if(node.matches?.('input[type="range"]'))enhanceRange(node);node.querySelectorAll?.('input[type="range"]').forEach(enhanceRange);
})));
sliderObserver.observe(document.body,{childList:true,subtree:true});

/* Side-aware preview: the object picker and side-specific controls follow the visible card. */
const sideTools=document.getElementById('renaiSideContext');
let activeSide=document.getElementById('backCard')?.classList.contains('hidden')===false?'back':'front';
const sideState=sideTools?.querySelector('.renai-side-state');
const sideAction=sideTools?.querySelector('.renai-side-action');
function routeToAppearance(){const nav=document.querySelector('.editor-nav [data-page="appearance"]');if(nav)nav.click();else document.querySelector('.editor-page[data-page="appearance"]')?.classList.add('active');
 const target=$('layoutTarget'),grid=$('renaiObjectGrid'),key=activeSide==='back'?'back-head':'identity';
 if(target){target.value=key;target.dispatchEvent(new Event('change',{bubbles:true}));}
 const pick=grid?.querySelector(`[data-object="${key}"]`);if(pick)pick.click();
 document.querySelector('.editor-page[data-page="appearance"]')?.scrollIntoView({behavior:'smooth',block:'start'});
}
sideAction?.addEventListener('click',routeToAppearance);
function applySide(side){
 activeSide=side==='back'?'back':'front';document.documentElement.dataset.activeCardSide=activeSide;
 if(sideState)sideState.textContent='MODE EDIT: '+(activeSide==='back'?'BELAKANG':'DEPAN');
 const grid=$('renaiObjectGrid');
 grid?.querySelectorAll('[data-object]').forEach(btn=>{
  const isBack=btn.dataset.object.startsWith('back-');
  const visible=activeSide==='back'?isBack:!isBack;
  btn.hidden=!visible;btn.style.display=visible?'':'none';btn.setAttribute('aria-hidden',String(!visible));
 });
 const sideFields={
  front:['frontFontScale','frontFontBrightness','frontBgBrightness','ownerNameFontScale'],
  back:['backFontScale','backFontBrightness','backBgBrightness']
 };
 Object.entries(sideFields).forEach(([key,ids])=>ids.forEach(id=>{
  const el=$(id),field=el?.closest('.field');if(field)field.hidden=key!==activeSide;
 }));
 const target=$('layoutTarget'),key=activeSide==='back'?'back-head':'identity';
 if(target&&[...target.options].some(o=>o.value===key))target.value=key;
 const defaultButton=grid?.querySelector(`[data-object="${key}"]`);
 if(defaultButton&&document.querySelector('.editor-page[data-page="appearance"]')?.classList.contains('active'))defaultButton.click();
}
document.getElementById('frontTab')?.addEventListener('click',()=>applySide('front'));
document.getElementById('backTab')?.addEventListener('click',()=>applySide('back'));
applySide(activeSide);

/* One-pixel keyboard movement for precise placement; Shift moves by 10 px. */
document.addEventListener('keydown',e=>{
 const el=document.querySelector('.v14-selected');if(!el||!el.isConnected||e.altKey||e.ctrlKey||e.metaKey)return;
 if(['INPUT','TEXTAREA','SELECT'].includes(document.activeElement?.tagName)||document.activeElement?.isContentEditable)return;
 const delta=e.shiftKey?10:1;let dx=0,dy=0;
 if(e.key==='ArrowLeft')dx=-delta;else if(e.key==='ArrowRight')dx=delta;else if(e.key==='ArrowUp')dy=-delta;else if(e.key==='ArrowDown')dy=delta;else return;
 e.preventDefault();let v={};try{v=JSON.parse(el.dataset.v14||'{}')}catch(_){}
 v.x=(Number(v.x)||0)+dx;v.y=(Number(v.y)||0)+dy;el.dataset.v14=JSON.stringify(v);el.style.translate=`${v.x}px ${v.y}px`;
 const x=$('v14X'),y=$('v14Y');if(x)x.value=v.x;if(y)y.value=v.y;
 clearTimeout(window.__renaiNudgeHistoryTimer);window.__renaiNudgeHistoryTimer=setTimeout(()=>{document.getElementById('v14Save')?.click();},500);
});

/* Quick alignment actions use the selected element's real geometry, then save as one edit. */
function addAlignmentTools(){
 const x=$('v14X');if(!x||$('renaiAlignmentTools'))return;
 const section=x.closest('.v14-section')||x.parentElement.parentElement;
 const tools=document.createElement('div');tools.id='renaiAlignmentTools';tools.className='renai-align-tools';
 tools.innerHTML='<span>Perataan cepat</span><button type="button" data-align="x">TENGAH HORIZONTAL</button><button type="button" data-align="y">TENGAH VERTIKAL</button>';
 section.appendChild(tools);
 tools.addEventListener('click',e=>{
  const b=e.target.closest('[data-align]'),el=document.querySelector('.v14-selected');if(!b||!el)return;
  const card=el.closest('.card');if(!card)return;
  const cr=card.getBoundingClientRect(),er=el.getBoundingClientRect();
  let v={};try{v=JSON.parse(el.dataset.v14||'{}')}catch(_){}
  if(b.dataset.align==='x')v.x=(Number(v.x)||0)+(cr.left+cr.width/2-(er.left+er.width/2))*card.clientWidth/Math.max(1,cr.width);
  else v.y=(Number(v.y)||0)+(cr.top+cr.height/2-(er.top+er.height/2))*card.clientHeight/Math.max(1,cr.height);
  v.x=Math.round(v.x||0);v.y=Math.round(v.y||0);el.dataset.v14=JSON.stringify(v);el.style.translate=`${v.x}px ${v.y}px`;
  if($('v14X'))$('v14X').value=v.x;if($('v14Y'))$('v14Y').value=v.y;
  document.getElementById('v14Save')?.click();
 });
}
addAlignmentTools();
window.addEventListener('load',addAlignmentTools,{once:true});
window.RENAI_V11_PERFORMANCE=true;
})();