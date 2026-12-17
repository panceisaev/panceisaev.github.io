const root=document.documentElement;
root.classList.add('js');
try { if(localStorage.getItem('portfolio-theme')==='light') root.classList.add('light') } catch {}
document.addEventListener('DOMContentLoaded',()=>{
 const toggle=document.querySelector('.theme'),menu=document.querySelector('.menu'),nav=document.querySelector('nav');
 function refresh(){
  const light=root.classList.contains('light');
  toggle.textContent=light?'☾':'☀';
  toggle.setAttribute('aria-label','Switch to '+(light?'dark':'light')+' theme');
 }
 refresh();
 toggle.onclick=()=>{
  root.classList.toggle('light'); refresh();
  try {localStorage.setItem('portfolio-theme',root.classList.contains('light')?'light':'dark')}catch{}
 };
 function display(open){
  nav.classList.toggle('open',open);
  menu.setAttribute('aria-expanded',open);
  menu.textContent=open?'Close':'Menu';
 }
 menu.onclick=()=>display(!nav.classList.contains('open'));
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){display(false);menu.focus()}});
 document.addEventListener('click',e=>{if(!menu.contains(e.target))display(false)});
});
