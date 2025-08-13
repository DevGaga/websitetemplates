<!-- photography-portfolio/script.js -->
const G = Array.from({length:8}).map((_,i)=>`https://picsum.photos/seed/${i}/800/600`);
const gallery=document.getElementById('gallery');G.forEach(url=>{const img=document.createElement('img');img.src=url;img.alt='photo';img.addEventListener('click', ()=>{document.getElementById('modal-img').src=url;document.getElementById('modal').hidden=false});gallery.appendChild(img)});
document.getElementById('close').addEventListener('click', ()=>document.getElementById('modal').hidden=true);
