'use strict';
const menu = document.querySelector('.menu-button');
const nav = document.getElementById('site-nav');
function toggleMenu(open) {
  menu.setAttribute('aria-expanded',String(open));
  menu.textContent = open ? '닫기' : '메뉴';
  nav.classList.toggle('open',open);
}
menu.addEventListener('click',()=>toggleMenu(!nav.classList.contains('open')));
document.addEventListener('click',ev=>{if (!menu.contains(ev.target)) toggleMenu(false);});
document.addEventListener('keydown',ev=>{
  if (ev.key==='Escape' && nav.classList.contains('open')) {toggleMenu(false);menu.focus();}
});
const sections = [...document.querySelectorAll('main > section[id]')];
const navLinks = [...nav.querySelectorAll('a')];
function activeSection() {
  let active = sections[0];
  for (const section of sections) if(section.getBoundingClientRect().top <= 120) active=section;
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight-2) active=sections[sections.length-1];
  for (const link of navLinks) {
    if(link.hash==='#'+active.id)link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  }
}
function revealProject(){
  const target=document.getElementById(location.hash.slice(1));
  if(!target)return;
  let expanded=false;
  for(let p=target.parentElement;p;p=p.parentElement){
    if (p.tagName==='DETAILS' && !p.open) {p.open=true;expanded=true;}
  }
  if(expanded)target.scrollIntoView({block:'start'});
}
window.addEventListener('hashchange',revealProject);
window.addEventListener('load',revealProject);
window.addEventListener('scroll',activeSection,{passive:true});
window.addEventListener('resize',activeSection);
revealProject();activeSection();
const vids=[...document.querySelectorAll('.portfolio-video')];
for(const v of vids){
 v.muted=true;v.defaultMuted=true;
 v.addEventListener('play',()=>vids.forEach(other=>{if(other!==v)other.pause();}));
}

/* 3ds Max modeling gallery */
(() => {
 const gallery=document.querySelector('.max-gallery');
 if (!gallery) return;
const slides = [{"src": "https://eunplayers.netlify.app/assets/images/max-study/cargo.webp", "caption": "대한항공 화물기", "alt": "날개와 엔진이 보이는 대한항공 화물기 3D 모델 렌더"}, {"src": "https://eunplayers.netlify.app/assets/images/max-study/finn.webp", "caption": "핀 | 캐릭터 모작", "alt": "기존 캐릭터 핀을 참고한 3D 모델 렌더"}, {"src": "https://eunplayers.netlify.app/assets/images/max-study/jake.webp", "caption": "제이크 | 캐릭터 모작", "alt": "기존 캐릭터 제이크를 참고한 3D 모델 렌더"}];
let current=0;
const get=id=>gallery.closest('article').querySelector('#'+id);
function step(n) {
 current=(current+n+slides.length)%slides.length;
 const pic=slides[current];
 get('max-image').src=pic.src;
 get('max-image').alt=pic.alt;
 get('max-caption').textContent=pic.caption;
 get('max-count').textContent=(current+1)+'/'+slides.length;
}
get('max-prev').addEventListener('click',()=>step(-1));
get('max-next').addEventListener('click',()=>step(1));
gallery.addEventListener('keydown', e=>{
 if(e.key==='ArrowLeft'||e.key==='ArrowRight') {e.preventDefault(); step(e.key==='ArrowLeft'?-1:1);}
});

})();
/* Each link still opens its MP4 when the dialog API is unavailable. */
(() => {
 const dlg=document.getElementById('film-dialog');
 if(!dlg || typeof dlg.showModal!=='function') return;
 const player=document.getElementById('film-player');
 const title=document.getElementById('film-title');
 const nav=document.getElementById('film-chapters');
 const close=document.getElementById('film-close');
 const chapters={
  'network-games':[[0,'처음부터'],[15.5,'네트워크 탱크'],[51,'네트워크 슈팅']],
  'mobile-mv':[[0,'처음부터'],[20,'서비스 개요'],[238,'이용 흐름'],[340,'처리 흐름'],[425,'검색과 순위'],[531,'로그인과 가입'],[576,'즐겨찾기'],[632,'재생 화면']]
 };
 function play(){player.play().catch(()=>{});}
 for (const link of document.querySelectorAll('[data-film]')) {
  link.addEventListener('click',event=>{
   if(event.button || event.ctrlKey || event.altKey || event.shiftKey || event.metaKey)return;
   event.preventDefault();
   for(const video of vids) if(video!==player)video.pause();
   title.textContent=link.querySelector('h3').textContent;
   player.setAttribute('aria-label',title.textContent);
   const markers=chapters[link.dataset.film]||[];
   nav.hidden=!markers.length;
   nav.replaceChildren();
   for(const [at,label] of markers){
    const btn=document.createElement('button');
    btn.type='button';btn.dataset.start=String(at);
    const time=document.createElement('time');
    time.dateTime='PT'+at+'S';
    time.textContent=Math.floor(at/60)+':'+String(Math.floor(at%60)).padStart(2,'0');
    btn.append(time,document.createTextNode(label));
    btn.addEventListener('click',()=>{player.currentTime=at;play()});
    nav.append(btn);
   }
   player.muted=true;
   player.poster=link.querySelector('img').src;
   player.src=link.href;
   dlg.showModal();dlg.scrollTop=0;play();
  });
 }
 player.addEventListener('timeupdate',()=>{
  let active=null;
  for(const btn of nav.children){
   btn.removeAttribute('aria-current');
   if(Number(btn.dataset.start)<=player.currentTime+.01)active=btn;
  }
  if(active)active.setAttribute('aria-current','true');
 });
 close.addEventListener('click',()=>dlg.close());
 dlg.addEventListener('click',e=>{
  if(e.target!==dlg)return;
  const b=dlg.getBoundingClientRect();
  if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dlg.close();
 });
 dlg.addEventListener('close',()=>{
  player.pause();player.removeAttribute('src');player.removeAttribute('poster');player.load();
 });
})();
