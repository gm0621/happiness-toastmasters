'use strict';
const $ = sel => document.querySelector(sel);
const nav = $('#nav');
const menu = $('#menu');
function setMenu(open) {
  nav.classList.toggle('open',open);
  menu.setAttribute('aria-expanded',String(open));
  menu.setAttribute('aria-label',open?'關閉選單':'開啟選單');
  menu.querySelector('use').setAttribute('href',open?'#close':'#bars');
}
menu.addEventListener('click',()=>setMenu(!nav.classList.contains('open')));
document.addEventListener('click',e=>{
  if(!menu.contains(e.target) && nav.classList.contains('open')) setMenu(false);
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && nav.classList.contains('open')){ setMenu(false); menu.focus(); }
});
document.addEventListener('focusin',e=>{
  if(nav.classList.contains('open') && !e.target.closest('.head-inner')) setMenu(false);
});
const items = [...nav.querySelectorAll('a')].map(link=>({link,section:$(link.hash)}));
let scheduled = false;
function updateSection(){
  const marker = $('.mast').offsetHeight + 80;
  let current = items[0];
  for(const item of items) if(item.section.getBoundingClientRect().top<=marker) current=item;
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight-4) current=items.at(-1);
  for(const item of items){
    if(item===current)item.link.setAttribute('aria-current','location');
    else item.link.removeAttribute('aria-current');
  }
  scheduled=false;
}
window.addEventListener('scroll',()=>{if(!scheduled){scheduled=true;requestAnimationFrame(updateSection)}},{passive:true});
window.addEventListener('resize',()=>{if(window.innerWidth>1020)setMenu(false);updateSection()});
updateSection();

for(const action of ['visit','history']){
  const modal = $('#'+action);
  document.querySelectorAll('[data-'+action+']').forEach(btn=>btn.addEventListener('click',()=>{
    setMenu(false);
    modal.showModal();
    modal.scrollTop=0;
  }));
  modal.querySelector('[data-close]').addEventListener('click',()=>modal.close());
  modal.addEventListener('click',e=>{if(e.target===modal)modal.close()});
}
let addressTimeout;
$('#copyAddress').addEventListener('click',async e=>{
  const btn=e.currentTarget;
  const address='台中市南屯區文心路一段 521 號 6 樓';
  try {
    await navigator.clipboard.writeText(address);
    btn.textContent='地址已複製';
  }catch{
    const range=document.createRange();
    range.selectNodeContents(btn.parentNode.parentNode.firstChild);
    const selection=window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    btn.textContent='請手動複製';
  }
  $('#copyStatus').textContent=btn.textContent;
  clearTimeout(addressTimeout);
  addressTimeout=setTimeout(()=>{btn.textContent='複製地址'; $('#copyStatus').textContent=''},2600);
});

const questions=[
  '如果能請十年前的自己吃頓飯，你想跟他說什麼？',
  '只能帶外地朋友去台中一個地方，你會選哪裡？',
  '有哪一句無心的話，讓你一直記到今天？',
  '如果能把一個平凡的日子過兩次，你會選哪一天？',
  '哪一件你以為自己做不到的事，後來卻做到了？',
  '有人說「迷路也很有趣」，你同意嗎？',
  '如果你的書包會說話，它最想抱怨什麼？',
  '說說你最近一次笑到停不下來的經歷。',
  '如果可以開一間只賣一樣東西的店，你會賣什麼？',
  '你曾經為了誰，偷偷練習過很久嗎？',
  '有什麼東西，你捨不得丟，卻很久沒用了？',
  '小時候的你，會對現在的你感到意外嗎？'
];
const lengthMs=120000;
let remaining=lengthMs, deadline=0, interval=null, question=0;
const toggle=$('#start'), display=$('#time'), bar=$('#progress');
function drawClock(){
  const s=Math.ceil(remaining/1000);
  display.value=String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');
  bar.style.transform='scaleX('+(remaining/lengthMs)+')';
}
function halt(){
  clearInterval(interval);
  interval=null;
}
function tick(){
  remaining=Math.max(0,deadline-Date.now());
  drawClock();
  if(remaining===0){
    halt();
    toggle.textContent='再來一次';
    $('#timingStatus').textContent='兩分鐘到了。';
  }
}
function resetClock(){
  halt();
  remaining=lengthMs;
  toggle.textContent='開始計時';
  $('#timingStatus').textContent='';
  drawClock();
}
toggle.addEventListener('click',()=>{
  if(interval!==null){
    tick();
    halt();
    if(remaining>0) toggle.textContent='繼續計時';
    return;
  }
  if(!remaining)resetClock();
  deadline=Date.now()+remaining;
  interval=setInterval(tick,150);
  toggle.textContent='暫停計時';
});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&interval!==null)tick()});
$('#reset').addEventListener('click',resetClock);
$('#draw').addEventListener('click',()=>{
  question=(question+1+Math.floor(Math.random()*(questions.length-1)))%questions.length;
  $('#question').textContent=questions[question];
  resetClock();
});

const viewer = $('#viewer');
const photos = [...document.querySelectorAll('.photos a')];
const large = $('#photo-large');
let photoIndex = 0;
function showPhoto(index){
  photoIndex = (index + photos.length) % photos.length;
  const photo = photos[photoIndex];
  large.src = photo.href;
  $('#photo-index').textContent = (photoIndex + 1) + ' / ' + photos.length;
  $('#photo-caption').textContent = photo.querySelector('img').alt;
}
photos.forEach((link,index)=>{
  if(!viewer.showModal) return;
  link.setAttribute('aria-haspopup','dialog');
  link.addEventListener('click',e=>{
    if(e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    showPhoto(index);
    viewer.showModal();
  });
});
viewer.querySelector('[data-close]').addEventListener('click',()=>viewer.close());
viewer.querySelector('[data-prev]').addEventListener('click',()=>showPhoto(photoIndex-1));
viewer.querySelector('[data-next]').addEventListener('click',()=>showPhoto(photoIndex+1));
viewer.addEventListener('click',e=>{if(e.target===viewer)viewer.close()});
viewer.addEventListener('keydown',e=>{
  if(e.altKey || e.ctrlKey || e.metaKey) return;
  if(e.key==='ArrowLeft') showPhoto(photoIndex-1);
  if(e.key==='ArrowRight') showPhoto(photoIndex+1);
});
let swipeStart;
large.addEventListener('touchstart',e=>{
  swipeStart = e.touches.length===1 ? e.touches[0] : null;
},{passive:true});
large.addEventListener('touchend',e=>{
  if(!swipeStart) return;
  const dx = e.changedTouches[0].clientX - swipeStart.clientX;
  const dy = e.changedTouches[0].clientY - swipeStart.clientY;
  swipeStart = null;
  if(Math.abs(dx)>45 && Math.abs(dx)>Math.abs(dy)*1.5) showPhoto(photoIndex+(dx<0?1:-1));
},{passive:true});
