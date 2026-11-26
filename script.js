const header=document.getElementById('header');
const progress=document.getElementById('progressBar');
const backTop=document.getElementById('backTop');
const menuToggle=document.getElementById('menuToggle');
const nav=document.getElementById('nav');
const navLinks=[...document.querySelectorAll('.nav a[href^="#"]')];
function onScroll(){const y=window.scrollY;header.classList.toggle('scrolled',y>25);backTop.classList.toggle('show',y>500);const max=document.documentElement.scrollHeight-window.innerHeight;progress.style.width=(max>0?y/max*100:0)+'%';}
window.addEventListener('scroll',onScroll,{passive:true});onScroll();
menuToggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuToggle.setAttribute('aria-expanded',String(open));menuToggle.innerHTML=open?'<i class="fa-solid fa-xmark"></i>':'<i class="fa-solid fa-bars"></i>';});
navLinks.forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menuToggle.setAttribute('aria-expanded','false');menuToggle.innerHTML='<i class="fa-solid fa-bars"></i>'; }));
backTop.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
const sections=[...document.querySelectorAll('main section[id]')];
const sectionObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){navLinks.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+entry.target.id));}}),{rootMargin:'-35% 0px -55% 0px'});sections.forEach(s=>sectionObserver.observe(s));
const words=['modern websites','digital experiences','creative interfaces'];let wordIndex=0,charIndex=0,deleting=false;const typed=document.getElementById('typedText');
function type(){const word=words[wordIndex];charIndex+=deleting?-1:1;typed.textContent=word.slice(0,charIndex);let delay=deleting?45:85;if(!deleting&&charIndex===word.length){deleting=true;delay=1400;}else if(deleting&&charIndex===0){deleting=false;wordIndex=(wordIndex+1)%words.length;delay=350;}setTimeout(type,delay);}if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)type();
document.getElementById('year').textContent=new Date().getFullYear();
