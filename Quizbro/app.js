const grid=document.getElementById('quiz-grid');
const search=document.getElementById('search');
let category='All',query='',activeQuiz=null,questionIndex=0,score=0,answered=false;
function mountMyBidBanner(slot,id,width,height){
 if(!slot)return;
 const banner=document.createElement('div');banner.dataset.bannerId=id;banner.style.width=`${width}px`;banner.style.height=`${height}px`;banner.style.transformOrigin='top center';banner.style.margin='0 auto';
 const fit=()=>{const scale=Math.min(1,(slot.clientWidth||window.innerWidth-24)/width);banner.style.transform=`scale(${scale})`;slot.style.height=`${Math.ceil(height*scale)}px`};
 slot._mybidObserver?.disconnect();slot.classList.add('ad-loaded');slot.replaceChildren(banner);fit();
 if('ResizeObserver' in window){slot._mybidObserver=new ResizeObserver(fit);slot._mybidObserver.observe(slot)}
}
function reloadMyBid(){if(typeof window.refreshMyBidAds==='function')window.refreshMyBidAds()}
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
function initializeStaticAds(){document.querySelectorAll('[data-ad-kind="leaderboard"]').forEach(slot=>mountMyBidBanner(slot,'2032878',300,100));}
function refreshQuestionAds(){
 mountMyBidBanner(document.querySelector('[data-ad-kind="question-top"]'),'2032876',300,250);
 mountMyBidBanner(document.querySelector('[data-ad-kind="question-next"]'),'2032878',300,100);
 reloadMyBid();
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
