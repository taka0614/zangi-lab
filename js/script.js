/* ザンギ研究室 ZANGI LAB */

/* ---------- flavors data ---------- */
const CATS={
  hokkaido:{name:"北海道",c:"#2e7d32"},
  teiban:{name:"定番人気",c:"#e2231a"},
  western:{name:"洋風",c:"#f39c12"},
  asian:{name:"アジアン",c:"#c2185b"},
  unique:{name:"個性派",c:"#6d4c41"}
};
const FLAVORS=[
  ["hokkaido","山わさびマヨ","北海道名物の辛みとコク","#f3f0dc"],
  ["hokkaido","バター醤油","香ばしい北海道の定番","#d9a441"],
  ["hokkaido","とうきびチーズ","北海道コーンと濃厚チーズ","#f7d23e"],
  ["hokkaido","塩辛バター","じゃがバター風ザンギ","#e9a08a"],
  ["teiban","明太マヨ","やみつきの旨さ","#f4a38c"],
  ["teiban","おろしポン酢","さっぱり和風","#e8e3d3"],
  ["teiban","ねぎ塩レモン","香味ねぎと爽やかレモン","#b5d36b"],
  ["teiban","にんにく醤油","ガツンと旨い！","#9a5a2a"],
  ["western","チェダーチーズ","とろ〜り濃厚","#f2a531"],
  ["western","ハニーマスタード","甘じょっぱさがクセになる","#e6c33a"],
  ["western","トリュフマヨ","香り高い大人の味","#d8c9a3"],
  ["western","サワークリームオニオン","まろやか＆コク","#f2efe6"],
  ["asian","ハニーレモン","甘酸っぱく爽やか","#f6dd5a"],
  ["asian","ハニーバター","韓国屋台の人気味","#f1c25a"],
  ["asian","スイートチリマヨ","甘辛でやみつき","#f07a4a"],
  ["asian","麻辣マヨ","シビれる辛さ","#d8402a"],
  ["unique","アボカドディップ","アボカドのクリーミー","#9cc35a"],
  ["unique","BBQスモーク","香ばしいアメリカン","#6b2e1a"],
  ["unique","カレーチーズ","スパイシー＆濃厚","#e0a020"],
  ["unique","梅しそマヨ","さっぱり和の香り","#e98aa0"]
];

const grid=document.getElementById('flavorGrid');
grid.innerHTML=FLAVORS.map((f,i)=>{
  const cat=CATS[f[0]];
  return `<article class="flavor rv" data-cat="${f[0]}" style="--c:${cat.c};--sauce:${f[3]}">
    <span class="no">${String(i+1).padStart(2,'0')}</span>
    <span class="cat">${cat.name}</span>
    <h4>${f[1]}</h4>
    <p>${f[2]}</p>
    <span class="dot" aria-hidden="true"></span>
  </article>`;
}).join('');

document.querySelectorAll('.flavor-tabs button').forEach(btn=>{
  btn.addEventListener('click',()=>{
    document.querySelectorAll('.flavor-tabs button').forEach(b=>b.setAttribute('aria-pressed','false'));
    btn.setAttribute('aria-pressed','true');
    const f=btn.dataset.filter;
    grid.querySelectorAll('.flavor').forEach(el=>{
      el.classList.toggle('is-hidden', f!=='all' && el.dataset.cat!==f);
      el.classList.add('in');
    });
  });
});

/* ---------- menu toggle ---------- */
const menuBtn=document.getElementById('menuBtn');
menuBtn.addEventListener('click',()=>{
  const open=document.body.classList.toggle('menu-open');
  menuBtn.setAttribute('aria-expanded',open);
});
document.querySelectorAll('#nav a').forEach(a=>a.addEventListener('click',()=>{
  document.body.classList.remove('menu-open');menuBtn.setAttribute('aria-expanded','false');
}));

/* ---------- countdown ---------- */
(function(){
  const target=new Date('2026-12-15T17:00:00+09:00').getTime();
  const el=document.getElementById('countdown');
  const pad=n=>String(n).padStart(2,'0');
  function tick(){
    const diff=target-Date.now();
    if(diff<=0){
      el.classList.add('is-open');
      el.innerHTML='<div><b>NOW OPEN!</b><span>ご来店お待ちしています</span></div>';
      return;
    }
    const s=Math.floor(diff/1000);
    document.getElementById('cd-d').textContent=Math.floor(s/86400);
    document.getElementById('cd-h').textContent=pad(Math.floor(s%86400/3600));
    document.getElementById('cd-m').textContent=pad(Math.floor(s%3600/60));
    document.getElementById('cd-s').textContent=pad(s%60);
    setTimeout(tick,1000);
  }
  tick();
})();

/* ---------- reveal on scroll ---------- */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
