(()=>{
const $=id=>document.getElementById(id),el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h)e.innerHTML=h;return e};
/* Penampil kartu: zoom hanya pada gambar, menu editor tidak ikut membesar. */
window.renaiZoom=cv=>{
 if($('rzBox'))return;
 const box=el('div','','<div id="rzStage"><img alt="Pratinjau kartu"></div><div id="rzBar"><button type="button" data-z="-">−</button><button type="button" data-z="0">PAS</button><button type="button" data-z="+">+</button><button type="button" data-z="x">TUTUP</button></div>');box.id='rzBox';
 const img=box.querySelector('img'),stage=box.firstChild,pts=new Map();let s=1,x=0,y=0,d=0;
 const show=()=>{s=Math.min(6,Math.max(1,s));if(s===1)x=y=0;img.style.transform=`translate(${x}px,${y}px) scale(${s})`};
 img.src=cv.toDataURL('image/png');
 const close=()=>{box.remove();removeEventListener('popstate',close)};
 box.lastChild.onclick=e=>{const z=e.target.dataset.z;if(!z)return;if(z==='x')return history.back();s=z==='0'?1:s*(z==='+'?1.4:1/1.4);show()};
 stage.onpointerdown=e=>{pts.set(e.pointerId,e);stage.setPointerCapture(e.pointerId);d=0};
 stage.onpointermove=e=>{const o=pts.get(e.pointerId);if(!o)return;pts.set(e.pointerId,e);
  if(pts.size===2){const[a,b]=[...pts.values()],n=Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);if(d)s*=n/d;d=n}else{x+=e.clientX-o.clientX;y+=e.clientY-o.clientY}show()};
 stage.onpointerup=stage.onpointercancel=e=>{pts.delete(e.pointerId);d=0};
 document.body.appendChild(box);history.pushState({rz:1},'');addEventListener('popstate',close);
};
/* Kotak unggah dengan pratinjau gambar. */
const src=id=>{const e=$(id);return e&&!e.classList.contains('hidden')&&e.getAttribute('src')||''};
const bg=id=>($(id)?.dataset.renaiBaseBackground||'').match(/^url\("(data:[^"]+)"\)$/)?.[1]||'';
const ASSET={frontBgUpload:()=>bg('frontCard'),backBgUpload:()=>bg('backCard'),photoUpload:()=>src('portrait'),logoUpload:()=>src('logoImage'),signatureUpload:()=>src('signatureImage'),sealUpload:()=>src('sealImage'),backEmblemUpload:()=>src('backEmblemImage'),globeUpload:()=>src('globeImage')};
const picked={};
for(const id in ASSET){const i=$(id),l=i?.closest('label');if(!l)continue;l.classList.add('rz-tile');
 const name=l.textContent.replace('＋','').replace('Upload ','').trim();
 [...l.childNodes].forEach(n=>{if(n!==i)n.remove()});
 l.append(el('span','rz-thumb'),el('b'),el('small'));l.querySelector('b').textContent=name.charAt(0).toUpperCase()+name.slice(1);
 i.addEventListener('change',()=>{const f=i.files[0];if(f?.type.startsWith('image/'))picked[id]=URL.createObjectURL(f)})}
setInterval(()=>{for(const id in ASSET){const l=$(id)?.closest('.rz-tile');if(!l)continue;const u=ASSET[id]()||picked[id]||'';if(l._u===u)continue;l._u=u;
 l.querySelector('.rz-thumb').style.backgroundImage=u?`url("${u}")`:'';l.classList.toggle('has',!!u);l.querySelector('small').textContent=u?'Ketuk untuk mengganti':'Ketuk untuk memilih'}},500);
/* Warna kartu */
const page=document.querySelector('.editor-page[data-page="appearance"]');
if(page&&window.renaiCard){
 const C=[['Bawaan',''],['Hitam','#000000'],['Putih','#ffffff'],['Emas','#c4a879'],['Biru','#1463d8'],['Hijau','#00875a'],['Merah','#c62839'],['Ungu','#7c4dff'],['Navy','#0b1f3a'],['Krem','#f6efdd'],['Abu','#8d949e']];
 const box=el('div','','<h3>WARNA KARTU</h3><button type="button" data-preset="light">Latar putih + tulisan hitam</button>');box.id='rzColors';
 for(const[key,title]of[['text','Tulisan utama'],['accent','Judul & garis'],['bg','Latar kartu']]){
  const row=el('div','rz-row');row.dataset.key=key;box.append(el('label','',title),row);
  for(const[n,v]of C){const b=el('button','rz-dot');b.type='button';b.title=n;b.setAttribute('aria-label',title+' '+n);b.dataset.v=v;if(v)b.style.background=v;else b.textContent='A';row.append(b)}
  const custom=el('input');custom.type='color';custom.setAttribute('aria-label',title+' bebas');custom.oninput=()=>window.renaiCard.color({[key]:custom.value});row.append(custom)}
 box.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.preset)window.renaiCard.color({bg:'#ffffff',text:'#000000',accent:'#000000'});else window.renaiCard.color({[b.parentNode.dataset.key]:b.dataset.v})};
 page.insertBefore(box,page.children[1]||null);
 document.querySelectorAll('[data-accent]').forEach(b=>b.addEventListener('click',()=>window.renaiCard.color({accent:''})));
}
})();
