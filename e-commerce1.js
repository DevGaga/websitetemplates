<!-- ecommerce-landing/script.js -->
const PRODS = [{id:1,name:'Basic',price:9.99},{id:2,name:'Pro',price:29.99},{id:3,name:'Team',price:59.99}];
const cards=document.querySelector('.cards');PRODS.forEach(p=>{const c=document.createElement('div');c.className='card';c.innerHTML=`<h4>${p.name}</h4><p>$${p.price}</p><button class="buy">Buy</button>`;cards.appendChild(c)});
document.addEventListener('click', e=>{if(e.target.classList.contains('buy'))alert('Redirecting to checkout (demo)')});
