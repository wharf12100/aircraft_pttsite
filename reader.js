const $=s=>document.querySelector(s), main=$('main'), dialog=$('dialog')
const title='新聞之前，墜落之後', parts=['墜落之後：在大園空難現場的人（1）','殘骸之外：台灣飛安制度30年（2）']
const tools=['飛安制度史與單位沿革','台灣歷史上重大空難事件']
const read=k=>{try{return JSON.parse(localStorage.getItem('ci676-v2-'+k))}catch{return null}}
function save(k,v){try{localStorage.setItem('ci676-v2-'+k,JSON.stringify(v))}catch{}}
let done=read('done')||{}, current=-1, last=read('last'), route='', pos={}, size=read('size')||0
let pad=n=>String(n).padStart(2,'0')
const link=(i,l,c='')=>'<a class="'+c+'" href="#'+i+'">'+l+'</a>'
const label=i=>i===0?'序幕':i===1?'現場引言':i<8?'人物 '+pad(i-1)+' / 06':i<11?'第一篇 · '+(i-6)+' / 4':i<18?'第二篇 · '+(i-10)+' / 7':'歷史新聞'
function row(i){
 const p=pages[i],person=i>=2&&i<8
 return link(i,'<small>'+(i<18?pad(i+1):p.b.slice(-2)+' 日')+'</small>'+(person?doll(interviewees[0][i-2][4],interviewees[0][i-2][3]):'')+'<span>'+p.t+(person?'<em>'+p.b+'</em>':'')+'</span><b>'+(current===i?'此處':done[i]?'已讀':person?'未讀':'↗')+'</b>','row'+(person?' person '+(done[i]?'seen':'unseen'):'')+(current===i?' active':''))
}
const rows=(a,b)=>pages.slice(a,b).map((_,j)=>row(a+j)).join('')
const count=()=>Object.keys(done).filter(x=>+x<18).length
function contents(){
 return '<small>已讀 '+count()+' / 18 節</small><h3>'+parts[0]+'</h3>'+rows(0,2)+'<h4>現場六人　·　已讀 '+[2,3,4,5,6,7].filter(i=>done[i]).length+' / 6</h4>'+rows(2,8)+rows(8,11)+'<h3>'+parts[1]+'</h3>'+rows(11,18)
}
$('#menu').onclick=()=>{$('#toc').innerHTML=contents();dialog.showModal();dialog.scrollTop=0;dialog.querySelector('.active')?.scrollIntoView({block:'center'})}
dialog.onclick=e=>{if(e.target.closest('a')||e.target===dialog)dialog.close()}
function choices(i){
 const ids=[2,3,4,5,6,7].filter(x=>x!==i),next=ids.find(x=>!done[x])
 return '<section class="others"><h3>選擇一個視角，重返空難那夜</h3>'+ids.map(x=>x===next?row(x).replace('row person','row lit person').replace('>未讀<','>▶ 未讀<'):row(x)).join('')+'</section>'+
 link(8,'<small>繼續主文　→</small>'+pages[8].t,next===undefined?'next':'skip-views')
}
const interviewees=[
 [['大園鄉長之子','后厝村居民','陳益丰','#67e1c3','resident'],['前消防隊','副隊長','龍榮森','#ff9461','fire'],['中央日報','地方記者','張沛森','#8accff','camera'],['前聯合晚報','交通線記者','田炎欣','#bbafff','tie'],['前聯合晚報','社會線記者','范立達','#88ddff','press'],['前自由時報','社會線記者','Eric','#ffb1d6','press'],['罹難者','家屬','李豐楙','#cfcedc','family']],
 [['前飛安會','飛安組工程師','盧衍良','#6ae2d6','engineer'],['中央社','交通線記者','汪淑芬','#9dd5ff','press'],['中華航空','機師','陳建財','#dddfff','pilot']]
]
function doll(kind,color){
 const hat=kind==='fire'||kind==='pilot'
 const badge={
 fire:'<path fill="#ff5" d="M3 14h12v2H3zM8 3h2v2H8z"/>',
 camera:'<path fill="#111" d="M5 12h9v6H5zM7 11h3v1H7z"/><path fill="#eee" d="M8 13h4v4H8z"/><path d="M9 14h2v2H9z"/>',
 tie:'<path fill="#fff" d="M6 10h6l-3 6z"/><path fill="#930" d="M8 11h2v6H8z"/>',
 press:'<path d="M6 10h1v3H6zM11 10h1v3h-1z"/><path fill="white" d="M6 13h6v4H6z"/><path d="M7 14h4v1H7z"/>',
 editor:'<path d="M3 13h12v5H3z"/><path fill="#5ff" d="M8 15h2v1H8zM2 18h14v1H2z"/>',
 family:'<path d="M5 5h8v1H5zM5 6h3v2H5zM10 6h3v2h-3z"/><path fill="#ddd" d="M6 6h1v1H6zM11 6h1v1h-1z"/>',
 resident:'<path fill="#154c50" d="M6 10h1v2H6zM11 10h1v2h-1zM8 12h2v6H8z"/>',
 engineer:'<path fill="#fff" d="M8 12h7v6H8z"/><path d="M9 13h5v1H9zM9 15h4v1H9z"/>',
 pilot:'<path d="M3 11h4v2H3zM11 11h4v2h-4zM8 11h2v6H8z"/><path fill="#ff5" d="M8 2h2v2H8zM3 11h3v1H3zM12 11h3v1h-3z"/>'
 }
 return `<svg aria-hidden="true" width="36" height="48" viewBox="0 0 18 24" fill="#182331" shape-rendering="crispEdges">
 <path fill="#989eae" d="M5 17h8v6h-3v-4H8v4H5z"/><path fill="#eee" d="M4 22h4v1H4zM10 22h4v1h-4z"/>
 <path fill="#ffd2a2" d="M5 3h8v5h-1v1h-2v2H8V9H6V8H5zM2 15h2v3H2zM14 15h2v3h-2z"/>
 <path fill="${color}" d="M5 10h8v1h2v1h1v4h-3v2H5v-2H2v-4h1v-1h2z"/>
 <path fill="${hat?kind==='fire'?'#ffe155':'#bac6df':kind==='family'?'#ccc':'#958677'}" d="M6 1h6v1h2v4h-1V4H7v1H5v2H4V2h2z"/>
 ${hat?'<path d="M3 4h12v1H3z"/>':''}
 <path d="M6 6h1v1H6zM11 6h1v1h-1z"/>${badge[kind]}</svg>`
}
function roster(){
 return '<span class="cast" role="list" aria-label="受訪者">'+interviewees.flat().map(([a,b,n,c,k])=>'<span class="guest" role="listitem">'+doll(k,c)+'<span class="job">'+a+'<br>'+b+'</span><strong>'+n+'</strong></span>').join('')+'</span>'
}

let filterNews=''
function headlines(){
 return pages.slice(18).map((p,j)=>{
  const i=j+18
  if(!(p.t+p.b+p.h.replace(/<[^>]*>/g,'')).toLowerCase().includes(filterNews.trim().toLowerCase()))return ''
  return link(i,'<small>◆　2/'+p.b.slice(-2)+'</small><span>[舊聞] '+p.t+'</span><b>'+(done[i]?'已讀':'›')+'</b>','row paper')
 }).join('')||'沒有符合的新聞'
}
const home=()=>`<div class="board">
<div class="tabs"><b>看板</b><a href="#intro">重播開場</a></div>
<div class="notice"><small>★ 置頂公告　／　大園空難專題</small>
<h1>新聞之前，墜落之後</h1>
<h2>大園空難現場的新聞記者群像</h2>
<div class="credits">作者　王建程、林庭如、黃律齊、蔡得曦</div>
<p>一九九八年二月十六日晚間八點零四分，華航 CI676 班機墜毀於大園，203 人罹難。隔天，報紙刊出了現場的消息。那些趕在截稿前寫下新聞的人，又留下了哪些沒能見報的記憶？二十八年後，我們回到現場，從六個人的經歷，追索一場空難如何改變人的生活，也改變台灣調查飛安事故的方式。</p>


</div>

<div class="stripe">標記　日期　　文章標題</div>
${link(0,'<small>★　9/05</small><span>[專題] '+parts[0]+'</span><b>'+(done[10]?'已讀':!done[10]?'▶ 閱讀':'未讀')+'</b>','row report'+(!done[10]?' lit':''))}
${link(11,'<small>★　9/05</small><span>[專題] '+parts[1]+'</span><b>'+(done[17]?'已讀':done[10]&&!done[17]?'▶ 閱讀':'未讀')+'</b>','row report'+(done[10]&&!done[17]?' lit':''))}
<div class="stripe">延伸閱讀</div>
${tools.map((t,i)=>link('tool'+i,'<small>◆　9/06</small><span>[資料] '+t+'</span>›','row')).join('')}
<div class="stripe" id="papers">舊聞　／　1998 年 2 月</div>
<input type="search" id="findpaper" placeholder="搜尋報別、作者或內文" aria-label="搜尋歷史新聞">
<div id="results">${headlines()}</div>

</div>`
function resume(){return last==null?link(0,'開始閱讀　→','primary'):link(last,'回到主文 · '+pages[last].t,'primary')}


function story(i){
 const p=pages[i],news=i>=18,part=+(i>=11),person=i>=2&&i<8
 const next=i===10?link('home','第一篇讀畢，回到看板　→','next finish'):i===17?link('end','讀完尾聲　／　查看閱讀紀錄 →','next'):news?link('home','返回首頁舊聞區　→','next'):link(i+1,'<small>繼續閱讀　→</small>'+pages[i+1].t,'next')
 return `<div class="status"><small>${news?'報紙檔案':pad(i+1)+' / 18　'+label(i)}</small><span id="percent"></span><span class="fontpair"><button id="font">字級 A+</button><button id="smaller">字級 A-</button></span></div>
 <div class="wrap article"><div class="meta"><small>看板　marvel　／　${news?'1998　／　原刊新聞':parts[part]}</small><h1>${p.t}</h1>
 ${news?'<div class="by">'+p.b+'</div>':person?'<div class="role">'+p.b+'</div>':'<div class="date">2026.09.05</div>'}</div>
 <article>${p.h}</article>
 ${i===10?'<aside><small>篇間導讀　／　從現場到制度</small><p>當記者離開現場，另一群人開始追查飛機為何墜落。下一篇從當晚尋獲的黑盒子談起，回看台灣如何建立飛安調查制度。</p></aside>':''}

 ${person||i===1?choices(i):next}
 <div class="back">${news?resume():link(i?i-1:'home',i?'← 上一節':'← 專題首頁')}${person?link(1,'六人索引') :''}</div>


 ${part&&!news?'<h4>延伸探索</h4>'+link('tool'+(i===13?1:0),tools[i===13?1:0]+'　↗','row'):''}
 </div>`
}
function update(){
 if(current<0)return
 const a=$('article'),end=a.getBoundingClientRect().bottom+scrollY-innerHeight
 const pc=end<=0?100:Math.min(100,Math.floor(100*scrollY/end))
 $('#bar').style.width=pc+'%';$('#percent').textContent='本節 '+pc+'%'
 pos[route]=scrollY
 if(current<18)save('at'+route,scrollY)
 if(pc===100&&!done[current]){done[current]=1;save('done',done)}
}
function render(){
 route=location.hash.slice(1)||'home'
 current=/^\d+$/.test(route)&&pages[+route]?+route:-1
 $('#bar').style.width='0'
 if(current>=0&&current<18){last=current;save('last',last)}
 document.title=(current>=0?pages[current].t:'大園空難紀事')+'｜'+title
 if(current>=0)main.innerHTML=story(current)
 else if(/^tool[01]$/.test(route)){
 let k=+route.slice(-1),file=k?'Map.html':'Timeline.html'
 main.innerHTML='<div class="tools">'+'<span>'+tools[k]+'</span>'+resume()+'<a href="'+file+'" target="_blank" rel="noopener">獨立開啟 ↗</a></div><iframe title="'+tools[k]+'" src="'+file+'"></iframe>'
 }else if(route==='end')main.innerHTML='<div class="wrap"><small>專題尾聲</small><h1>新聞之前，墜落之後</h1>'+contents()+'</div>'
 else {
 main.innerHTML=home()
 const field=$('#findpaper')
 field.value=filterNews
 field.oninput=()=>{filterNews=field.value;$('#results').innerHTML=headlines()}
 }
 main.focus({preventScroll:true})
 const target=pos[route]??(current>=0&&!done[current]?read('at'+route):0)
 window.scrollTo(0,target||0)
 if(route==='news'||(route==='home'&&target===-1))$('#papers').scrollIntoView()
 if($('#font')){
   $('#font').onclick=()=>adjust(1)
   $('#smaller').onclick=()=>adjust(-1)
   applySize()
 }
 update()
}
function adjust(delta){
 size=Math.max(-2,Math.min(2,size+delta))
 save('size',size);resize()
}
function applySize(){
 document.documentElement.style.setProperty('--size',[.94,1.05,1.17,1.35,1.52][size+2]+'rem')
 if($('#font')){$('#font').disabled=size===2;$('#smaller').disabled=size===-2}
}
function resize(){applySize();update()}
history.scrollRestoration='manual'
window.onhashchange=render;window.onscroll=update;window.onresize=update
window.onload=update;resize();render()
// Reopening a finished section from the index starts at its heading.
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]')
 if(!a||e.ctrlKey||e.metaKey||e.shiftKey)return
 const k=a.hash.slice(1)
 if(a.classList.contains('finish')){
   done[10]=1;save('done',done)
   window.addEventListener('hashchange',()=>requestAnimationFrame(()=>document.querySelectorAll('.report')[1]?.scrollIntoView({block:'center'})),{once:true})
 }
 if(a.closest('dialog')||a.matches('.next,.row,.logo,.sub,.skip-views')||k==='home'){
   if(a.classList.contains('paper'))pos.home=scrollY
   if(k==='home'&&current>=18&&a.classList.contains('next'))pos.home=pos.home??-1
   else pos[k]=0
   if(k===route)window.scrollTo(0,0)
 }
})
main.addEventListener('load',e=>{if(e.target.tagName==='IMG')update()},true)