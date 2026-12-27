'use strict';
(() => {
const drawer=document.getElementById('navDrawer'),hamb=document.getElementById('hamburger'),overlay=document.getElementById('drawerOverlay'),close=document.querySelector('.drawer-close');
if(drawer&&hamb&&overlay&&close){
 function setOpen(open,restore=true){drawer.classList.toggle('open',open);overlay.classList.toggle('open',open);drawer.setAttribute('aria-hidden',String(!open));drawer.inert=!open;hamb.setAttribute('aria-expanded',String(open));hamb.setAttribute('aria-label',open?'Close menu':'Open menu');document.body.style.overflow=open?'hidden':'';if(open)close.focus();else if(restore)hamb.focus();}
 hamb.addEventListener('click',()=>setOpen(!drawer.classList.contains('open')));
 close.addEventListener('click',()=>setOpen(false));overlay.addEventListener('click',()=>setOpen(false));drawer.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setOpen(false,false)));
 document.addEventListener('keydown',e=>{if(!drawer.classList.contains('open'))return;if(e.key==='Escape'){e.preventDefault();setOpen(false);}if(e.key==='Tab'){const links=[...drawer.querySelectorAll('button,a[href]')],first=links[0],last=links[links.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}}});
 window.addEventListener('resize',()=>{if(window.innerWidth>1040&&drawer.classList.contains('open'))setOpen(false,false);});
}
const reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;if(!reduce&&'IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting){e.target.classList.add(e.target.classList.contains('pv-tour-stop')?'pv-tour-inview':'pv-inview');observer.unobserve(e.target);}}},{threshold:.05});document.querySelectorAll('.pv-home-band,.pv-tour-stop').forEach(el=>observer.observe(el));}
})();