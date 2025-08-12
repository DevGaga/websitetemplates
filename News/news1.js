const ALL = Array.from({length:9}).map((_,i)=>({id:i+1,title:`Headline ${i+1}`,cat:['Business','Sports','Tech'][i%3],excerpt:'Short summary...'}));
const articles = document.getElementById('articles');
function renderNews(list){articles.innerHTML='';list.forEach(a=>{const el=document.createElement('article');el.className='article';el.innerHTML=`<h4>${a.title}</h4><small>${a.cat}</small><p>${a.excerpt}</p>`;articles.appendChild(el)})}
renderNews(ALL);
// ticker
const ticker = document.getElementById('ticker');ALL.slice(0,5).forEach(n=>{const s=document.createElement('span');s.textContent=n.title;ticker.appendChild(s)});
let pos=0;setInterval(()=>{pos = (pos+1)%ticker.children.length; ticker.style.transform = `translateX(-${pos*150}px)`;},3000);
// filter
document.getElementById('cat').addEventListener('change', e=>{const v=e.target.value;renderNews(v==='All'?ALL:ALL.filter(x=>x.cat===v))});
