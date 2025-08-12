const MENU = [{name:'Grilled Tilapia',price:8},{name:'Veg Stew',price:5},{name:'Beef Pie',price:6}];
const menuEl=document.getElementById('menu');MENU.forEach(d=>{const e=document.createElement('div');e.className='dish';e.innerHTML=`<h4>${d.name}</h4><p>$${d.price}</p><button class='order'>Order</button>`;menuEl.appendChild(e)});
document.addEventListener('click', e=>{if(e.target.classList.contains('order'))alert('Thanks — Ordering is a demo (static page)')});
