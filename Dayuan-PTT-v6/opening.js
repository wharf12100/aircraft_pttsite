(()=>{
 let overlay, timer
 function clear(){
   clearInterval(timer)
   overlay?.remove()
   overlay=null
   document.querySelector('body>header').inert=main.inert=false
   document.body.classList.remove('opening')
 }
 function enter(){
   clear()
   history.replaceState(null,'','#home')
   render()
 }
 function compose(code){
   const news=pages[19]
   overlay.className='login-story'
   overlay.innerHTML=`<div class="login-story__panel">
   <header>發表文章　(^P)</header>
   <div class="login-story__fields"><label><span>作者</span><input id="handle" readonly></label>
   <label><span>分類</span><input readonly value="舊聞"></label>
   <label><span>標題</span><input readonly id="headline"></label></div>
   <div class="source">原刊　1998/02/17　中國時報　記者陳如嬌</div>
   <div class="login-story__body" tabindex="0"><span id="copy"></span><span class="login-story__cursor" aria-hidden="true">▌</span></div>
   <footer class="login-story__status"><span class="login-story__page"></span>
   <div class="login-story__commands"><button id="skip">跳過</button><button id="go">返回首頁</button></div></footer></div>`
   $('#handle').value=code
   $('#headline').value=news.t
   const temp=document.createElement('div')
   temp.innerHTML=news.h
   const text=Array.from([...temp.querySelectorAll('p')].map(p=>p.textContent).join('\n\n'))
   const box=$('.login-story__body'),copy=$('#copy'),skip=$('#skip')
   let n=0
   function step(){
     let follow=box.scrollHeight-box.scrollTop-box.clientHeight<40
     n=Math.min(n+1,text.length)
     copy.textContent=text.slice(0,n).join('')
     $('.login-story__page').textContent='編輯　第 1/1 頁（'+Math.floor(n*100/text.length)+'%）'
     if(follow)box.scrollTop=box.scrollHeight
     if(n===text.length){
       clearInterval(timer)
       skip.textContent='回到文首'
       skip.onclick=()=>{box.scrollTop=0;box.focus()}
     }
   }
   $('#go').onclick=enter
   skip.onclick=()=>{n=text.length;step();box.scrollTop=0}
   skip.focus()
   if(matchMedia('(prefers-reduced-motion: reduce)').matches)skip.click()
   else{step();timer=setInterval(step,63)}
 }
 function start(){
   clear()
   overlay=document.createElement('div')
   overlay.className='login-cover'
   overlay.setAttribute('role','dialog')
   overlay.setAttribute('aria-label','批踢踢實業坊模擬開場')
   overlay.innerHTML=`<form class="login-box">
   <h1 class="login-heading login-project-title">新聞之前，墜落之後—大園空難現場的新聞記者群像</h1>
   <div class="login-heading">批踢踢實業坊</div>
   <label for="login-code">請輸入您的代號</label>
   <div class="login-field"><span>代號</span><input id="login-code" maxlength="20" autocomplete="off" required pattern=".*\\S.*" aria-describedby="hint"></div>
   <p id="hint">輸入自創代號後，按 Enter 進入 marvel 看板</p>
   <button type="submit">進入看板</button><button type="button" id="direct">返回首頁</button></form>`
   document.body.append(overlay)
   document.body.classList.add('opening')
   document.querySelector('body>header').inert=main.inert=true
   overlay.querySelector('form').onsubmit=e=>{e.preventDefault();compose($('#login-code').value.trim())}
   $('#direct').onclick=enter
   $('#login-code').focus()
 }
 window.addEventListener('hashchange',()=>location.hash==='#intro'?start():clear())
 if(!location.hash||location.hash==='#intro')start()
})()
