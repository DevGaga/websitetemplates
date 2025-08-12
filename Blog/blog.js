const POSTS = Array.from({length:23}).map((_,i)=>({id:i+1,title:`Post ${i+1}`,excerpt:`This is excerpt for post ${i+1}`,tags:['dev','life'][i%2]}));
let page=1, per=6; const postsEl=document.getElementById('posts');
function render(){const start=(page-1)*per;postsEl.innerHTML='';POSTS.slice(start,start+per).forEach(p=>{const el=document.createElement('article');el.className='post';el.innerHTML=`<h3>${p.title}</h3><p>${p.excerpt}</p><a href="#" data-id="${p.id}">Read</a>`;postsEl.appendChild(el)});document.getElementById('page').textContent=`${page}`}
render();
document.getElementById('next').addEventListener('click', ()=>{if((page*per)<POSTS.length){page++;render()}});
document.getElementById('prev').addEventListener('click', ()=>{if(page>1){page--;render()}});
// simple search
document.getElementById('search').addEventListener('input', e=>{const q=e.target.value.toLowerCase();postsEl.innerHTML='';POSTS.filter(p=>p.title.toLowerCase().includes(q)||p.excerpt.toLowerCase().includes(q)).slice(0,6).forEach(p=>{const el=document.createElement('article');el.className='post';el.innerHTML=`<h3>${p.title}</h3><p>${p.excerpt}</p>`;postsEl.appendChild(el)})});
