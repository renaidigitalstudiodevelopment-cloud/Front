/* Kartu terkunci: pratinjau, PNG/JPG, dan cetak digambar oleh satu fungsi yang sama. */
(()=>{
let W=1579,H=996;const $=id=>document.getElementById(id),front=$('frontCard'),back=$('backCard');
if(!front||!back)return;
const v=id=>($(id)?.value||'').trim();
const SANS='Roboto,Inter,Arial,sans-serif',SERIF='"Noto Serif",Georgia,serif',DEF={c:'#f2c164',i:'#fff'};let GOLD=DEF.c,WHITE=DEF.i,V=false;
const cache={};
const BASE='renai-kartu-layout-v1',TKEY='renai-kartu-template';
const TPL={'01':['Executive Signature','classic','rounded'],'02':['Corporate Tech','right','square','#062a2c','#0b4a4c','#4fe0d0'],
'03':['Royal Violet','classic','circle','#180a2e','#43206e','#d3a8ff'],'04':['Green Holdings','big','rounded','#06210f','#11492a','#8be0a4'],
'05':['Ivory Minimal','right','rounded','#fbf7ee','#eadfc6','#8a6a22','#1d1a14'],'06':['Blue Authority','classic','hex','#07152f','#123a78','#8fc3ff'],
'07':['Copper Vertikal','vert','circle','#1c0d07','#5a2a14','#f0a878'],'08':['Graphite Vertikal','vert','square','#0d0e10','#33373d','#e4e7ec'],
'09':['Crimson Portrait','big','square','#22060b','#63101f','#ffb3a8'],'10':['Silver Vertikal','vert','hex','#e9ecf0','#b9c0c9','#2b4a70','#10151c'],
b1:['Bank · Obsidian','bank','','#050506','#26262b','#e2c178'],b2:['Bank · Royal Blue','bank','','#041238','#1647a8','#dbe6ff'],
b3:['Bank · Emerald','bank','','#032219','#0f6b4f','#d7e8df'],b4:['Bank · Ivory','bank','','#f7f1e3','#dcc99c','#80601d','#201a10']};
let tpl='01',shape='';let CARD={};try{CARD=JSON.parse(localStorage.getItem('renai-card-colors')||'{}')}catch(_){}try{const t=JSON.parse(localStorage.getItem(TKEY)||'{}');if(TPL[t.tpl]){tpl=t.tpl;shape=t.shape||''}}catch(_){}
const bank={lcBankName:'NAMA BANK CONTOH',lcBankNo:'0000',lcBankHolder:'NAMA PEMEGANG',lcBankExp:'12/30'};
for(const[id,d]of Object.entries(bank)){const i=document.createElement('input');i.type='hidden';i.id=id;i.value=localStorage.getItem(id)||d;i.addEventListener('input',()=>localStorage.setItem(id,i.value));document.body.appendChild(i)}
const keyOf=t=>t==='01'?BASE:BASE+'-'+t;let KEY=keyOf(tpl);
const POS={right:{front:{photo:[1340,458],siglabel:[1340,682],sign:[1340,760,.85],exec:[310,306],name:[605,407],role:[410,508],phone:[266,641],birth:[628,633],status:[974,642],side:[745,787]}},
big:{front:{photo:[285,470,1.25],siglabel:[318,730],sign:[380,805,.8],exec:[700,306],name:[998,407,.97],role:[800,508]}},
vert:{front:{logo:[498,120],company:[498,235],tagline:[498,300],seal:[880,120,.8],photo:[498,575,1.3],exec:[498,850],name:[498,930,.9],role:[498,1020],id:[498,1085,1.2],phone:[175,1180,.9],birth:[498,1180,.9],status:[820,1180,.9],siglabel:[498,1260],sign:[498,1330,.8],side:[498,1440,.75],footer:[498,1520],series:[498,1550,.8]},
back:{logo:[498,100],title:[498,200],company:[498,250],id:[498,310],address:[498,420,.85],phone:[270,570,.8],cphone:[730,570,.8],email:[270,690,.75],cemail:[730,690,.75],status:[270,810,.8],valid:[730,810,.75],qr:[498,1040],card:[498,1270],note:[498,1350,.8],series:[498,1500]}}};
function shapePath(c,k,x,y,w,h){c.beginPath();if(k==='circle')c.ellipse(x+w/2,y+h/2,w/2,w/2,0,0,7);else if(k==='square')c.rect(x,y+(h-w)/2,w,w);else if(k==='hex'){[[.5,0],[1,.25],[1,.75],[.5,1],[0,.75],[0,.25]].forEach(([a,b],i)=>c[i?'lineTo':'moveTo'](x+a*w,y+b*h));c.closePath()}else c.roundRect(x,y,w,h,30)}
function masked(c,i,box,dst,path){const k=c.getTransform().a||1,[x,y,w,h]=box,o=document.createElement('canvas');o.width=Math.max(1,Math.round(w*k));o.height=Math.max(1,Math.round(h*k));
 const g=o.getContext('2d',{willReadFrequently:true});g.scale(o.width/w,o.height/h);g.translate(-x,-y);g.drawImage(i,...dst);g.globalCompositeOperation='destination-in';g.fillStyle='#000';path(g);g.fill();c.drawImage(o,x,y,w,h)}
function photo(c){const k=shape||TPL[tpl][2],[x,y,w,h]=[137,281,258,355],i=img(src('portrait'));
 if(tpl==='01'&&k!=='rounded'){c.fillStyle='#08080a';c.fillRect(x-14,y-14,w+28,h+28)}
 shapePath(c,k,x,y,w,h);c.fillStyle='#262b35';c.fill();if(i){const b=k==='circle'||k==='square'?[x,y+(h-w)/2,w,w]:[x,y,w,h],r=Math.max(b[2]/i.naturalWidth,b[3]/i.naturalHeight);masked(c,i,[x,y,w,h],[b[0]+(b[2]-i.naturalWidth*r)/2,b[1]+(b[3]-i.naturalHeight*r)/2,i.naturalWidth*r,i.naturalHeight*r],g=>shapePath(g,k,x,y,w,h))}
 if(tpl!=='01'||k!=='rounded'){shapePath(c,k,x,y,w,h);c.strokeStyle=GOLD;c.lineWidth=6;c.stroke()}}
function themed(c){const[,,,a,b]=TPL[tpl],g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(0,0,W,H);
 c.strokeStyle=GOLD;c.globalAlpha=.18;c.lineWidth=3;for(let i=0;i<7;i++){c.beginPath();c.arc(W,0,220+i*70,0,7);c.stroke()}c.globalAlpha=1;c.lineWidth=8;c.strokeRect(14,14,W-28,H-28)}
function sticker(c,o){if(o.st==='img'){const i=img(o.data);if(i){const r=220/Math.max(i.naturalWidth,i.naturalHeight);c.drawImage(i,-i.naturalWidth*r/2,-i.naturalHeight*r/2,i.naturalWidth*r,i.naturalHeight*r)}return}
 const col=o.color||GOLD;c.fillStyle='rgba(0,0,0,.65)';c.strokeStyle=col;c.lineWidth=6;c.beginPath();c.roundRect(-140,-45,280,90,45);c.fill();c.stroke();txt(c,o.st,0,11,250,30,{color:col,weight:800,align:'center'})}
let L={front:{},back:{}};try{L=Object.assign(L,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(_){}
let cur={},ITEMS={},unlocked=false,sel=null,undo=[],redo=[],FS=1;
const conf=(s,id)=>L[s][id]||(L[s][id]={x:0,y:0,s:100,f:100});
function img(src){if(!src)return null;let i=cache[src];if(!i){i=cache[src]=new Image();i.onload=()=>{last=''};i.src=src}return i.complete&&i.naturalWidth?i:null}
const src=id=>{const e=$(id);const s=e?.getAttribute('src');return s&&!e.classList.contains('hidden')?s:''};
function txt(c,t,x,y,max,size,{color=WHITE,weight=400,font=SANS,align='left',space=0,style=''}={}){
 if(!t)return;if(V&&cur.cx!=null){align='center';x=cur.cx}size*=FS*(cur.f||100)/100;color=cur.color||color;c.fillStyle=color;c.textAlign=align;c.letterSpacing=space+'px';
 do{c.font=`${style} ${weight} ${size}px ${font}`}while(c.measureText(t).width>max&&--size>12);
 c.fillText(t,x,y,max)}
function wrap(c,t,max,size,weight,font,lines){
 for(;;size--){c.font=`${weight} ${size}px ${font}`;c.letterSpacing='0px';const out=[''];
  for(const w of t.split(/\s+/)){const k=(out.at(-1)+' '+w).trim();if(c.measureText(k).width>max&&out.at(-1))out.push(w);else out[out.length-1]=k}
  if(out.length<=lines||size<=14)return{out,size}}}
function block(c,t,x,y,max,size,lh,lines,o={}){if(!t)return;size*=FS*(cur.f||100)/100;if(V)max=Math.min(max,1100);if(V)max=Math.min(max,1100);const r=wrap(c,t,max,size,o.weight||400,o.font||SANS,lines);r.out.forEach((l,i)=>txt(c,l,x,y+i*lh*(cur.f||100)/100,max,r.size/(FS*(cur.f||100)/100),o))}
function pic(c,i,x,y,w,h,r,cover){if(!i)return false;
 const s=(cover?Math.max:Math.min)(w/i.naturalWidth,h/i.naturalHeight),dw=i.naturalWidth*s,dh=i.naturalHeight*s;
 masked(c,i,[x,y,w,h],[x+(w-dw)/2,y+(h-dh)/2,dw,dh],g=>{g.beginPath();g.roundRect(x,y,w,h,r)});return true}
function qrCanvas(url){if(!url||!window.QRCode)return null;if(qrCanvas.u!==url){const d=document.createElement('div');new QRCode(d,{text:url,width:440,height:440,correctLevel:QRCode.CorrectLevel.M});qrCanvas.u=url;qrCanvas.c=d.querySelector('canvas')}return qrCanvas.c}
let exporting=false;
function draw(cv,side,width=W,marks=false){
 const T0=TPL[tpl],kind=T0[1];V=kind==='vert';W=V?996:1579;H=V?1579:996;{const a=$('accentColor')?.value;GOLD=a&&a.toLowerCase()!=='#c4a879'?a:T0[5]||DEF.c}WHITE=T0[6]||DEF.i;if(V&&width>H*0)width=Math.round(width*W/H);
 if(CARD.accent)GOLD=CARD.accent;if(CARD.text)WHITE=CARD.text;
 cv.width=width;cv.height=Math.round(width*H/W);const c=cv.getContext('2d',{willReadFrequently:!marks});c.scale(width/W,cv.height/H);
 const custom=($(side+'Card').dataset.renaiBaseBackground||'').match(/^url\("(data:[^"]+)"\)$/);
 const bg=tpl!=='01'&&!custom?null:img(custom?custom[1]:`./assets/backgrounds/${side}-default.png`);if(CARD.bg){c.fillStyle=CARD.bg;c.fillRect(0,0,W,H)}else if(bg)c.drawImage(bg,0,0,W,H);else if(tpl==='01'){c.fillStyle='#050506';c.fillRect(0,0,W,H)}else themed(c);
 if(custom&&!CARD.bg){const d=(100-(Number(v(side+'BgBrightness'))||100))/100*.72;c.fillStyle=`rgba(0,0,0,${d})`;c.fillRect(0,0,W,H)}
 const gold={color:GOLD},bold={weight:700},list={},glob=(Number(v(side+'FontScale'))||100)/100,light=Number(v(side+'FontBrightness'))||100;
 const item=(id,name,box,field,fn)=>{list[id]={name,box,field,fn}};
 const T=(k,d)=>cur.label??d;
 if(side==='front'){
  item('logo','Logo',[96, 46, 146, 148],'',()=>{pic(c,img(src('logoImage')),96,46,146,148,26)});
  item('company','Nama perusahaan',[277, 52, 800, 66],'companyNameInput',()=>{txt(c,v('companyNameInput'),277,105,800,61,{...gold,...bold})});
  item('tagline','Tagline',[278, 134, 800, 42],'companyTaglineInput',()=>{txt(c,v('companyTaglineInput'),278,165,800,35,{space:2})});
  item('seal','Emblem',[1158, 73, 126, 126],'',()=>{pic(c,img(src('sealImage')),1158,73,126,126,63)});
  item('id','Nomor ID',[1323, 120, 190, 36],'idInput',()=>{txt(c,v('idInput'),1418,146,170,24,{...gold,...bold,align:'center'})});
  item('photo','Foto',[137, 281, 258, 355],'',()=>{photo(c)});
  item('exec','Label Executive Identity',[460, 288, 420, 36],'',()=>{txt(c,T('exec','EXECUTIVE IDENTITY'),460,315,600,29,{...gold,space:4})});
  item('name','Nama lengkap',[460, 352, 1010, 110],'nameInput',()=>{{const k=(Number(v('ownerNameFontScale'))||100)/100;block(c,v('nameInput'),460,395,1010,48*k,54*k,2,{weight:700,font:SERIF})}});
  item('role','Jabatan',[460, 488, 620, 40],'roleInput',()=>{txt(c,v('roleInput').toUpperCase(),460,521,620,37,{...gold,...bold,space:3})});
  item('phone','Telepon pribadi',[461, 596, 330, 90],'personalPhone',()=>{{txt(c,T('phone','TELEPON PRIBADI'),461,624,330,30,{...gold,...bold});txt(c,v('personalPhone'),466,676,330,32,bold)}});
  item('birth','Tanggal lahir',[833, 588, 310, 90],'birthDateInput',()=>{{txt(c,T('birth','TANGGAL LAHIR'),833,615,310,30,{...gold,...bold});txt(c,v('birthDateInput'),841,666,300,32,bold)}});
  item('status','Status',[1184, 598, 300, 88],'statusInput',()=>{{txt(c,T('status','STATUS'),1185,625,280,30,{...gold,...bold});txt(c,v('statusInput'),1184,676,310,35,bold)}});
  item('siglabel','Label tanda tangan',[168, 668, 300, 28],'',()=>{txt(c,T('siglabel','TYPED SIGNATURE'),168,689,400,24,{...gold,space:2})});
  item('sign','Tanda tangan',[170, 705, 420, 110],'signatureTextInput',()=>{{if(!pic(c,img(src('signatureImage')),170,705,420,115,0))txt(c,v('signatureTextInput'),185,775,450,70,{...gold,font:'"Dancing Script",cursive'})}});
  item('side','Nama besar',[1020, 722, 330, 130],'sideNameInput',()=>{{const n=v('sideNameInput').toUpperCase().split(/\s+/),o={...gold,weight:800,style:'italic',align:'center'};n.length>1?[n[0],n.slice(1).join(' ')].forEach((t,i)=>txt(c,t,1182,776+i*66,330,66,{...o})):txt(c,n[0],1182,808,330,66,o)}});
  item('footer','Footer',[58, 896, 620, 28],'companyFooterInput',()=>{txt(c,v('companyFooterInput').toUpperCase(),58,917,620,18,{...gold,...bold,space:3})});
  item('series','Seri kartu',[1011, 894, 520, 30],'companySeriesInput',()=>{txt(c,v('companySeriesInput'),1531,917,520,21,{...gold,...bold,align:'right',space:1})});
 }else{
  item('logo','Logo',[176, 45, 94, 100],'',()=>{pic(c,img(src('logoImage')),176,45,94,100,16)});
  item('title','Judul',[333, 48, 560, 44],'',()=>{txt(c,T('title','CORPORATE IDENTITY'),333,85,800,43,{...gold,...bold,space:4})});
  item('company','Nama perusahaan',[333, 101, 600, 32],'companyNameInput',()=>{txt(c,v('companyNameInput'),333,126,800,26,{space:1})});
  item('id','Nomor ID',[1198, 72, 260, 40],'idInput',()=>{txt(c,v('idInput'),1328,100,240,27,{...gold,align:'center',space:2})});
  item('address','Alamat',[101, 190, 1085, 145],'addressInput',()=>{{txt(c,T('address','ALAMAT PERUSAHAAN'),101,220,540,33,{...gold,space:1});block(c,v('addressInput'),101,281,1085,34,46,2,bold)}});
  item('phone','Telepon pribadi',[101, 366, 590, 100],'personalPhone',()=>{{txt(c,T('phone','TELEPON PRIBADI'),101,396,540,33,{...gold,space:1});txt(c,v('personalPhone'),101,455,590,35,bold)}});
  item('cphone','Telepon perusahaan',[718, 366, 560, 100],'companyPhone',()=>{{txt(c,T('cphone','TELEPON PERUSAHAAN'),718,396,540,33,{...gold,space:1});txt(c,v('companyPhone'),718,455,560,35,bold)}});
  item('email','Email pribadi',[101, 508, 590, 100],'personalEmail',()=>{{txt(c,T('email','EMAIL PRIBADI'),101,538,540,33,{...gold,space:1});txt(c,v('personalEmail'),101,597,590,35,bold)}});
  item('cemail','Email perusahaan',[718, 508, 560, 100],'companyEmail',()=>{{txt(c,T('cemail','EMAIL PERUSAHAAN'),718,538,540,33,{...gold,space:1});txt(c,v('companyEmail'),718,597,560,35,bold)}});
  item('status','Status',[101, 650, 590, 100],'statusInput',()=>{{txt(c,T('status','STATUS PERUSAHAAN'),101,680,540,33,{...gold,space:1});txt(c,v('statusInput'),101,739,590,35,bold)}});
  item('valid','Masa berlaku',[718, 650, 570, 100],'',()=>{{txt(c,T('valid','MASA BERLAKU'),718,680,540,33,{...gold,space:1});txt(c,[v('startDate'),v('endDate')].filter(Boolean).join(' – '),718,740,560,35,bold)}});
  item('qr','Kode QR',[1240, 284, 250, 330],'urlInput',()=>{{const q=qrCanvas(v('urlInput'));if(!q&&exporting)return;c.fillStyle='#fff';c.beginPath();c.roundRect(1262,284,204,204,12);c.fill();if(q)c.drawImage(q,1274,296,180,180);else ['MASUKKAN URL','COMPANY PROFILE'].forEach((t,i)=>txt(c,t,1364,378+i*28,180,19,{color:'#222',...bold,align:'center'}));['SCAN COMPANY','PROFILE'].forEach((t,i)=>txt(c,t,1364,551+i*33,250,29,{...gold,align:'center',space:1}))}});
  item('card','Judul catatan',[117, 808, 520, 32],'',()=>{txt(c,T('card','KARTU IDENTITAS PERUSAHAAN'),117,834,700,26,{...gold,...bold,space:2})});
  item('note','Catatan pengembalian',[117, 856, 1150, 70],'returnNoteInput',()=>{block(c,v('returnNoteInput'),117,881,1340,28,35,2)});
  item('series','Seri kartu',[1000, 920, 530, 36],'companySeriesInput',()=>{txt(c,v('companySeriesInput'),1265,946,540,23,{...gold,...bold,align:'center',space:1})});
 }
 if(kind==='bank'){for(const k in list)delete list[k];
  if(side==='front'){
   item('bankname','Nama bank',[100,90,900,80],'lcBankName',()=>txt(c,v('lcBankName'),100,150,900,56,{color:GOLD,weight:800}));
   item('chip','Chip',[110,330,190,140],'',()=>{c.fillStyle='#d9b45a';c.beginPath();c.roundRect(110,330,190,140,24);c.fill();c.strokeStyle='#6d5320';c.lineWidth=4;c.strokeRect(160,330,90,140);c.strokeRect(110,375,190,50)});
   item('number','4 digit terakhir',[110,545,1100,100],'lcBankNo',()=>txt(c,'••••  ••••  ••••  '+v('lcBankNo').replace(/\D/g,'').slice(-4),110,620,1200,82,{weight:600,space:4}));
   item('holder','Nama pemegang',[110,760,800,120],'lcBankHolder',()=>{txt(c,'CARD HOLDER',110,790,400,26,{color:GOLD});txt(c,v('lcBankHolder').toUpperCase(),110,855,800,48,{weight:700})});
   item('expiry','Berlaku sampai',[1000,760,250,120],'lcBankExp',()=>{txt(c,'VALID THRU',1000,790,250,26,{color:GOLD});txt(c,v('lcBankExp'),1000,855,250,48,{weight:700})});
   item('logo','Logo',[1330,80,160,160],'',()=>pic(c,img(src('logoImage')),1330,80,160,160,20));
  }else{
   item('stripe','Pita',[0,110,1579,170],'',()=>{c.fillStyle='#0a0a0a';c.fillRect(0,110,1579,170)});
   item('signpanel','Panel tanda tangan',[110,380,900,120],'lcBankHolder',()=>{c.fillStyle='#f4f4f0';c.fillRect(110,380,900,120);txt(c,v('lcBankHolder'),140,462,840,60,{color:'#222',font:'cursive'})});
   item('note','Catatan',[110,620,1350,60],'',()=>txt(c,T('note','DESAIN DEKORATIF · BUKAN ALAT PEMBAYARAN'),110,665,1350,36,{color:GOLD,weight:700}));
  }}
 ITEMS[side]=list;
 const P=(POS[kind]||{})[side]||{};for(const k in list){const[x,y,w,h]=list[k].box,m=P[k];list[k].home=m?[m[0],m[1],m[2]||1]:[x+w/2,y+h/2,1]}
 const paint=(id,base)=>{const it=list[base];if(!it)return;const o=conf(side,id);if(o.hide)return;cur={...o,cx:it.box[0]+it.box[2]/2};const[x,y,w,h]=it.box,mx=x+w/2,my=y+h/2,[hx,hy,hs]=it.home;
  c.save();c.translate(hx+cur.x,hy+cur.y);c.scale(hs*cur.s/100,hs*cur.s/100);c.translate(-mx,-my);FS=glob;c.filter=`brightness(${light}%)`;it.fn();
  if(marks&&unlocked){c.filter='none';c.setLineDash(id===sel?[]:[8,8]);c.lineWidth=id===sel?7:2;c.strokeStyle=id===sel?'#35d0ff':'rgba(255,255,255,.35)';c.strokeRect(x,y,w,h)}
  c.restore();FS=1;cur={}};
 Object.keys(list).forEach(id=>paint(id,id));
 Object.entries(L[side]).forEach(([id,o])=>{if(o.of)paint(id,o.of)});
 Object.entries(L[side]).forEach(([id,o])=>{if(!o.st)return;list[id]={name:'Stiker '+(o.st==='img'?'gambar':o.st),box:[-140,-70,280,140],home:[W/2,H/2,1]};if(o.hide)return;cur={};c.save();c.translate(W/2+o.x,H/2+o.y);c.scale(o.s/100,o.s/100);sticker(c,o);
  if(marks&&unlocked){c.strokeStyle=id===sel?'#35d0ff':'#8888';c.lineWidth=5;c.strokeRect(-140,-70,280,140)}c.restore()});
 return cv}
const view=document.createElement('canvas');view.id='lcView';view.setAttribute('aria-label','Pratinjau kartu');front.parentNode.insertBefore(view,front);
let last='';
const side=()=>front.classList.contains('hidden')?'back':'front';
function refresh(){const key=tpl+shape+JSON.stringify(CARD)+side()+[...document.querySelectorAll('.editor-pages input:not([type=file]),.editor-pages textarea')].map(e=>e.value).join('|')+['logoImage','sealImage','portrait','signatureImage'].map(src).join('').length+JSON.stringify([L,unlocked,sel])+(($(side()+'Card').dataset.renaiBaseBackground)||'').length;
 if(key!==last){last=key;draw(view,side(),W,true);sync()}}

setInterval(refresh,300);document.fonts?.ready.then(()=>{last=''});
async function loaded(s){await ready();draw(document.createElement('canvas'),s,400);await Promise.all(Object.values(cache).map(i=>i.decode().catch(()=>{})));
 const gagal=['logoImage','sealImage','portrait','signatureImage'].map(src).filter(u=>u&&!img(u));if(gagal.length){alert('Ada gambar yang belum bisa dimuat. Coba unggah ulang dengan ukuran lebih kecil.');throw new Error('gambar gagal dimuat')}}
async function save(s,type){await loaded(s);exporting=true;const w=Number($('v14Resolution')?.value)||3840,cv=draw(document.createElement('canvas'),s,w);exporting=false;
 cv.toBlob(b=>{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=`RENAI-${tpl}-${s==='front'?'depan':'belakang'}.${type==='image/png'?'png':'jpg'}`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)},type,.95)}
const ready=()=>Promise.all(['front','back'].map(s=>{const u=`./assets/backgrounds/${s}-default.png`;img(u);return cache[u].decode().catch(()=>{})}));ready();
async function print(){await loaded('front');await loaded('back');let box=$('lcPrint');if(!box){box=document.createElement('div');box.id='lcPrint';document.body.appendChild(box)}
 const vert=TPL[tpl][1]==='vert',a4=$('printPaperMode')?.value==='a4';let page=$('lcPage');if(!page){page=document.createElement('style');page.id='lcPage';document.head.appendChild(page)}
 page.textContent=`@media print{@page{size:${a4?'A4':vert?'53.98mm 85.6mm':'85.6mm 53.98mm'};margin:0}#lcPrint div{height:${a4?'296mm':vert?'85.6mm':'53.98mm'}}#lcPrint img{width:${vert?'53.98mm':'85.6mm'}!important;height:${vert?'85.6mm':'53.98mm'}!important}}`;
 box.innerHTML='';for(const s of ['front','back']){const d=document.createElement('div'),i=new Image();exporting=true;i.src=draw(document.createElement('canvas'),s,2022).toDataURL('image/png');d.appendChild(i);box.appendChild(d);exporting=false;await i.decode()}
 window.print()}
const page=document.querySelector('.editor-page[data-page="appearance"]');
const panel=document.createElement('div');panel.id='lcPanel';
panel.innerHTML=`<h3>EDITOR TATA LETAK</h3>
<div class="g2"><button type="button" data-a="lock"></button><button type="button" data-a="zoom">PERBESAR</button></div>
<label>Elemen<select id="lcSel"></select></label>
<label>Isi teks<input id="lcText" type="text"></label>
<label>Judul elemen<input id="lcLabel" type="text" placeholder="bawaan"></label>
<div class="g3"><span></span><button type="button" data-m="0,-5">▲</button><span></span><button type="button" data-m="-5,0">◀</button><button type="button" data-a="center">⟲ posisi</button><button type="button" data-m="5,0">▶</button><span></span><button type="button" data-m="0,5">▼</button><span></span></div>
<label>Ukuran elemen <output id="lcSo"></output><input id="lcS" type="range" min="40" max="220"></label>
<label>Ukuran huruf <output id="lcFo"></output><input id="lcF" type="range" min="50" max="200"></label>
<label>Warna teks<input id="lcC" type="color" value="#ffffff"></label>
<div class="g2"><button type="button" data-a="dup">DUPLIKAT</button><button type="button" data-a="hide"></button><button type="button" data-a="undo">URUNGKAN</button><button type="button" data-a="redo">ULANGI</button><button type="button" data-a="reset">RESET ELEMEN</button><button type="button" data-a="all">RESET SISI INI</button></div>`;
page?.insertBefore(panel,page.children[1]||null);
const esc=v=>String(v).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const q=id=>panel.querySelector('#'+id),base=()=>L[side()][sel]?.of||sel,info=()=>ITEMS[side()]?.[base()];
const store=()=>{try{localStorage.setItem(KEY,JSON.stringify(L))}catch(_){}};
const mark=()=>{undo.push(JSON.stringify(L));if(undo.length>60)undo.shift();redo=[]};
const redraw=()=>{last='';refresh()};
function sync(){const s=side(),list=ITEMS[s];if(!list)return;if(!sel||!(list[sel]||L[s][sel]?.of||L[s][sel]?.st))sel=Object.keys(list)[0];
 const ids=[...Object.keys(list).filter(k=>!L[s][k]?.st),...Object.keys(L[s]).filter(k=>L[s][k].of||L[s][k].st)];
 q('lcSel').innerHTML=ids.map(k=>`<option value="${esc(k)}">${esc(list[k]?.name||(list[L[s][k].of]?.name+' (salinan)'))}${L[s][k]?.hide?' — tersembunyi':''}</option>`).join('');q('lcSel').value=sel;
 const o=conf(s,sel),f=info()?.field;
 if(document.activeElement!==q('lcText'))q('lcText').value=f?v(f):'';q('lcText').disabled=!unlocked||!f;
 if(document.activeElement!==q('lcLabel'))q('lcLabel').value=o.label??'';
 q('lcS').value=o.s;q('lcSo').value=o.s+'%';q('lcF').value=o.f;q('lcFo').value=o.f+'%';q('lcC').value=o.color||'#ffffff';
 panel.querySelector('[data-a=lock]').textContent=unlocked?'🔓 KUNCI TATA LETAK':'🔒 BUKA KUNCI';
 panel.querySelector('[data-a=hide]').textContent=o.hide?'TAMPILKAN':'HAPUS';
 panel.querySelectorAll('select~*,input,[data-m],[data-a]:not([data-a=lock]):not([data-a=zoom])').forEach(e=>{if(e.id!=='lcSel'&&e.id!=='lcText')e.disabled=!unlocked});
 q('lcLabel').disabled=!unlocked||!String(info()?.fn).includes('T(');
 view.style.touchAction=unlocked?'none':'auto'}
panel.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const a=b.dataset.a,s=side();
 if(a==='lock'){unlocked=!unlocked;}else if(a==='zoom')window.renaiZoom(view);
 else if(a==='undo'||a==='redo'){const from=a==='undo'?undo:redo,to=a==='undo'?redo:undo;if(!from.length)return;to.push(JSON.stringify(L));L=JSON.parse(from.pop())}
 else{mark();const o=conf(s,sel);
  if(b.dataset.m){const[x,y]=b.dataset.m.split(',').map(Number);o.x+=x;o.y+=y}
  else if(a==='center'){o.x=o.y=0}else if(a==='hide')o.hide=!o.hide;
  else if(a==='dup'){const id=base()+'_'+Date.now();L[s][id]={...o,of:base(),x:o.x+25,y:o.y+25,hide:false};sel=id}
  else if(a==='reset'){if(o.of){delete L[s][sel]}else delete L[s][sel]}
  else if(a==='all'){L[s]={}}}
 store();redraw()});
q('lcSel').onchange=e=>{sel=e.target.value;redraw()};
q('lcText').oninput=e=>{const el=$(info()?.field);if(!el)return;el.value=e.target.value;el.dispatchEvent(new Event('input',{bubbles:true}))};
q('lcLabel').onchange=e=>{mark();conf(side(),sel).label=e.target.value||undefined;store();redraw()};
for(const[id,k]of[['lcS','s'],['lcF','f'],['lcC','color']]){let fresh=true;q(id).oninput=e=>{if(fresh){mark();fresh=false}conf(side(),sel)[k]=k==='color'?e.target.value:Number(e.target.value);store();redraw()};q(id).onchange=()=>{fresh=true}}
let drag=null;const at=e=>{const r=view.getBoundingClientRect();return[(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]};
view.addEventListener('pointerdown',e=>{if(!unlocked)return;const[px,py]=at(e),s=side();
 const hit=[...Object.keys(ITEMS[s]).filter(k=>!L[s][k]?.st),...Object.keys(L[s]).filter(k=>L[s][k].of||L[s][k].st)].filter(k=>{const o=conf(s,k),it=ITEMS[s][o.of||k];if(!it||o.hide)return false;const[,,w,h]=it.box,[hx,hy,hs]=it.home;return Math.abs(px-(hx+o.x))<=w*hs*o.s/200&&Math.abs(py-(hy+o.y))<=h*hs*o.s/200}).pop();
 if(!hit)return;sel=hit;mark();const o=conf(s,hit);drag={o,dx:o.x-px,dy:o.y-py};view.setPointerCapture(e.pointerId);redraw()});
view.addEventListener('pointermove',e=>{if(!drag)return;const[px,py]=at(e);drag.o.x=Math.round(px+drag.dx);drag.o.y=Math.round(py+drag.dy);redraw()});
for(const t of['pointerup','pointercancel'])view.addEventListener(t,()=>{if(drag){drag=null;store()}});
view.addEventListener('click',()=>{if(!unlocked)window.renaiZoom(view)});
const extra=document.createElement('div');extra.innerHTML=`<h3>STIKER</h3><div class="g2">${['EXECUTIVE','✔ VERIFIED','PRIVATE ACCESS','★ VIP'].map(t=>`<button type="button" data-st="${t}">${t}</button>`).join('')}</div><label>Stiker dari gambar<input id="lcStFile" type="file" accept="image/*"></label>`;panel.appendChild(extra);
const addSticker=o=>{mark();const id='st'+Date.now();L[side()][id]={x:0,y:0,s:100,f:100,...o};sel=id;unlocked=true;store();redraw()};
extra.addEventListener('click',e=>{const t=e.target.closest('[data-st]')?.dataset.st;if(t){e.stopPropagation();addSticker({st:t})}});
q('lcStFile').onchange=e=>{const f=e.target.files[0];if(!f)return;const i=new Image(),u=URL.createObjectURL(f);i.onload=()=>{const r=Math.min(1,400/Math.max(i.width,i.height)),k=document.createElement('canvas');k.width=i.width*r;k.height=i.height*r;k.getContext('2d').drawImage(i,0,0,k.width,k.height);URL.revokeObjectURL(u);addSticker({st:'img',data:k.toDataURL()});e.target.value=''};i.src=u};
const pick=document.createElement('div');pick.id='lcPick';pick.className='lcbox';
pick.innerHTML=`<h3>TEMPLATE KARTU</h3><div class="g2">${Object.entries(TPL).map(([k,t])=>`<button type="button" data-t="${k}" style="background:linear-gradient(135deg,${t[3]||'#111'},${t[4]||'#8a6a22'});color:${t[6]||'#fff'}">${t[0]}</button>`).join('')}</div>
<label>Bentuk foto<select id="lcShape"><option value="">Bawaan template</option><option value="rounded">Sudut bulat</option><option value="square">Persegi</option><option value="circle">Lingkaran</option><option value="hex">Segi enam</option></select></label>
<div id="lcBank"><h3>DATA KARTU BANK (contoh)</h3>${[['lcBankName','Nama bank'],['lcBankNo','4 digit terakhir'],['lcBankHolder','Nama pemegang'],['lcBankExp','Berlaku sampai']].map(([i,n])=>`<label>${n}<input data-b="${i}" value="${$(i).value.replace(/"/g,'&quot;')}"></label>`).join('')}</div>`;
const old=$('renaiV155Templates');if(old){old.parentNode.insertBefore(pick,old);old.style.display='none'}else page?.appendChild(pick);
function apply(t,sh=shape){if(!TPL[t])return;store();tpl=t;shape=sh;KEY=keyOf(t);L={front:{},back:{}};try{Object.assign(L,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(_){}undo=[];redo=[];sel=null;localStorage.setItem(TKEY,JSON.stringify({tpl,shape}));
 view.classList.toggle('vert',TPL[t][1]==='vert');pick.querySelector('#lcBank').hidden=TPL[t][1]!=='bank';pick.querySelector('#lcShape').value=shape;pick.querySelectorAll('[data-t]').forEach(b=>b.classList.toggle('on',b.dataset.t===t));redraw()}
pick.addEventListener('click',e=>{const t=e.target.closest('[data-t]')?.dataset.t;if(t)apply(t,'')});
pick.querySelector('#lcShape').onchange=e=>apply(tpl,e.target.value);
pick.addEventListener('input',e=>{const i=e.target.dataset.b&&$(e.target.dataset.b);if(i){i.value=e.target.value;i.dispatchEvent(new Event('input'));redraw()}});
const openTab=(word,el)=>setTimeout(()=>{[...document.querySelectorAll('button,a')].find(x=>x.offsetParent&&x.closest('nav')&&x.textContent.includes(word))?.click();setTimeout(()=>el.scrollIntoView({block:'start'}),250)},400);
const route=()=>{const h=window.__h||location.hash;window.__h='';const m=h.match(/template=(\w+)/);if(m){apply(m[1].padStart(2,'0'),'');openTab('Template',pick)}else if(h.startsWith('#bankcards')){if(TPL[tpl][1]!=='bank')apply('b1','');openTab('Template',pick)}else if(h.startsWith('#stickers'))openTab('Tampilan',extra)};
const saveColors=()=>{localStorage.setItem('renai-card-colors',JSON.stringify(CARD));redraw()};
window.renaiCard={get:()=>({tpl,shape,layout:L,colors:CARD}),colors:()=>CARD,color(o){CARD={...CARD,...o};saveColors()},
 set(o){if(!o||!TPL[o.tpl])return;CARD={...(o.colors||{})};apply(o.tpl,o.shape||'');L=Object.assign({front:{},back:{}},o.layout);store();saveColors()}};
addEventListener('hashchange',route);apply(tpl);route();
const actions={v14ExportFront:()=>save('front','image/png'),v14ExportBack:()=>save('back','image/png'),v14ExportFrontJpg:()=>save('front','image/jpeg'),v14ExportBackJpg:()=>save('back','image/jpeg'),printBtn:print};
document.addEventListener('click',e=>{const b=e.target.closest?.('button');const f=b&&actions[b.id];if(f){e.preventDefault();e.stopImmediatePropagation();f()}},true);
})();
/* Halaman editor terkunci: fokus/ketukan tidak boleh menggeser bilah Kembali keluar layar. */
addEventListener('scroll',()=>{for(const e of [document.documentElement,document.body,document.querySelector('.app')])if(e&&e.scrollTop&&getComputedStyle(document.body).overflowY!=='auto'&&getComputedStyle(document.body).overflowY!=='visible')e.scrollTop=0},true);
