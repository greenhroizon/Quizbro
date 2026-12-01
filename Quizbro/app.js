const grid=document.getElementById('quiz-grid');
const search=document.getElementById('search');
let category='All',query='',activeQuiz=null,questionIndex=0,score=0,answered=false;
const adZones={
  banner468:{key:'0ab8bca839f712f79acda0ab361eb730',width:468,height:60},
  box300:{key:'a52588f5baa2828f9aa1cbf550523ebd',width:300,height:250},
  rail600:{key:'8941d5f8da3639fe3ebad92b1d2e4abb',width:160,height:600},
  rail300:{key:'7ae54c7c00284bc3bda6df19a2c5e183',width:160,height:300},
  banner320:{key:'1ab06585765ddf15727f29d0fcba9b91',width:320,height:50},
  banner728:{key:'db0232abaa8ed93887bf972180a0d1e7',width:728,height:90}
};
let adQueue=Promise.resolve();
function renderCards(){
 if(!grid)return;
 const list=quizzes.filter(q=>(category==='All'||q.category===category)&&q.title.toLowerCase().includes(query));
 grid.innerHTML=list.map(q=>`<a class="quiz-card" href="quizzes/${slug(q.title)}.html" aria-label="Start ${q.title} quiz"><div class="card-image" style="background-image:url('${q.image}')"><span class="card-number">${String(q.id).padStart(2,'0')} / 20</span></div><div class="card-body"><span class="card-category">${q.category}</span><h3>${q.title}</h3><div class="card-bottom"><span>20 QUESTIONS · ${q.time}</span><b>↗</b></div></div></a>`).join('');
 document.getElementById('empty-state').hidden=!!list.length;
}
function slug(value){return value.toLowerCase().replace(/&/g,'and').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')}
if(grid){
 document.querySelectorAll('.filter').forEach(btn=>btn.addEventListener('click',()=>{document.querySelector('.filter.active').classList.remove('active');btn.classList.add('active');category=btn.dataset.filter;renderCards()}));
 search.addEventListener('input',()=>{query=search.value.trim().toLowerCase();renderCards()});
 renderCards();
}
function mountAd(slot,zone){
 if(!slot||!zone)return;
 const holder=document.createElement('div');holder.className='ad-embed';
 holder.style.width=`${zone.width}px`;holder.style.height=`${zone.height}px`;
 holder.style.position='absolute';holder.style.left='50%';holder.style.top='0';holder.style.transformOrigin='top center';
 slot._adResizeObserver?.disconnect();
 const fit=()=>{const currentScale=Math.min(1,(slot.clientWidth||window.innerWidth-24)/zone.width);holder.style.transform=`translateX(-50%) scale(${currentScale})`;slot.style.height=`${Math.ceil(zone.height*currentScale)}px`};
 slot.classList.add('ad-loaded');slot.style.position='relative';slot.style.minHeight='0';
 slot.replaceChildren(holder);fit();
 if('ResizeObserver' in window){slot._adResizeObserver=new ResizeObserver(fit);slot._adResizeObserver.observe(slot)}
 slot.dataset.impression=String((Number(slot.dataset.impression)||0)+1);
 adQueue=adQueue.then(()=>new Promise(resolve=>{
   window.atOptions={key:zone.key,format:'iframe',height:zone.height,width:zone.width,params:{}};
   const script=document.createElement('script');script.dataset.cfasync='false';script.src=`https://bauval.org/22/${zone.key}`;script.async=false;
   let settled=false;const finish=()=>{if(settled)return;settled=true;resolve()};script.onload=finish;script.onerror=finish;holder.appendChild(script);
 }));
}
function responsiveBanner(slot){
 const width=slot.clientWidth||window.innerWidth;
 if(width>=728)return adZones.banner728;
 if(width>=468)return adZones.banner468;
 return adZones.banner320;
}
function initializeStaticAds(){document.querySelectorAll('[data-ad-kind="leaderboard"]').forEach(slot=>mountAd(slot,responsiveBanner(slot)));}
function refreshQuestionAds(){
 const qtop=document.querySelector('[data-ad-kind="question-top"]');
 const qnext=document.querySelector('[data-ad-kind="question-next"]');
 mountAd(qtop,adZones.box300);
 mountAd(qnext,(qnext?.clientWidth||window.innerWidth)>=468?adZones.banner468:adZones.banner320);
 if(window.innerWidth>1100){
   document.querySelectorAll('[data-ad-kind="rail-tall"]').forEach(slot=>mountAd(slot,adZones.rail600));
   document.querySelectorAll('[data-ad-kind="rail-short"]').forEach(slot=>mountAd(slot,adZones.rail300));
 }
}
function qProgress(n,current){return Array.from({length:n},(_,i)=>`<span class="${i<=current?'done':''}"></span>`).join('')}
function startQuiz(id){activeQuiz=quizzes.find(q=>q.id===id);if(!activeQuiz)return;questionIndex=0;score=0;renderQuestion();window.scrollTo({top:0,behavior:'smooth'})}
function renderQuestion(){
 const content=document.getElementById('quiz-content');if(!content||!activeQuiz)return;
 answered=false;const q=activeQuiz.questions[questionIndex],total=activeQuiz.questions.length;
 content.innerHTML=`<div class="quiz-kicker">QUIZBRO / ${activeQuiz.category.toUpperCase()}</div><h2 class="quiz-title" id="quiz-title">${activeQuiz.title}</h2><div class="quiz-progress">${qProgress(total,questionIndex)}</div><div class="question-meta"><span>QUESTION ${String(questionIndex+1).padStart(2,'0')} OF ${total}</span><span>${activeQuiz.time} · TAKE YOUR TIME</span></div><img class="question-image" src="${q.image}" alt="A visual from ${activeQuiz.title}" loading="eager"><div class="ad-label">ADVERTISEMENT</div><div class="ad-slot ad-slot-inline" data-ad-kind="question-top"><span>Advertisement</span></div><h3 class="question-text">${q.prompt}</h3><div class="answers">${q.options.map((a,i)=>`<button class="answer" data-answer="${escapeAttr(a)}"><span class="letter">${String.fromCharCode(65+i)}</span><span>${a}</span></button>`).join('')}</div><div id="explanation"></div><div class="ad-label ad-next-label">ADVERTISEMENT</div><div class="ad-slot ad-slot-inline" data-ad-kind="question-next"><span>Advertisement</span></div><div class="quiz-actions"><small>TRUST YOUR FIRST INSTINCT.</small><button class="next-button" disabled>${questionIndex===total-1?'See my score':'Next question'} ↗</button></div>`;
 content.querySelectorAll('.answer').forEach(btn=>btn.addEventListener('click',()=>selectAnswer(btn,q)));
 content.querySelector('.next-button').addEventListener('click',()=>{if(!answered)return;if(questionIndex<total-1){questionIndex++;renderQuestion()}else renderResult()});
 refreshQuestionAds();
}
function selectAnswer(btn,q){
 if(answered)return;answered=true;const correct=btn.dataset.answer===q.answer;if(correct)score++;
 document.querySelectorAll('.answer').forEach(b=>{b.disabled=true;if(b.dataset.answer===q.answer)b.classList.add('correct');else if(b===btn&&!correct)b.classList.add('wrong')});
 document.getElementById('explanation').innerHTML=`<div class="question-explain">${correct?'That’s right.':'Not quite.'} ${q.explanation}</div>`;
 document.querySelector('.next-button').disabled=false;
}
function renderResult(){
 const total=activeQuiz.questions.length,pct=Math.round(score/total*100);let message=pct>=90?'Remarkable recall. You really know your stuff.':pct>=70?'A lovely showing. Your curiosity is paying off.':pct>=45?'A solid start, with a few new facts for later.':'Every question is a new place to begin.';
 document.getElementById('quiz-content').innerHTML=`<div class="quiz-kicker">QUIZBRO / YOUR RESULTS</div><div class="quiz-progress">${qProgress(total,total)}</div><div class="result-label">${activeQuiz.title.toUpperCase()} · QUIZ COMPLETE</div><div class="result-score">${score}<span style="font-size:.36em;color:var(--ink);letter-spacing:-2px"> / ${total}</span></div><h2 class="quiz-title">${message}</h2><p class="result-copy">You got ${score} out of ${total} questions right. Whatever the score, you leave knowing a little more than when you arrived.</p><div class="result-actions"><button id="retry">Take it again ↗</button><a class="result-button secondary" href="../index.html#explore">Explore more</a></div>`;
 document.getElementById('retry').addEventListener('click',()=>startQuiz(activeQuiz.id));
}
function escapeAttr(s){return s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;')}
const menu=document.querySelector('.menu-toggle');if(menu){menu.addEventListener('click',()=>{const nav=document.querySelector('.main-nav');const open=nav.classList.toggle('mobile-open');menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'×':'☰'});document.querySelectorAll('.main-nav a').forEach(a=>a.addEventListener('click',()=>{document.querySelector('.main-nav').classList.remove('mobile-open');menu.setAttribute('aria-expanded','false');menu.textContent='☰'}))}
if(window.QUIZ_PAGE_ID){
 const selected=quizzes.find(q=>q.id===window.QUIZ_PAGE_ID);
 if(selected){document.title=`${selected.title} Quiz — QuizBro`;startQuiz(selected.id)}
}
initializeStaticAds();
