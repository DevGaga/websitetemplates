// build TOC from headings
const toc = document.getElementById('toc');document.querySelectorAll('article h2').forEach(h=>{const a=document.createElement('a');a.href='#'+h.id;a.textContent=h.textContent;toc.appendChild(a)});
// reading progress
const progressBar = document.getElementById('progress');window.addEventListener('scroll', ()=>{const h=document.documentElement;const pct=(h.scrollTop/(h.scrollHeight-h.clientHeight))*100;progressBar.querySelector('::after');progressBar.style.setProperty('--w',pct+'%');progressBar.firstElementChild&&progressBar.removeChild(progressBar.firstElementChild);const inner=document.createElement('div');inner.style.width=pct+'%';inner.style.height='100%';inner.style.background='#0b74de';progressBar.appendChild(inner);});
