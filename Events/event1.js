const artists=['DJ K','Luna','The Band'];const el=document.getElementById('lineup');artists.forEach(a=>{const d=document.createElement('div');d.textContent=a;el.appendChild(d)});
document.getElementById('buy').addEventListener('click', ()=>alert('Redirect to ticket checkout (demo)'));
