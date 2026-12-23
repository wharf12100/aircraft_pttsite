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

   overlay.className='login-story'
   overlay.innerHTML=`<div class="login-story__panel">
   <header>發表文章　(^P)</header>
   <div class="login-story__fields"><label><span>作者</span><input id="handle" readonly></label>
   <label><span>分類</span><input readonly value="經驗"></label>
   <label><span>標題</span><input readonly id="headline"></label></div>
   <div class="login-story__body" tabindex="0"><span id="copy"></span><span class="login-story__cursor" aria-hidden="true">▌</span></div>
   <footer class="login-story__status"><span class="login-story__page"></span>
   <div class="login-story__commands"><button id="go">跳過動畫</button></div></footer></div>`
   $('#handle').value=code.trim() || 'anonymous'
   $('#headline').value='關於大園空難的那些人'
   const text=Array.from("今天整理家中櫃子時，我意外翻到了一份民國87年2月17日的中國時報，還看得清楚上面的文字，頭條上寫著：「華航墜機　203人罹難」。\n\n當時飛機墜落衝撞到民宅，民宅一棟全毀、五棟半毀，且當時因為有發生爆炸，在後厝村九鄰國際路一段有六棟兩層樓的透天厝遭波及，七人慘遭波及喪命。")
   const box=$('.login-story__body'),copy=$('#copy')
   let n=0
   function step(){
     let follow=box.scrollHeight-box.scrollTop-box.clientHeight<40
     n=Math.min(n+1,text.length)
     copy.textContent=text.slice(0,n).join('')
     $('.login-story__page').textContent='編輯　第 1/1 頁（'+Math.floor(n*100/text.length)+'%）'
     if(follow)box.scrollTop=box.scrollHeight
     if(n===text.length){
       clearInterval(timer)
       $('#go').textContent='開始閱讀'
       $('#go').onclick=enter
     }
   }
   $('#go').onclick=()=>{n=text.length;step();box.scrollTop=0}
   $('#go').focus()
   if(matchMedia('(prefers-reduced-motion: reduce)').matches){n=text.length;step();box.scrollTop=0}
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
   <label for="login-code">請輸入您的代號（選填）</label>
   <div class="login-field"><span>代號</span><input id="login-code" maxlength="20" autocomplete="off" aria-describedby="hint"></div>
   <p id="hint">輸入姓名，按 Enter 進入 marvel 看板</p>
   <button type="submit">進入看板</button></form>`
   document.body.append(overlay)
   document.body.classList.add('opening')
   document.querySelector('body>header').inert=main.inert=true
   overlay.querySelector('form').onsubmit=e=>{e.preventDefault();compose($('#login-code').value.trim())}
   $('#login-code').focus()
 }
 window.addEventListener('hashchange',()=>location.hash==='#intro'?start():clear())
 if(!location.hash||location.hash==='#intro')start()
})()