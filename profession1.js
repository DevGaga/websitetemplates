'use strict';
// Year
const y = document.getElementById('year'); if (y) y.textContent = new Date().getFullYear();

// Mobile nav toggle
const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('nav');
hamburger?.addEventListener('click', ()=>{
  const shown = nav.classList.toggle('show');
  hamburger.setAttribute('aria-expanded', String(shown));
});

// Theme toggle
const themeToggle = document.getElementById('themeToggle');
const applyTheme = (t)=>{document.body.classList.toggle('light', t==='light');localStorage.setItem('pp-theme', t)};
applyTheme(localStorage.getItem('pp-theme')||'dark');
if(themeToggle){
  themeToggle.addEventListener('click', ()=>{
    const next = document.body.classList.contains('light') ? 'dark' : 'light';
    applyTheme(next);
    themeToggle.textContent = next==='light' ? '🌞' : '🌙';
  });
  themeToggle.textContent = document.body.classList.contains('light') ? '🌞' : '🌙';
}

// Reveal on scroll
const onIntersect = (entries, obs)=>{ entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('visible'); obs.unobserve(e.target);} }); };
const io = new IntersectionObserver(onIntersect,{threshold:.15});
for(const el of document.querySelectorAll('.reveal')) io.observe(el);

// Back to top
const btt = document.getElementById('backToTop');
window.addEventListener('scroll', ()=>{
  const s = document.documentElement.scrollTop || document.body.scrollTop;
  btt.classList.toggle('show', s>400);
});
btt?.addEventListener('click', ()=> window.scrollTo({top:0, behavior:'smooth'}));

// Skills chips
const skills = ['UX Research','Wireframing','UI Design','Design Systems','Figma','Prototyping','Usability Testing','Illustration'];
const chips = document.getElementById('skillChips');
if(chips){ skills.forEach(s=>{ const span=document.createElement('span'); span.textContent=s; chips.appendChild(span); }); }

// Meters animation
for(const m of document.querySelectorAll('.meter')){
  const level = +m.querySelector('span').dataset.level || 70;
  const bar = m.querySelector('i');
  requestAnimationFrame(()=>{ bar.style.width = level + '%'; });
}

// Gallery modal
const modal = document.getElementById('modal');
const modalImg = document.getElementById('modalImg');
const closeModal = document.getElementById('closeModal');
for(const img of document.querySelectorAll('.gallery img')){
  img.addEventListener('click', ()=>{ modalImg.src = img.src; modal.removeAttribute('hidden'); });
}
closeModal?.addEventListener('click', ()=> modal.setAttribute('hidden',''));
modal?.addEventListener('click', (e)=>{ if(e.target === modal) modal.setAttribute('hidden',''); });

// Testimonials auto-rotate
const bubbles = Array.from(document.querySelectorAll('.bubble'));
const dots = document.getElementById('dots');
let idx = 0; const show = (i)=>{ bubbles.forEach((b,n)=> b.classList.toggle('active', n===i)); Array.from(dots.children).forEach((d,n)=> d.classList.toggle('active', n===i)); };
if(dots){ bubbles.forEach((_,i)=>{ const d=document.createElement('button'); if(i===0) d.classList.add('active'); d.addEventListener('click', ()=>{ idx=i; show(idx); }); dots.appendChild(d); }); }
setInterval(()=>{ idx = (idx + 1) % bubbles.length; show(idx); }, 4500);

// Contact form validation
const form = document.getElementById('contactForm');
form?.addEventListener('submit', (e)=>{
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form).entries());
  const missing = Object.entries(data).filter(([k,v])=>!v);
  if(missing.length){ alert('Please complete all fields.'); return; }
  const toast = document.createElement('div');
  toast.textContent = 'Thanks! I\'ll reply shortly.';
  Object.assign(toast.style,{position:'fixed',left:'50%',bottom:'20px',transform:'translateX(-50%)',background:'linear-gradient(135deg,#3a66ff,#ff7b54)',color:'#fff',padding:'12px 16px',borderRadius:'12px',boxShadow:'0 10px 30px rgba(0,0,0,.35)',zIndex:1000});
  document.body.appendChild(toast); setTimeout(()=>toast.remove(), 2800);
  form.reset();
});
