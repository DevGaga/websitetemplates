const y = document.getElementById('year'); if (y) y.textContent = new Date().getFullYear();

// Mobile nav toggle
const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('nav');
hamburger?.addEventListener('click', ()=>{
  const shown = nav.classList.toggle('show');
  hamburger.setAttribute('aria-expanded', String(shown));
});

// Theme toggle (persist)
const themeToggle = document.getElementById('themeToggle');
const applyTheme = (t)=>{document.body.classList.toggle('light', t==='light');localStorage.setItem('theme', t)};
applyTheme(localStorage.getItem('theme')||'dark');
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

// Back to top button
const btt = document.getElementById('backToTop');
window.addEventListener('scroll', ()=>{
  const s = document.documentElement.scrollTop || document.body.scrollTop;
  btt.classList.toggle('show', s>400);
});
btt?.addEventListener('click', ()=> window.scrollTo({top:0, behavior:'smooth'}));

// Testimonial slider
const slides = Array.from(document.querySelectorAll('.slide'));
let idx = 0; function show(i){ slides.forEach((s, n)=> s.classList.toggle('active', n===i)); }
show(idx);
const prev = document.getElementById('prev'); const next = document.getElementById('next');
prev?.addEventListener('click', ()=>{ idx = (idx - 1 + slides.length) % slides.length; show(idx); });
next?.addEventListener('click', ()=>{ idx = (idx + 1) % slides.length; show(idx); });
setInterval(()=>{ idx = (idx + 1) % slides.length; show(idx); }, 5000);

// Contact form validation (static demo)
const form = document.getElementById('contactForm');
form?.addEventListener('submit', (e)=>{
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form).entries());
  const missing = Object.entries(data).filter(([k,v])=>!v);
  if(missing.length){ alert('Please complete all fields.'); return; }
  // Success toast
  const toast = document.createElement('div');
  toast.textContent = 'Thanks! We\'ll get back to you shortly.';
  Object.assign(toast.style,{position:'fixed',left:'50%',bottom:'20px',transform:'translateX(-50%)',background:'linear-gradient(135deg,#3a66ff,#ff6b6b)',color:'#fff',padding:'12px 16px',borderRadius:'12px',boxShadow:'0 10px 30px rgba(0,0,0,.35)',zIndex:1000});
  document.body.appendChild(toast); setTimeout(()=>toast.remove(), 2800);
  form.reset();
});