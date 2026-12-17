'use strict'
const $=s=>document.querySelector(s), main=$('main'),pop=$('#popup')
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const icon=n=>'<svg class="icon" aria-hidden="true"><use href="icons.svg?v=7#i-'+n+'"></use></svg>'
const btn=(name,label,fn,cls='')=>'<button class="'+cls+'" onclick="'+esc(fn)+'">'+(name?icon(name):'')+label+'</button>'
const ib=(name,title,fn)=>'<button class="only" title="'+title+'" aria-label="'+title+'" onclick="'+esc(fn)+'">'+icon(name)+'</button>'
const kstore='one-line-py-02'
const S=Object.assign({pos:22,correct:{},wrong:{},attempts:{},known:[],sheetDone:{},history:[],help:{},drafts:{},collapsed:false},JSON.parse(localStorage.getItem(kstore)||'{}'))
const save=()=>{try{localStorage.setItem(kstore,JSON.stringify(S))}catch{toast('진도를 저장하지 못했어. 브라우저 용량을 확인해 줘.')}}
let page='study',mode='study',item,answered=false,clock=null,cardNo=0,worker=null,playTimer,navTimer,toastTimer,exam
const menus={study:['book-open','한 문제씩'],sheets:['file-text','학습지 연습'],review:['notebook-pen','오답 노트'],dict:['book-open-text','용어 사전'],lab:['square-terminal','실습실'],exam:['clipboard-check','모의고사'],library:['library','자료실']}
const chap=c=>lessons.filter(x=>x.ch===c),num=o=>Object.keys(o).length,count=c=>chap(c).filter(q=>S.correct[q.id]).length
// IDs are stable across syllabus changes. Navigation follows the order in data.js.
const studyChapters=[...new Set(lessons.map(q=>q.ch))]
const lessonById=new Map(lessons.map(q=>[q.id,q]))
const drillById=new Map(drills.map(q=>[q.id,q]))
// Match the printed worksheet numbering, starting with NumPy and classes.
const workbook=[4000,4001,4005,4006,4010,4012,4015,4017,4018,4019,
 4022,4023,4027,4029,4032,4033,4035,4038,4042,4043,
 4048,4050,4053,4055,4057,4059,4061,4063,4065,4066,
 4075,4076,4072,4078,4071,4081,4085,4090,4092,4094]
const quickOrder=[...workbook.slice(35),...workbook.slice(30,35),...workbook.slice(0,30)]
function openWorkbook(id){
 id??=S.lastQuick&&!S.sheetDone[S.lastQuick]?S.lastQuick:quickOrder.find(n=>!S.sheetDone[n])||quickOrder[0]
 const q=drillById.get(id)
 if(!q||!quickOrder.includes(id))return go('home')
 S.lastQuick=id;save();go('study',{...q,sheet:true,quick:true})
}
const currentLesson=()=>lessonById.get(S.pos)||lessons[0]
function examScope(){
 dialog('기말고사 범위',
  '<p><b>1~8장, 10~12장</b></p>'+
  '<p>7장은 7.1~7.10절과 7.13절을 공부해. 튜플과 문자열 슬라이싱은 포함돼.</p>'+
  '<p>10장은 10.1~10.10절이야. 상속과 isinstance(), issubclass()까지 연습해.</p>'+
  '<p class="note">제외 범위는 7.11절 곱집합, 7.12절 zip(), 9장, 10.10.3절 super(), 10.11절 클래스 변수, 13장이야.</p>')
}
const termBtn=t=>btn('',esc(t),'define('+JSON.stringify(t)+')','term')
function toast(s){clearTimeout(toastTimer);$('#toast').textContent=s;$('#toast').className='on';toastTimer=setTimeout(()=>$('#toast').className='',3200)}
function dialog(title,body,wide=false){
 pop.className=wide?'wide':''
 pop.innerHTML='<div class="between dialogtop"><h2>'+esc(title)+'</h2>'+ib('x','닫기','pop.close()')+'</div><div class="dialogbody">'+body+'</div>'
 if(!pop.open)pop.showModal();pop.scrollTop=0
}
pop.addEventListener('click',e=>{let b=pop.getBoundingClientRect();if(e.target===pop&&(b.left>e.clientX||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom))pop.close()})
pop.onclose=()=>{if(!pop.open)pop.innerHTML=''}
function toggleSide(){
 if(matchMedia('(max-width:800px)').matches)document.body.classList.toggle('drawer')
 else {S.collapsed=!S.collapsed;save();frame()}
}
function homeButton(compact=false){
 return '<button class="home-link'+(compact?' compact':'')+'" aria-label="Ai programming 홈" title="홈으로 이동" onclick="go(\'home\')"><img src="mark.svg" alt="">'+(compact?'':'Ai programming')+'</button>'
}
// Never copy the current URL. A private launch may contain an unlock fragment.
const publicStudyURL='https://brothrone.github.io/hyilkimm/'
function shareSite(){
 dialog('친구와 공유하기',
  '<p>친구는 자기 브라우저에서 새 문제를 받아. 네 답안, 학습 기록과 개인 자료는 링크에 포함되지 않아.</p>'+
  '<label for="public-link">공개 링크</label><input id="public-link" readonly value="'+publicStudyURL+'" onclick="this.select()">'+
  '<div class="between actions"><small id="copy-status" role="status"></small>'+btn('copy','링크 복사','copySiteLink()','primary')+'</div>')
}
async function copySiteLink(){
 const status=$('#copy-status'),field=$('#public-link')
 try{
  await navigator.clipboard.writeText(publicStudyURL)
  status.textContent='복사했어. 채팅에 붙여 넣어 봐.'
 }catch{
  field.focus();field.select()
  status.textContent='선택한 주소를 직접 복사해 줘.'
 }
}
function homePage(){
 const current=currentLesson()
 const next=S.correct[current.id]?lessons.slice(lessons.indexOf(current)+1).find(q=>!S.correct[q.id])||lessons.find(q=>!S.correct[q.id])||current:current
 const tests=Object.values(S.exams)
 const paused=tests.map(a=>resource('circle-play',examNames[a.set],a.remainingMs?'일시정지 · '+timeText(a.remainingMs)+' 남음 · '+(a.pos+1)+'번부터 이어 풀기':'시간 종료 · 결과 확인','startExam('+a.set+')')).join('')
 main.innerHTML='<div class="between home-title"><h1>AI프로그래밍기초</h1>'+btn('','시험 범위'+icon('chevron-down'),'examScope()','scope-link')+'</div>'+
  '<section class="home-study"><div class="between"><h2>장별 학습</h2><small>'+num(S.correct)+' / '+lessons.length+'문제 완료</small></div>'+
  '<div class="chapters" aria-label="학습할 장 선택">'+studyChapters.map(c=>{
   const name=names[c],done=count(c),total=chap(c).length
   const label=c+'장 '+name+' · '+done+' / '+total
   return '<button title="'+label+'" aria-label="'+label+'" onclick="selectChapter('+c+')">'+c+'<progress value="'+done+'" max="'+total+'"></progress></button>'
  }).join('')+'</div><div id="home-lesson"></div></section>'+
  (paused?'<h2>저장한 모의고사</h2>'+paused:'')+
  '<h2>연습과 복습</h2>'+
  resource('file-text','핵심 40제','12장 → 10장 → 2~7장 · '+quickOrder.filter(id=>S.sheetDone[id]).length+' / 40문제 완료','openWorkbook()')+
  resource('file-text','학습지 연습','학습지 8개 · '+num(S.sheetDone)+' / '+drills.length+'문제 완료',"go('sheets')")+
  resource('clipboard-check','모의고사','15분 미니 시험과 50분 학습지 랜덤 40제',"go('exam')")+
  resource('notebook-pen','오답 노트',num(S.wrong)?'다시 풀 문제 '+num(S.wrong)+'개':'틀린 문제와 풀이를 확인한 문제',"go('review')")+
  resource('library','자료실','오디오 · 영상 · 플래시카드 · 학습지 원본',"go('library')")
 selectChapter(next.ch,next)
}
function selectChapter(ch,lesson){
 const list=chap(ch)
 const q=lesson||(currentLesson().ch===ch&&!S.correct[S.pos]?currentLesson():list.find(q=>!S.correct[q.id])||list[0])
 main.querySelectorAll('.chapters button').forEach((b,i)=>b.setAttribute('aria-pressed',studyChapters[i]===ch))
 const action=S.correct[q.id]?'다시 풀기':q.id===S.pos?'학습 이어가기':'문제 풀기'
 $('#home-lesson').innerHTML='<div><small>'+ch+'장 '+names[ch]+' · '+(list.indexOf(q)+1)+' / '+list.length+'</small><b>'+esc(q.title)+'</b></div>'+btn('',action+icon('arrow-right'),'jump('+q.id+')','primary')
}
function pageHeader(q){
 const menu=ib('panel-left','메뉴 열기','toggleSide()')+homeButton(true)
 const course='<span class="course">AI프로그래밍기초</span><span class="course">'+icon('chevron-right')+'</span>'
 const toc=btn('list','전체 목차','contents()','toc')
 if(page==='home')return '<div class="row">'+menu+'홈</div><div class="row">'+btn('share-2','링크 공유','shareSite()','toc')+toc+'</div>'
 if(page==='exam'&&exam){
  return '<div class="row">'+menu+btn('arrow-left','모의고사 목록',"go('exam')",'exam-back')+'</div>'+toc
 }
 if(page!=='study')return '<div class="row">'+menu+course+menus[page][1]+'</div>'+toc
 const unit=chap(q.ch)
 const counter=q.quick?'핵심 '+(quickOrder.indexOf(q.parentSheet||q.id)+1)+' / 40':mode==='sheet'?'학습지 '+q.section:mode==='review'?'오답 복습':mode==='extra'?'추가 연습':'<b>'+(unit.indexOf(q)+1)+'</b> / '+unit.length
 const chapter=btn('',q.ch+'장 '+names[q.ch]+icon('chevron-down'),'contents()','crumb')
 return '<div class="row">'+menu+course+chapter+'</div><div class="row numbers">'+counter+'</div>'
}
function frame(){
 document.body.classList.toggle('closed',S.collapsed)
 $('#side').innerHTML='<div class="brand">'+homeButton()+ib('panel-left','메뉴 접기','toggleSide()')+'</div><nav>'+Object.entries(menus).map(([n,[i,t]],index)=>(index===3?'<hr>':'')+btn(i,t+(n==='review'&&num(S.wrong)?'<small>'+num(S.wrong)+'</small>':''),"go('"+n+"')",(page==='study'&&mode==='sheet'?'sheets':page)===n?'active':'')).join('')+'</nav><div id="sidebottom"><div class="between">기본 학습 진도<span>'+num(S.correct)+' / '+lessons.length+'</span></div><progress max="'+lessons.length+'" value="'+num(S.correct)+'"></progress>'+btn('list-tree','전체 목차','contents()','full')+'</div>'
 $('header').classList.toggle('exam-nav',page==='exam'&&!!exam)
 $('header').innerHTML=pageHeader(item||currentLesson())
}
// Keep one history entry per screen, never one per question or answer.
function go(to,opts){
 const current=history.state
 if(to==='exam'&&!opts&&current?.attempt){
  if(current.fromExamList!==false){
   history.back()
   return
  }
  // A direct resume from home has no exam-list entry behind it.
  history.replaceState({screen:'exam'},'')
  return renderPage('exam')
 }
 const route={screen:to}
 if(to==='exam'&&opts?.attempt){
  const {set,id}=opts.attempt
  route.attempt={set,id}
  route.fromExamList=current?.screen==='exam'&&!current.attempt
 }
 if(to==='study'&&opts)route.practice=opts
 if(route.attempt&&current?.attempt){
  route.fromExamList=current.fromExamList
  history.replaceState(route,'')
 }else if(current?.screen&&(current.screen!==to||route.attempt))history.pushState(route,'')
 else history.replaceState(route,'')
 renderPage(to,opts)
}
function restorePage(route){
 if(route?.screen!=='home'&&!Object.hasOwn(menus,route?.screen))return go('home')
 if(route.attempt){
  const saved=S.exams[route.attempt.set]
  if(saved&&saved.id===(route.attempt.id??route.attempt.until))return renderPage('exam',{attempt:saved})
  // A stale Forward entry must never start or submit a second attempt.
  history.replaceState({screen:'exam'},'')
 }
 let practice=route.practice
 if(route.screen==='study'&&practice&&!practice.extra){
  // History entries can predate a syllabus change. Never restore their old text.
  const q=activeQuestion(practice.id)||(S.wrong[practice.id]?.q?.ch===4?S.wrong[practice.id].q:null)
  if(!q||practice.sheet&&!drillById.has(q.id)){
   const screen=practice.sheet?'sheets':'review'
   history.replaceState({screen},'')
   return renderPage(screen)
  }
  practice={...q,sheet:!!practice.sheet,quick:practice.quick&&quickOrder.includes(q.id)}
 }
 renderPage(route.screen,practice)
}
function renderPage(to,opts){
 pauseExam(false)
 if(pop.open)pop.close()
 clearInterval(playTimer);if(worker){worker.terminate();worker=null}
 document.body.classList.remove('drawer');page=to
 main.className=page
 if(to==='study'){item=opts||currentLesson();mode=opts?(item.sheet?'sheet':item.extra?'extra':'review'):'study';answered=false;study()}
 else ({home:homePage,sheets:sheetHome,review,dict,lab,exam:examPage,library}[to])(opts)
 frame();scrollTo(0,0)
}
function jump(id){if(!lessonById.has(id))return contents();S.pos=id;save();go('study')}
function sheetHome(){
 const last=drills.find(q=>q.id===S.lastSheet)
 const next=last&&!S.sheetDone[last.id]?last:drills.slice(drills.indexOf(last)+1).find(q=>!S.sheetDone[q.id])||drills.find(q=>!S.sheetDone[q.id])
 main.innerHTML='<h1>학습지 연습</h1><p class="lead">학습지 8개에서 시험 범위에 맞춰 골랐어. 문항 번호는 원본 학습지 기준이야.</p><div class="between"><b>'+num(S.sheetDone)+' / '+drills.length+'문제</b>'+btn('arrow-right',next?next.ch+'장 '+next.section+' '+(last?'이어 풀기':'시작하기'):'처음부터 풀기','openDrill('+(next||drills[0]).id+')','primary')+'</div><progress max="'+drills.length+'" value="'+num(S.sheetDone)+'"></progress>'+[...new Set(drills.map(q=>q.ch))].map(ch=>{
 const list=drills.filter(q=>q.ch===ch)
 return '<details '+(last?.ch===ch?'open':'')+'><summary><span class="number">'+ch+'</span>'+names[ch]+'<small>'+list.filter(q=>S.sheetDone[q.id]).length+' / '+list.length+'</small>'+icon('chevron-down')+'</summary>'+list.map(q=>btn(S.sheetDone[q.id]?'circle-check':'pencil-line',q.section+'　'+q.title,'openDrill('+q.id+')')).join('')+'</details>'
 }).join('')+'<div class="row shortcuts"><a class="soft out" href="assets/workbook.pdf?v=8" target="_blank" rel="noopener">'+icon('file-text')+'핵심 40제 PDF</a>'+btn('file-text','학습지 원본 열기',"go('library');shelf(2)",'soft')+'</div>'
}
function openDrill(id){
 const q=drillById.get(id)
 if(!q)return go('sheets')
 S.lastSheet=id;save();go('study',{...q,sheet:true})
}
function questionPager(previous,next,label='다음 문제',primary=false){
 const back=previous?btn('arrow-left','이전 문제',previous,'prev'):'<button class="prev" disabled>'+icon('arrow-left')+'이전 문제</button>'
 return '<div class="between pager">'+back+btn('',label+icon('arrow-right'),next,primary?'next primary':'next')+'</div>'
}
let reviewQueue=[]
function studyPager(){
 let first,last,exit
 if(mode==='review'){
  if(!reviewQueue.some(q=>q.id===item.id))reviewQueue=Object.values(S.wrong).map(v=>v.q)
  first=item.id===reviewQueue[0]?.id
  last=item.id===reviewQueue.at(-1)?.id
  exit='오답 노트'
 }else if(mode==='sheet'||item.parentSheet){
  const id=item.parentSheet||item.id
  if(item.quick){
   first=id===quickOrder[0];last=id===quickOrder.at(-1);exit='홈으로'
  }else{
   first=id===drills[0].id;last=id===drills.at(-1).id;exit='학습지 목록'
  }
 }else{
  first=S.pos===lessons[0].id;last=S.pos===lessons.at(-1).id;exit='전체 목차'
 }
 return questionPager(first?null:'step(-1)','step(1)',last?exit:'다음 문제',answered)
}
function step(n){
 if(mode==='review'){
  const next=reviewQueue[reviewQueue.findIndex(q=>q.id===item.id)+n]
  if(!next)return go('review')
  go('study',next)
 }else if(mode==='sheet'||item.parentSheet){
  if(item.quick){
   const next=quickOrder[quickOrder.indexOf(item.parentSheet||item.id)+n]
   if(!next)return go('home')
   openWorkbook(next)
  }else{
   const pos=drills.findIndex(q=>q.id===(item.parentSheet||item.id))
   openDrill(drills[pos+n]?.id)
  }
 }else{
  const q=lessons[lessons.indexOf(currentLesson())+n]
  if(!q)return contents()
  jump(q.id)
 }
 if(matchMedia('(pointer:fine)').matches)$('#answer')?.focus({preventScroll:true})
}
function contents(){
 pauseExam()
 document.body.classList.remove('drawer')
 const sel=page==='study'?item.ch:null
 dialog('전체 목차',studyChapters.map(c=>'<details '+(sel===c?'open':'')+'><summary><span class="number">'+c+'</span>'+names[c]+'<small>'+count(c)+' / '+chap(c).length+'</small>'+icon('chevron-down')+'</summary>'+chap(c).map(t=>btn(S.correct[t.id]?'circle-check':t.id===S.pos?'circle-play':'pencil-line',t.title,'jump('+t.id+')',t.id===S.pos?'current':'')).join('')+'<p class="note">'+refs[c]+'</p></details>').join(''))
 if(page==='exam'&&exam)pop.querySelector('.dialogbody').insertAdjacentHTML('afterbegin',btn('arrow-left','모의고사 목록',"go('exam')",'soft'))
 const open=pop.querySelector('details[open]');if(open)pop.scrollTop=Math.max(0,open.offsetTop-96)
}
const aliases={tuple:'튜플',list:'리스트',dict:'딕셔너리',set:'집합',array:'배열',class:'클래스',int:'정수',float:'실수',str:'문자열',넘파이:'배열',numpy:'배열',step:'range',스텝:'range',레인지:'range',인덱싱:'인덱스',파라미터:'매개변수',인수:'인자',메소드:'메서드',return문:'return',반복문:'for와 in',i:'변수',불리언:'비교 연산자',불변:'튜플',파이썬:'인터프리터',루프:'for','//':'나눗셈','%':'나머지','@':'행렬 곱',축:'axis',쉐이프:'shape',쉐입:'shape',어펜드:'append',익스텐드:'extend',프린트:'print',elif:'if와 elif',if:'조건문'}
const tidy=t=>t.toLowerCase().replace(/[()\s]/g,'')
const keys=Object.keys(terms)
function resolve(t){let s=tidy(t);return Object.hasOwn(aliases,s)?aliases[s]:keys.find(k=>tidy(k)===s)}
function related(k){return lessons.find(l=>l.title===k)||lessons.find(l=>l.tags.includes(k))||chap(terms[k]?.[2])[0]}
function defbody(k,link=true){
 let [d,e,c]=terms[k]||['','',0],l=related(k)
 return '<p>'+esc(d)+'</p>'+(e?'<div class="example">'+esc(e)+'</div>':'')+(k==='튜플'?'<div class="compare"><div>리스트 [1, 2]<br>첫 칸 변경 가능</div><div>튜플 (1, 2)<br>첫 칸 변경 불가</div></div>':'')+(link&&l?btn('arrow-right',c+'장 관련 문제 풀기','jump('+l.id+')','soft'):'')
}
function define(k){k=resolve(k)||k;if(Object.hasOwn(terms,k))dialog(k,defbody(k));else go('dict',k)}
function dict(s=''){main.innerHTML='<h1>용어 사전</h1><div class="query">'+icon('search')+'<input aria-label="용어 검색" id="search" placeholder="튜플, range, 행렬 곱…" oninput="showTerms(this.value)"></div><div class="row shortcuts">'+['튜플','in','인덱스','매개변수','axis'].map(termBtn).join('')+'</div><div id="words"></div>';$('#search').value=s;showTerms(s)}
function showTerms(s){
 const top=resolve(s),v=tidy(s),list=keys.filter(k=>k===top||tidy(k+terms[k].join('')).includes(v)).sort((a,b)=>a===top?-1:b===top?1:terms[a][2]-terms[b][2])
 $('#words').innerHTML='<p class="note">'+list.length+'개 항목</p>'+list.map(k=>btn('','<span><b>'+esc(k)+'</b><small>'+esc(terms[k][0])+'</small></span>'+icon('chevron-right'),'define('+JSON.stringify(k)+')','line')).join('')+(!list.length?'<p>짧은 단어로 다시 찾아 봐. 예를 들어 “인덱스”라고 써 봐.</p>':'')
}
function paint(code){
 const parts=code.split(/('[^'\n]*'|"[^"\n]*"|#[^\n]*|\b(?:for|return|def|if|elif|else|in|or|and|not|break|continue|import|from|as|with|try|except|finally|raise|class|while|lambda|global)\b|\b(?:len|list|range|print|int|type|str|set|dict|sorted|zip|map|all|any|iter|next|filter|sum|isinstance)\b|\b\d+(?:\.\d*)?)/g)
 return parts.map((x,i)=>i%2?'<span class="'+(/^['"]/.test(x)?'str':x[0]==='#'?'comment':/^\d/.test(x)?'num':/^(len|list|range|print|int|type|str|set|dict|sorted|zip|map|all|any|iter|next|filter|sum|isinstance)$/.test(x)?'fun':'kw')+'">'+esc(x)+'</span>':esc(x)).join('')
}
function codeView(q,canRun=false){
 return q.code?'<section class="code">'+(canRun&&runnable(q)?btn('play','실행해 보기','openCode()','run'):'')+'<pre>'+q.code.split('\n').map((l,i)=>'<span class="codeline"><i>'+(i+1)+'</i>'+paint(l)+'</span>').join('')+'</pre></section>':''
}
const runnable=q=>q.code&&!q.code.includes('□')&&!q.code.includes('㉠')&&q.id!==4001&&!q.code.includes('input(')&&!(q.ch===12&&!q.code.includes('print'))
function openCode(){S.help[item.id]=1;save();go('lab',(item.code.includes('np.')&&!item.code.includes('import numpy')?'import numpy as np\n':'')+item.code)}
function jumpLine(){
 return '<div class="numberline"><div class="between"><code>range(1, 10, 2)</code>'+btn('play','순서 보기','demo()','ghost')+'</div><div class="ticks" id="ruler">'+Array.from({length:10},(_,i)=>'<div class="tick '+(i%2?'':"chosen")+(i===9?' cut':'')+'">'+(i%2===0&&i<8?'<svg viewBox="0 0 100 36" preserveAspectRatio="none"><path d="M1 35 Q50 -20 99 35 M89 32 L99 35 L97 25"/></svg>':'')+'<span>'+(i+1)+'</span></div>').join('')+'</div><div class="between" id="legend"><span>1부터 시작</span><span>2씩 이동</span><span>10은 제외</span></div></div>'
}
function demo(){
 clearInterval(playTimer);let ticks=[...document.querySelectorAll('#ruler .chosen')],i=0
 const tick=()=>{ticks.forEach((x,j)=>{x.classList.toggle('muted',j>i);x.classList.toggle('live',j===i)});if(i++===5)clearInterval(playTimer)}
 tick();playTimer=setInterval(tick,730)
}
function rowTerms(q){return '<div class="row shortcuts">'+q.tags.map(termBtn).join('')+'</div>'}
function study(){
 const q=item
 main.innerHTML='<section class="intro">'+(mode==='sheet'&&q.quick?btn('arrow-left','홈으로',"go('home')",'back')+'<small>핵심 40제 PDF · '+(workbook.indexOf(q.id)+1)+'번</small>':mode==='sheet'?btn('arrow-left','학습지 목록',"go('sheets')",'back'):mode!=='study'?btn('arrow-left' ,'본 학습으로','go(\'study\')','back'):'')+'<h1>'+esc(q.title)+'</h1><p class="lead">'+esc(q.desc||'전에 헷갈린 문제야. 답을 보지 않고 다시 떠올려 보자.')+'</p>'+(q.id===22?jumpLine():q.ex?'<div class="example">'+esc(q.ex)+'</div>':'')+'</section><section class="problem"><h2>'+esc(q.q)+'</h2>'+codeView(q,true)+optionText(q)+'<div id="log" aria-live="polite"></div><div id="reply"></div></section>'
 $('#reply').innerHTML='<form id="answerForm"><input id="answer" maxlength="500" aria-label="답 또는 질문" placeholder="답을 쓰거나 궁금한 걸 물어봐" autocomplete="off" autocapitalize="off" spellcheck="false"><button type="submit" class="primary">보내기'+icon('corner-down-left')+'</button></form><div class="between helpbar"><div class="row">'+btn('lightbulb','힌트','hint()')+btn('book-open','용어 보기','dictionaryHere()')+'</div>'+btn('eye','풀이 보기','reveal()')+'</div>'
 $('#reply').insertAdjacentHTML('beforeend',studyPager())
 const a=$('#answer');a.value=S.drafts[item.id]||''
 a.oninput=()=>{S.drafts[item.id]=a.value;save()};$('#answerForm').onsubmit=e=>{e.preventDefault();if(a.value.trim())send(a.value.trim());else a.focus()}
}
function dictionaryHere(){dialog('이 문제에 나오는 말',rowTerms(item)+item.tags.map(k=>'<h3>'+esc(k)+'</h3>'+defbody(k,false)).join('')+btn('search','전체 사전 열기',"go('dict')",'soft'))}
function say(who,body){$('#log').insertAdjacentHTML('beforeend','<div class="turn '+who+'">'+body+'</div>')}
const tokens=v=>String(v).normalize('NFC').replace(/[‘’“”'"\`()[\]{},，、·→]/g,' ').replace(/−/g,'-').trim().split(/\s+/).filter(Boolean)
function correct(q,v){
 v=String(v).normalize('NFC').trim()
 if(!v)return false
 if(q.a[0]===',')return [',','，','쉼표','콤마'].includes(v)
 if(q.a[0]==='m[:, 1]')return ['m[:,1]','m[::,1]','m[0:2,1]','m[:,-2]'].includes(v.replace(/\s/g,''))
 if(q.a[0]==='name, age=20')return v.replace(/\s/g,'')==='name,age=20'
 if(q.a[0]==='::-1')return q.a.includes(v.replace(/\s/g,'').replace(/^a\[(.*)\]$/,'$1'))
 if(q.id===1010||q.id===1011)v=v.replace(/\bnp\./g,'')
 if(q.id===1005&&v==='5')return false
 if(q.a[0]==='= ==')return /^(?:=)(?:\s+|\s*[,/]\s*)==$/.test(v)
 if(q.a[0]==='& | -')return v.replace(/[\s,]/g,'')==='&|-'
 const cv=x=>tokens(x).map(t=>q.ch===12&&/^-?\d+(\.\d*)?$/.test(t)&&q.id!==1005?String(Number(t)):t).join(' ')
 if(q.multi)return [...v.replace(/[\s,·]/g,'')].sort().join('')===q.a[0]
 if(q.opts?.length)return String(v).trim()===q.a[0]
 return q.a.some(a=>cv(v)===cv(a)||(/[가-힣]/.test(a))&&tidy(v)===tidy(a)||(/^(True|False|None|int|float|tuple|str|dict|list|ndarray|KeyError|ValueError)( (True|False|None|int|float|tuple|str|dict|list|ndarray))*$/.test(a)&&cv(v).toLowerCase()===cv(a).toLowerCase()))
}
function rangeInfo(q){
 let m=q.code.match(/^for i in range\(([\d, \-]+)\):\s+print\(i\)$/)
 if(!m)return
 let ar=m[1].split(',').map(Number)
 return ar.length===1?[0,ar[0],1]:[ar[0],ar[1],ar[2]||1]
}
function problemHint(q,v=''){
 const nums=rangeInfo(q),actual=tokens(v),expect=tokens(q.a[0])
 if(v&&expect.some(t=>/^\d+\.0$/.test(t))&&actual.length===expect.length&&expect.every((t,i)=>t===actual[i]||Number(t)===Number(actual[i])))return '계산은 맞아. / 또는 평균의 결과는 실수야. 딱 나누어떨어져도 소수점 아래 0까지 적어 봐.'
 if(v&&q.title==='간격만 바꾸기')return '첫 줄은 10에서 1씩 빼고 5 직전에 멈춰. 다음 줄은 다시 10부터 2씩 빼고 1 직전에 멈춰.'
 if(v&&q.title==='벡터 더하기')return '가로 성분끼리 2+4, 세로 성분끼리 3+5를 각각 계산해 봐.'
 if(v&&q.title==='한 열 고르기')return '행은 전부라서 콜론 하나, 그 뒤에 쉼표와 열 번호가 와. 첫 열 번호는 0이야.'
 if(nums){
  const [start,end,step]=nums
  if(actual.length&&actual[0]!==String(start))return '시작은 '+start+'이야. 첫 숫자부터 다시 적어 봐.'
  if(actual.length>expect.length&&expect.every((t,i)=>t===actual[i]))return '앞의 '+expect.length+'개는 맞았어. 끝값 '+end+'에 닿거나 지나면 멈춰. 뒤에 더 쓴 값만 빼 봐.'
  if(actual.length>1&&actual[1]-actual[0]!==step)return '첫 숫자는 맞았어. 간격이 '+step+'이니 '+start+'에서 '+Math.abs(step)+(step>0?'만큼 더해':'만큼 빼')+' 봐.'
  if(actual.length&&actual.every((t,i)=>expect[i]===t))return '여기까지 맞았어. 마지막에 쓴 '+actual.at(-1)+'에서 한 번 더 움직여도 끝값 '+end+'에 닿지 않아.'
  return start+'부터 시작해서 '+Math.abs(step)+(step>0?'씩 더해. ':'씩 빼. ')+end+'에 닿거나 지나기 직전에 멈춰.'
 }
 if(v&&expect.length>1){
  const i=expect.findIndex((x,j)=>actual[j]!==x)
  if(i>0)return '앞의 '+i+'개는 맞아. '+(i+1)+'번째부터 확인해 봐. '+q.desc
  if(i<0)return '맞는 값 뒤에 더 쓴 내용이 있어. 출력하는 줄만 세어 봐.'
 }
 return q.hint||({'축별 평균':'열이 세 개야. 먼저 위아래의 10과 40을 더해서 2로 나눠 봐.','두 가지 곱셈':'두 번째 계산은 왼쪽의 첫 행 1, 2와 오른쪽의 첫 열 5, 7을 사용해.','튜플':'위치는 0부터 세. 길이는 원소를 전부 세면 돼.','continue와 break':'짝수는 무시해. 7 이하인 홀수에만 동그라미를 쳐 봐.','반환값':'안쪽 print와 바깥 print가 한 번씩 실행돼.','리스트와 배열':'두 번째 출력에서는 첫 번째 결과를 쓰지 않아. 원래 배열에 3을 더해.'}[q.title])||q.ex||q.desc||'보기마다 맞는지 따로 판정하고 참인 것만 골라 봐.'
}
function helpFocus(){save();$('#answer')?.focus({preventScroll:true});$('#reply').scrollIntoView({block:'nearest'})}
function hint(){S.help[item.id]=1;say('guide',esc(problemHint(item)));helpFocus()}
const comparisons=[
 [/튜플|tuple/i,/리스트|list/i,'리스트는 만든 뒤에 칸을 바꿀 수 있어. 튜플은 한 번 정한 칸을 바꿀 수 없어.','a = [2, 3]이면 a[0] = 9가 돼.\nb = (2, 3)이면 b[0] = 9에서 TypeError가 나.'],
 [/append|어펜드/i,/extend|익스텐드/i,'append는 받은 것을 통째로 한 칸에 넣어. extend는 하나씩 꺼내서 각각 한 칸에 넣어.','[1]에서 [2, 3]을 붙일 때\nappend → [1, [2, 3]]   길이 2\nextend → [1, 2, 3]   길이 3'],
 [/break|브레이크/i,/continue|컨티뉴/i,'break는 반복을 끝내. continue는 이번 차례 뒷부분만 건너뛰어.','1, 2, 3을 찍기 전에 2에서 만난다면\nbreak → 1\ncontinue → 1 3'],
 [/return|리턴/i,/print|프린트/i,'print는 화면에 보여 줘. return은 함수를 끝내고 값을 호출한 곳에 보내.','함수 안에서 print(3)만 하면 3이 보이지만 함수의 반환값은 None이야. return 3을 쓰면 그 3으로 덧셈도 할 수 있어.'],
 [/axis|축/i,/0.*1|1.*0|행.*열|열.*행/,'축 번호는 사라질 방향이야. 2행 3열에서 0번 축을 없애면 열 3개가 남아.','axis=0 → 위아래를 묶어 열별 계산\naxis=1 → 좌우를 묶어 행별 계산'],
 [/==/,/\bis\b/i,'==는 값이 같은지, is는 같은 대상을 가리키는지 비교해.','a = [1]과 b = [1]을 따로 만들면\na == b → True\na is b → False'],
 [/arange/i,/linspace/i,'arange는 간격, linspace는 만들 개수를 지정해.','arange(0, 6, 2) → 0 2 4\nlinspace(0, 6, 3) → 0 3 6'],
 [/전달인자|인수|인자/,/매개변수/,'함수를 만들 때 붙이는 이름은 매개변수, 부를 때 넘기는 값은 인자야.','def f(x)에서 x는 매개변수야.\nf(7)에서 7은 인자야.']
]
function ask(v){
 const pair=comparisons.find(([x,y])=>x.test(v)&&y.test(v))
 if(pair){S.help[item.id]=1;say('guide',esc(pair[2])+'<div class="example">'+esc(pair[3])+'</div>');return helpFocus()}
 if(/왜|어떻|모르겠|쉽게|설명|이해|다시/.test(v)&&!/[a-z]|[가-힣]+(은|는|이|가) 뭐/i.test(v)&&rangeInfo(item)){
  const [a,b,d]=rangeInfo(item)
  S.help[item.id]=1;say('guide','i에 처음 들어가는 숫자는 '+a+'이야. 그다음에는 '+a+(d>0?' + ':' − ')+Math.abs(d)+' = '+(a+d)+'가 들어가. 같은 방식으로 다음 수를 찾아 봐. '+b+(d>0?' 이상':' 이하')+'이면 쓰지 않고 멈춰.');return helpFocus()
 }
 const t=v.replace(/(이란|란|이랑|는|은|이|가|을|를)?\s*(뭐.*|무엇.*|뜻.*|설명.*|알려.*|어떻.*|몰라.*|헷갈.*|다시.*|쉽게.*|궁금.*|\?+)$/,'').trim()
 let k=resolve(t)
 if(/(?:^|\s)in(?:은|는|이|가|의|\s|$)/i.test(t))k='in'
 if(/(?:^|\s)i(?:은|는|이|가|의|\s|$)/.test(t)&&!k)k='변수'
 if(!k&&t.length>1)k=[...keys,...Object.keys(aliases)].sort((a,b)=>b.length-a.length).find(k=>k.length>1&&tidy(t).includes(tidy(k)))
 k=k&&resolve(k)
 if(/힌트|모르겠|몰라|모르겟|어려워|모르겄|도와|어렵/.test(v))return hint()
 if(/풀이|답 알려|정답 알려/.test(v))return reveal()
 if(k&&terms[k]){S.help[item.id]=1;say('guide','<b>'+esc(k)+'</b>'+defbody(k,false))}
 else if(/왜|어떻게|다시|쉽게|이해|설명/.test(v)){S.help[item.id]=1;say('guide',esc(problemHint(item))+(item.ex&&item.ex!==problemHint(item)?' '+esc(item.ex):''))}
 else say('guide','여기서는 교재 용어와 지금 푸는 문제에 대해 답할 수 있어. 아래 단어를 누르거나 “튜플이 뭐야?”처럼 물어봐.'+rowTerms(item))
 helpFocus()
}
function remember(q,v){S.wrong[q.id]={q:{...q,sheet:false,extra:false,quick:false},v};save()}
function send(v){
 if(answered)return
 delete S.drafts[item.id];$('#answer').value=''
 say('mine',esc(v));const q=item,yes=correct(q,v)
 if(!yes&&(/[\?？]|뭐|무엇|왜|어떻|힌트|모르|해설|설명|다시|풀이|알려|몰라|이해|뜻|쉽게|어려워|도와|헷갈|차이|비교|다른 점|달라|란$/.test(v)||resolve(v)&&!q.a.some(a=>/[a-z가-힣]/i.test(a))))return ask(v)
 S.attempts[q.id]=(S.attempts[q.id]||0)+1
 if(yes){
  delete S.wrong[q.id]
  if(lessonById.has(q.id))S.correct[q.id]=true
  if(drillById.has(q.id))S.sheetDone[q.id]=true
  const suffix=S.help[q.id]?'도움을 받고 풀었어. 잠시 뒤 한 번 더 풀어 봐.':''
  delete S.help[q.id]
  say('ok','<b>'+icon('circle-check')+'맞았어</b> '+esc(q.why)+(suffix?'<small>'+suffix+'</small>':''))
  finishQ()
 }else{
  remember(q,v);say('guide','<b>다시 해 보자</b> '+esc(problemHint(q,v))+'<small>오답 노트에 담았어. 맞히면 자동으로 빠져.</small>');frame();helpFocus()
 }
}
function reveal(){if(answered)return;let q=item;S.help[q.id]=1;remember(q,S.wrong[q.id]?.v||'풀이 확인');say('guide','<b>정답</b> <code>'+esc(q.a[0])+'</code><p>'+esc(q.why)+'</p>');finishQ()}
function finishQ(){answered=true;delete S.drafts[item.id];save();frame()
 $('#reply').innerHTML='<div class="between actions">'+btn('rotate-ccw',rangeInfo(item)?'비슷한 문제':'다시 풀기','again()','soft')+rowTerms(item)+'</div>'+studyPager()
 $('#reply .primary').focus({preventScroll:true});$('#reply').scrollIntoView({block:'nearest'})
}
function again(){let q=item,m=rangeInfo(q)
 if(!m)return go('study',mode==='study'?null:q)
 let sign=Math.sign(m[2]),d=sign*(1+Math.floor(Math.random()*3)),start=sign<0?14:1+Math.floor(Math.random()*5)
 if(start===m[0])start++
 const len=3+Math.floor(Math.random()*4),stop=start+d*len
 const vals=Array.from({length:len},(_,i)=>start+d*i)
 go('study',{...q,sheet:false,parentSheet:q.sheet?q.id:q.parentSheet,id:'r'+start+'_'+stop+'_'+d,title:'range 한 번 더',desc:'시작은 포함하고 끝은 제외해. 세 번째 숫자만큼 움직여.',extra:true,ex:'',code:'for i in range('+[start,stop,d].join(', ')+'):\n    print(i)',a:[vals.join(' ')],why:'첫 값 '+start+'에서 간격 '+d+'로 이동해. 마지막 값은 '+vals.at(-1)+'이야.'})
}
function review(){const rows=Object.entries(S.wrong);reviewQueue=rows.map(([,v])=>v.q);main.innerHTML='<h1>오답 노트</h1><p class="lead">'+(rows.length?'헷갈린 '+rows.length+'문제야. 다시 맞히면 목록에서 빠져.':'아직 다시 풀 문제가 없어. 틀리거나 풀이를 먼저 본 문제를 여기 모아 둘게.')+'</p>'+rows.map(([id,{q,v}])=>btn('rotate-ccw','<span><b>'+q.ch+'장 · '+esc(q.title)+'</b><small>내 답　'+esc(v)+'</small></span>'+icon('arrow-right'),"go('study', S.wrong["+JSON.stringify(id)+"].q)",'line')).join('')+btn('arrow-right','학습 이어가기',"go('study')",'soft')}
