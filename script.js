'use strict';
const works=[
 {id:'poster',cat:'graphic',file:'poster-electric-safety.webp',title:'用電安全資訊海報｜別逼我過載',desc:'以擬人化延長線、醒目的數字和資訊圖表，呈現用電安全主題。'},
 {id:'ill3',cat:'illustration',file:'illustration-portrait.jpeg',title:'人物色塊插畫',desc:'以不同色階的色塊描繪人物五官、髮絲與光影，搭配星形背景。'},
 {id:'ill1',cat:'illustration',file:'illustration-dog.jpeg',title:'童趣插畫｜招財狗狗',desc:'色彩插畫作品'},
 {id:'ill2',cat:'illustration',file:'illustration-lotus.jpeg',title:'奇幻想像｜蓮花少女',desc:'色彩插畫作品'},
 {id:'eye',cat:'sketch',file:'sketch-eye.jpeg',title:'眼部素描',desc:'以明暗層次刻畫眼部結構、轉折與立體感。'},
 {id:'portrait',cat:'sketch',file:'sketch-portrait.jpeg',title:'人物肖像素描',desc:'透過線條及明暗變化，描繪正面人物的五官比例與髮絲。'},
 ...[1,2,3,4].map(n=>({id:'sk'+n,cat:'sketch',file:'sketch-still-life-0'+n+'.jpeg',title:'靜物素描 0'+n,desc:'靜物素描作品'}))
];
const cats=[
 {id:'all',title:'全部作品',eng:'All Works',color:'#a13930',ribbon:'#ddbc78'},
 {id:'graphic',title:'平面設計',eng:'Graphic Design',color:'#31553e',ribbon:'#e8cd8b'},
 {id:'illustration',title:'插畫創作',eng:'Illustration',color:'#bd8a42',ribbon:'#a13930'},
 {id:'sketch',title:'素描作品',eng:'Sketchbook',color:'#c98f86',ribbon:'#a13930'}
];
const $=s=>document.querySelector(s);
const orchard=[
 ['poster',50,7,'#bd944e',true],
 ['ill3',50,24,'#a13930'],
 ['ill1',39,35,'#c8a256'],['ill2',61,35,'#a13930'],
 ['eye',29,49,'#a13930'],['portrait',70,50,'#c58a82'],
 ['sk1',31,65,'#c59b56'],['sk2',65,65,'#a13930'],
 ['sk3',24,81,'#a13930'],['sk4',76,82,'#c49b52']
];
const detail=$('#detail');let activeDetail=0;
function openWork(id){activeDetail=works.findIndex(w=>w.id===id);if(activeDetail<0)return;renderDetail();if(!detail.open)detail.showModal()}
function renderDetail(){const w=works[activeDetail];$('#detail-image').src='images/'+w.file;$('#detail-image').alt=w.title;$('#detail-title').textContent=w.title;$('#detail-type').textContent=cats.find(c=>c.id===w.cat).eng;$('#detail-desc').textContent=w.desc}
function step(n){activeDetail=(activeDetail+n+works.length)%works.length;renderDetail()}
$('#prev').onclick=()=>step(-1);$('#next').onclick=()=>step(1);$('.close').onclick=()=>detail.close();
detail.addEventListener('click',e=>{if(e.target===detail)detail.close()});document.addEventListener('keydown',e=>{if(detail.open&&e.key==='ArrowLeft')step(-1);if(detail.open&&e.key==='ArrowRight')step(1)});
orchard.forEach(([id,x,y,color,star])=>{const w=works.find(w=>w.id===id),b=document.createElement('button');b.className='ornament'+(star?' star':'');b.dataset.decoration=String(orchard.findIndex(o=>o[0]===id)%3);b.style.cssText='left:'+x+'%;top:'+y+'%;--orn:'+color;b.setAttribute('aria-label','查看 '+w.title);b.innerHTML='<span class="ornament-bow" aria-hidden="true"></span><span class="ornament-sparkle" aria-hidden="true">✦</span><span class="ornament-sparkle second" aria-hidden="true">✧</span><img alt="" src="images/'+w.file+'"><span class="orn-label">'+w.title+'</span>';b.onclick=()=>openWork(id);$('#ornaments').append(b)});
const lights=$('.tree-lights');for(let row=0;row<8;row++){const y=13+row*10;const spread=9+row*5;for(let col=0;col<7;col++){let p=document.createElement('i');p.className='light';p.style.left=(50-spread+spread*2*col/6+Math.sin(row+col)*2)+'%';p.style.top=(y+Math.sin(col*.9)*3)+'%';lights.append(p)}}
for(let n=0;n<25;n++){let s=document.createElement('i');s.className='snowflake';s.style.cssText='left:'+((n*137.5)%100)+'%;width:'+(2+n%4)+'px;height:'+(2+n%4)+'px;animation-duration:'+(17+n%11)+'s;animation-delay:-'+(n%15)+'s';$('.snow').append(s)}
const tabs=$('#gift-tabs'),panel=$('#gift-panel');
cats.forEach(c=>{let b=document.createElement('button');b.className='gift-tab';b.id='tab-'+c.id;b.setAttribute('role','tab');b.setAttribute('aria-controls','gift-panel');b.dataset.cat=c.id;b.style.cssText='--box:'+c.color+';--ribbon:'+c.ribbon;b.innerHTML='<span class="gift-object" aria-hidden="true"><i class="gift-body"></i><i class="gift-lid"></i><i class="gift-bow"></i></span><span>'+c.title+'</span>';b.onclick=()=>selectGift(c.id);tabs.append(b)});
function selectGift(id,focus=false){
 const c=cats.find(x=>x.id===id);if(!c)return;
 const filtered=works.filter(w=>id==='all'||w.cat===id);
 tabs.querySelectorAll('button').forEach(b=>{const sel=b.dataset.cat===id;b.setAttribute('aria-selected',String(sel));b.tabIndex=sel?0:-1;if(sel&&focus)b.focus()});
 panel.setAttribute('aria-labelledby','tab-'+id);
 panel.innerHTML='<div class="panel-title"><h3>'+c.title+' · '+filtered.length+' 件</h3><span>'+c.eng+'</span></div>';
 const grid=document.createElement('div');grid.className='works-grid';
 filtered.forEach(w=>{const b=document.createElement('button');b.className='work';b.innerHTML='<img loading="lazy" src="images/'+w.file+'" alt="'+w.title+'"><strong>'+w.title+'</strong><small>'+cats.find(c=>c.id===w.cat).title+'</small>';b.onclick=()=>openWork(w.id);grid.append(b)});
 panel.append(grid);
 panel.classList.remove('reveal');void panel.offsetWidth;panel.classList.add('reveal')
}
tabs.addEventListener('keydown',e=>{const current=cats.findIndex(c=>c.id===document.activeElement.dataset.cat);if(current<0)return;let i;if(e.key==='ArrowRight')i=(current+1)%cats.length;else if(e.key==='ArrowLeft')i=(current+cats.length-1)%cats.length;else if(e.key==='Home')i=0;else if(e.key==='End')i=cats.length-1;else return;e.preventDefault();selectGift(cats[i].id,true)});
selectGift('all');
let last=window.scrollY,queued=false,stop;const santa=$('#santa');function updateSanta(){const y=window.scrollY,range=Math.max(1,document.documentElement.scrollHeight-window.innerHeight),p=Math.min(1,Math.max(0,y/range));const h=$('.chimney').clientHeight;const size=window.innerWidth<=650?45:73;santa.style.top=(p*Math.max(0,h-size))+'px';if(y!==last){santa.classList.toggle('climbing',y<last);santa.classList.toggle('descending',y>last);clearTimeout(stop);stop=setTimeout(()=>santa.classList.remove('climbing','descending'),180)}last=y;queued=false}window.addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(updateSanta)}},{passive:true});window.addEventListener('resize',updateSanta);santa.onclick=flyToTree;updateSanta();

// 聖誕老人搭雪橇返回樹頂；畫面捲動與飛行特效同步。
let flying=false;
function flyToTree(event){
 if(event)event.preventDefault();
 if(flying)return;
 const overlay=$('#flight-overlay');
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){window.scrollTo({top:0,behavior:'instant'});return}
 flying=true;overlay.hidden=false;overlay.classList.add('is-flying');
 const beginY=window.scrollY, start=performance.now(), duration=1600;
 const oldBehavior=document.documentElement.style.scrollBehavior;
 document.documentElement.style.scrollBehavior='auto';
 function frame(now){const p=Math.min(1,(now-start)/duration);const eased=1-Math.pow(1-p,3);window.scrollTo(0,beginY*(1-eased));if(p<1){requestAnimationFrame(frame)}else{window.scrollTo(0,0);document.documentElement.style.scrollBehavior=oldBehavior;overlay.classList.remove('is-flying');overlay.hidden=true;flying=false}}
 requestAnimationFrame(frame);
}
document.querySelectorAll('a[href="#home"]').forEach(a=>a.addEventListener('click',flyToTree));

// 兩個離線音樂選項共用相同的播放/暫停及音量控制。
const music=$('#christmas-music'),mistletoe=$('#mistletoe-music'),musicToggle=$('#music-toggle'),mistletoeToggle=$('#mistletoe-toggle'),musicVolume=$('#music-volume'),musicStatus=$('#music-status'),localPanel=$('#local-music-panel'),fileInput=$('#mistletoe-file');
let localUrl=null;
const tracks=[{audio:mistletoe,button:mistletoeToggle,name:'Mistletoe'},{audio:music,button:musicToggle,name:'Jingle Bells'}];
function setVolume(){const v=Number(musicVolume.value)/100;for(const t of tracks){t.audio.volume=v;t.audio.muted=v===0}}
function syncTrack(t){const on=!t.audio.paused;t.button.setAttribute('aria-pressed',String(on));t.button.setAttribute('aria-label',(on?'暫停 ':'播放 ')+t.name);t.button.querySelector('.track-icon').textContent=on?'Ⅱ':'▶'}
async function playTrack(t){for(const x of tracks){if(x!==t)x.audio.pause()}musicStatus.textContent='';try{await t.audio.play();localPanel.hidden=true}catch(e){if(t.audio===mistletoe){localPanel.hidden=false;musicStatus.textContent='請先選擇 Mistletoe 音檔。'}else{musicStatus.textContent='音樂無法播放，請確認音檔。'}}syncTrack(t)}
tracks.forEach(t=>{t.button.addEventListener('click',()=>{if(!t.audio.paused){t.audio.pause();return}if(t.audio===mistletoe&&!t.audio.getAttribute('src'))t.audio.src='audio/mistletoe.mp3';playTrack(t)});t.audio.addEventListener('play',()=>syncTrack(t));t.audio.addEventListener('pause',()=>syncTrack(t));t.audio.addEventListener('error',()=>{if(t.audio===mistletoe)localPanel.hidden=false;syncTrack(t)})});
musicVolume.addEventListener('input',setVolume);setVolume();
fileInput.addEventListener('change',()=>{const f=fileInput.files&&fileInput.files[0];if(!f)return;mistletoe.pause();if(localUrl)URL.revokeObjectURL(localUrl);localUrl=URL.createObjectURL(f);mistletoe.src=localUrl;playTrack(tracks[0])});
$('.local-close').addEventListener('click',()=>{localPanel.hidden=true;musicStatus.textContent=''});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!localPanel.hidden){localPanel.hidden=true;musicStatus.textContent=''}});
