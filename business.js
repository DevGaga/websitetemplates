<!-- business/script.js -->
document.getElementById('year').textContent = new Date().getFullYear();
const toggle = document.getElementById('nav-toggle');
toggle.addEventListener('click', ()=> document.getElementById('nav-menu').classList.toggle('show'));
// simple form feedback
const form = document.getElementById('contact-form');
form.addEventListener('submit', e=>{e.preventDefault();alert('Thanks — message captured (static demo).');form.reset();});

