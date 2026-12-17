// Kept for people resuming an in-progress fixed exam from an older version.
const tests=[
[1,'파이썬을 대화창에서 실행하는 방식은?','인터프리터 방식/문서 편집 방식/파일 압축 방식/수동 정렬 방식','1','대화창에서 한 줄씩 입력한 코드를 실행할 수 있어.'],
[2,'옳은 설명을 모두 골라 봐.','input()의 결과는 문자열이다./0.1+0.2 == 0.3 은 True다./문자열에 3을 곱하면 세 번 반복된다./10 // 4는 2.5다.','ㄱㄷ','부동소수점 오차가 있고 정수끼리 //는 내림한 몫만 줘.'],
[3,'어떤 글자가 출력될까?','A/B/AB/아무것도 없음','1','처음 참이 된 블록만 실행돼.',"x = 12\nif x > 8: print('A')\nelif x > 5: print('B')"],
[4,'옳은 설명을 모두 골라 봐.','range(3)의 첫 값은 0이다./break는 이번 차례만 건너뛴다./range(3, 3)은 한 번 실행된다./continue는 다음 차례로 넘어간다.','ㄱㄹ','break는 반복을 끝내. 시작과 끝이 같은 range는 비어 있어.'],
[5,'일반 위치 매개변수 중 문법 오류가 나는 것은?','def f(a, b=2):/def f(a=1, b=2):/def f(a=1, b):/def f(*args):','3','이 예시에서는 기본값이 있는 매개변수 다음에 기본값 없는 매개변수가 올 수 없어.'],
[6,'다른 세 개와 결과가 다른 것은?','a[3:]/a[-2:]/a[3:5]/a[-2:-1]','4','마지막 것은 4 하나만 남아. 나머지는 4와 5가 남아.','a = [1, 2, 3, 4, 5]'],
[7,'옳은 설명을 모두 골라 봐.','(1,)은 튜플이다./{}는 빈 집합이다./딕셔너리의 in은 키를 검사한다./집합은 중복 원소를 여러 개 저장한다.','ㄱㄷ','빈 집합은 set()이고 같은 원소는 한 번만 남아.'],
[8,'1부터 6까지 전부 나올 수 없는 것은?','randint(1,6)/randrange(1,7)/randrange(1,6)/choice([1,2,3,4,5,6])','3','randrange의 끝값은 제외돼서 6이 안 나와.','from random import *'],
[3,'n이 12일 때 참인 식을 모두 골라 봐.','n % 2 == 0/n > 12/n % 3 == 0/10 <= n < 12','ㄱㄷ','12는 2와 3으로 모두 나누어떨어져. 12보다 크거나 작지는 않아.'],
[10,'덧셈 연산을 구현하는 이름은?','__init__/__str__/__eq__/__add__','4','__eq__는 동등 비교, __str__은 문자열 변환에 쓰여.'],
[11,'홀수만 남기는 함수는?','map/filter/all/any','2','filter에 홀수 판별 함수를 전달하면 참인 값만 남아.'],
[12,'옳은 설명을 모두 골라 봐.','행렬 곱은 @로 계산한다./a.size는 차원 수다./shape은 튜플이다./2차원에서 axis=0으로 평균을 내면 열별로 남는다.','ㄱㄷㄹ','size는 전체 원소 수, ndim은 차원 수야.'],
[6,'리스트의 맨 끝 원소를 꺼내면서 그 값을 돌려주는 코드는?','a.sort()/a.pop()/a.append(3)/a.reverse()','2','인덱스를 생략한 pop()은 맨 끝 값을 꺼내서 반환해.','a = [1, 2, 3]']
].map(([ch,q,os,a,why,code=''],i)=>({id:2000+i,ch,q,opts:os.split(/(?<!\/)\/(?!\/)/),multi:a.startsWith('ㄱ'),a:[a],why,code,title:names[ch]}))
const extraExam=[
[2,'print(19 // 4, 19 % 4)','4 3','4를 네 번 빼면 3이 남아.'],
[4,'for i in range(9, 2, -2):\n    print(i)','9 7 5 3','2를 빼며 내려가. 1은 2보다 작아서 제외해.'],
[4,'s = 0\nfor i in range(6):\n    if i == 2: continue\n    if i == 5: break\n    s += i\nprint(s)','8','0, 1, 3, 4만 더해.'],
[5,'def f(x, y=2):\n    return x ** y\nprint(f(3), f(2, 4))','9 16','3의 제곱과 2의 네제곱이야.'],
[6,'a = [10, 20, 30, 40, 50]\nprint(a[4:0:-2])','50 30','4번과 2번을 읽고 0번은 빼.'],
[7,"d = {'a': 2, 'b': 4}\nd['a'] = 6\nprint(len(d), sum(d.values()))",'2 10','같은 키에 대입하면 값만 바뀌어.'],
[8,'import math\nprint(math.floor(-1.4), math.ceil(-1.4))','-2 -1','내림은 수직선 왼쪽으로, 올림은 오른쪽으로 가.'],
[7,"a = {1, 2, 3}\nb = {2, 3, 4}\nprint(len(a & b), len(a | b))",'2 4','공통 원소는 2와 3이고 전체 원소는 1, 2, 3, 4야.'],
[10,'class Box:\n    def __init__(self): self.n = 0\na, b = Box(), Box()\na.n = 7\nprint(a.n, b.n)','7 0','인스턴스마다 n이 따로 있어.'],
[11,'print([n + 2 for n in range(3)])','2 3 4','0, 1, 2에 각각 2를 더해.'],
[12,'m = np.array([[2, 4], [8, 10]])\nprint(m.mean(axis=0))','5 7','(2+8)/2와 (4+10)/2야.'],
[12,'m = np.arange(12).reshape(3, 4)\nprint(m[2, 1], m.size)','9 12','마지막 행은 8부터 시작하고 칸 수는 12개야.']
].map(([ch,code,a,why],i)=>({ch,title:names[ch],code,q:'출력을 순서대로 써 봐.',a:[a],why,id:3000+i}))
const applied=['2:B','2:D3','3:2-4','3:3-2','4:B3','4:B4','4:C2','5:B3','5:D','6:C3','6:C4-2','7:2','10:6','12:4','12:6'].map((key,i)=>{
 const q=drills.find(q=>q.ch+':'+q.section===key)
 return {...q,id:5000+i,drillId:q.id}
})
const legacyFull=tests.flatMap((t,i)=>[t,extraExam[i],applied[i],i===5?applied[13]:i===11?applied[14]:null]).filter(Boolean)
const legacyDrills=applied.map(q=>q.drillId)
const examLength=set=>set===0?mock.length:fullLength
function questionsFor(attempt){
 if(attempt.set===0)return mock
 return attempt.ids?attempt.ids.map(id=>worksheetById.get(id)):legacyFull
}
function retireExam(set){
 if(set===1)S.previousFull=S.exams[set].ids||legacyDrills
 delete S.exams[set]
 save()
}
const optionText=q=>q.opts?.length?'<div class="opts">'+q.opts.map((o,i)=>'<p>'+(q.multi?'ㄱㄴㄷㄹ'[i]:i+1)+'　'+esc(o)+'</p>').join('')+'</div><small>'+(q.multi?'기호를 모두 입력해 줘. 예) ㄱ ㄴ':'번호 하나를 입력해 줘.')+'</small>':''
const examNames=['15분 미니 모의고사','50분 학습지 모의고사']
const duration=[15,50]
// Only the open, visible test has a running clock. Stored attempts are frozen.
S.exams??={}
function migrateAttempts(){
 let changed=false
 if(S.exam){
  S.exams[S.exam.set]??=S.exam
  delete S.exam
  changed=true
 }
 for(const attempt of Object.values(S.exams)){
  if(attempt.until==null)continue
  // The previous version used the deadline as the history entry's identifier.
  attempt.id=attempt.until
  attempt.remainingMs=Math.max(0,attempt.until-Date.now())
  delete attempt.until
  changed=true
 }
 if(changed)save()
}
migrateAttempts()

// Use current question content even when an older history entry or review is restored.
const activeQuestions=new Map([...lessons,...worksheetPool,...mock,...legacyFull].map(q=>[q.id,q]))
function activeQuestion(id){
 const q=activeQuestions.get(id)
 if(!q)return
 return q.tags?q:{...q,tags:chap(q.ch)[0].tags}
}
function updateSyllabus(){
 const changed=S.syllabus!==8
 const replaced=new Set([4067,4073,4077,4079,1007,1008,2008,2012,3007])
 const choices=new Map([[6702,6707],[7103,7107],[7105,7108]])
 const invalid=id=>!activeQuestions.has(id)||changed&&replaced.has(id)
 // Replaced questions retain their slot but never inherit another question's answer.
 for(const a of Object.values(S.exams)){
  if(a.ids)a.ids=a.ids.map(id=>choices.get(id)??id)
  for(const key of Object.keys(a.ans))if(invalid(Number(key)))delete a.ans[key]
 }
 if(changed){
  S.known=S.known.filter(i=>i!==22)
  if(S.previousFull)S.previousFull=S.previousFull.filter(id=>!invalid(id))
  S.syllabus=8
 }
 for(const store of [S.correct,S.sheetDone,S.help,S.drafts,S.attempts,S.wrong]){
  for(const key of Object.keys(store)){
   if(/^r-?\d+_-?\d+_-?\d+$/.test(key))continue
   const id=Number(key)
   if(invalid(id))delete store[key]
   else if(store===S.wrong)store[key].q={...activeQuestion(id),sheet:false,extra:false}
  }
 }
 if(!lessonById.has(S.pos)){
  const target=S.pos===49?7:S.pos>=56&&S.pos<=62?10:12
  S.pos=(chap(target).find(q=>!S.correct[q.id])||chap(target)[0]).id
 }
 if(changed)save()
}
updateSyllabus()
let deadline=null
const timeText=ms=>{
 const seconds=Math.ceil(ms/1000)
 return Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0')
}
const answeredCount=attempt=>Object.values(attempt.ans).filter(x=>x.trim()).length
const isCurrentExam=()=>page==='exam'&&exam&&S.exams[exam.set]===exam
const runningExam=()=>isCurrentExam()&&deadline!==null
const leftNow=()=>Math.max(0,deadline-performance.now())
const resetButton=set=>btn('rotate-ccw','초기화','confirmReset('+set+')','reset-exam')
function examPage({attempt,run=false}={}){
 exam=attempt
 if(exam){
  if(!exam.remainingMs)return grade()
  if(run&&!document.hidden)return resumeExam()
  return showPaused()
 }
 const rows=examNames.map((title,i)=>{
  const saved=S.exams[i],total=examLength(i)
  const info=saved?answeredCount(saved)+' / '+total+'문제 작성 · '+(saved.pos+1)+'번에서 저장':total+'문제 · '+(i?'학습지 8개에서 5문제씩 무작위 출제':'단답형, 합답형, 빈칸 · 범위 반영')
  const status=saved?.remainingMs?'이어 풀기<small>'+timeText(saved.remainingMs)+' 남음</small>':'결과 확인<small>시간 종료</small>'
  const action=saved?'<span class="resume">'+status+'</span>':'<span class="start">시작하기</span>'
  const open=btn(saved?'circle-play':'clipboard-check','<span><b>'+title+'</b><small>'+info+'</small></span>'+action+icon('chevron-right'),'startExam('+i+')','line exam-choice')
  return '<div class="exam-row">'+open+(saved?resetButton(i):'')+'</div>'
 }).join('')
 main.innerHTML='<h1>모의고사</h1><p class="lead">시험을 나가면 시간이 멈춰. ‘이어 풀기’를 누르면 풀던 문제로 돌아가.</p>'+rows+
  '<p class="note">50분 시험은 단답형 24문제, 객관식 8문제, 합답형 8문제로 구성돼. 새로 시작하면 직전 시험의 문제는 제외해. 넘파이 문제는 import numpy as np를 가정해.</p>'+
  (S.history.length?'<h2>최근 기록</h2>'+S.history.map(h=>'<p>'+esc(h)+'</p>').join(''):'')
}
function startExam(set){
 if(!S.exams[set]){
  const attempt={set,id:crypto.randomUUID(),ans:{},pos:0,remainingMs:duration[set]*60000}
  if(set===1){
   const prior=S.previousFull??(S.history.some(h=>h.includes('50분 연습'))?legacyDrills:[])
   attempt.ids=drawFullExam(prior)
  }
  S.exams[set]=attempt
  save()
 }
 go('exam',{attempt:S.exams[set],run:true})
}
function stopClock(){
 clearTimeout(clock)
 clock=null
 deadline=null
}
function pauseExam(show=true){
 if(!runningExam())return
 exam.remainingMs=leftNow()
 stopClock()
 save()
 if(!show)return
 if(!exam.remainingMs)return grade()
 showPaused()
}
function showPaused(){
 if(pop.open)pop.close()
 main.innerHTML='<section class="paused"><p>'+examNames[exam.set]+' · '+(exam.pos+1)+' / '+examLength(exam.set)+'문제</p>'+
  '<h1>일시정지</h1><p class="remaining">남은 시간 <b id="time">'+timeText(exam.remainingMs)+'</b></p>'+
  '<div class="row">'+btn('play','이어 풀기','resumeExam()','primary')+resetButton(exam.set)+'</div></section>'
 scrollTo(0,0)
 if(!document.hidden)$('.paused .primary').focus({preventScroll:true})
}
function resumeExam(){
 if(!isCurrentExam()||runningExam()||document.hidden)return
 if(!exam.remainingMs)return grade()
 deadline=performance.now()+exam.remainingMs
 displayExam()
}
function tick(){
 if(!runningExam())return
 const ms=leftNow()
 if(!ms)return grade()
 $('#time').textContent=timeText(ms)
 clock=setTimeout(tick,Math.ceil(ms%1000||1000))
}
function confirmReset(set){
 const attempt=S.exams[set]
 if(!attempt)return
 pauseExam()
 if(S.exams[set]!==attempt)return
 dialog('이 모의고사를 초기화할까?',
  '<p><b>'+examNames[set]+'</b>의 답안과 풀이 시간을 지우고 목록으로 돌아가. 다시 시작하면 1번부터 '+duration[set]+'분 동안 풀 수 있어.</p>'+
  (set===1?'<p>다음 시험은 방금 풀던 문제를 빼고 각 학습지에서 5문제씩 새로 뽑아.</p>':'')+
  '<p>다른 시험의 진도와 제출 기록, 오답 노트는 그대로 남아.</p>'+
  '<div class="between actions">'+btn('','취소','pop.close()','soft')+btn('rotate-ccw','초기화하기','resetExam('+set+')','primary')+'</div>')
}
function resetExam(set){
 if(!S.exams[set])return
 retireExam(set)
 pop.close()
 go('exam')
 toast(examNames[set]+'를 초기화했어.')
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)pauseExam()})
window.addEventListener('pagehide',()=>pauseExam())
function displayExam(){
 if(!runningExam())return
 clearTimeout(clock)
 if(!leftNow())return grade()
 const list=questionsFor(exam),q=list[exam.pos],last=exam.pos===list.length-1
 const numbers=list.map((l,i)=>btn('',i+1,'examTo('+i+')',i===exam.pos?'active':exam.ans[l.id]?.trim()?'done':'')).join('')
 const controls=questionPager(exam.pos?'examTo(exam.pos-1)':null,'advanceExam()',last?'제출 확인':'다음 문제',true)
 main.innerHTML='<div class="between"><b>'+(exam.pos+1)+' / '+list.length+'</b><div class="row timer-controls"><span role="timer" id="time"></span>'+btn('pause','일시정지','pauseExam()','soft')+'</div></div>'+
  '<progress aria-label="작성한 답안 수" max="'+list.length+'" value="'+answeredCount(exam)+'"></progress><h2>'+esc(q.q)+'</h2>'+codeView(q)+optionText(q)+
  '<form id="answerForm"><input id="answer" aria-label="시험 답안" maxlength="300" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="'+(last?'done':'next')+'" placeholder="답 입력" value="'+esc(exam.ans[q.id])+'"></form>'+
  controls+'<div id="sheet">'+numbers+'</div><div class="between">'+resetButton(exam.set)+(last?'':btn('check','제출하기','confirmExam()','soft'))+'</div>'+
  '<p class="note">시험을 나가면 답안과 남은 시간이 저장돼. 시간이 끝나면 입력한 답으로 채점해.</p>'
 $('#sheet .active').setAttribute('aria-current','step')
 $('#answer').oninput=e=>{
  if(!runningExam())return
  if(!leftNow())return grade()
  exam.remainingMs=leftNow()
  exam.ans[q.id]=e.target.value
  save()
  $('main progress').value=answeredCount(exam)
 }
 $('#answerForm').onsubmit=e=>{e.preventDefault();advanceExam()}
 tick()
}
function advanceExam(){
 if(exam.pos===examLength(exam.set)-1)return confirmExam()
 examTo(exam.pos+1)
}
function examTo(i){
 if(!runningExam()||!Number.isInteger(i)||i<0||i>=examLength(exam.set))return
 exam.remainingMs=leftNow()
 const typing=document.activeElement===$('#answer')
 exam.pos=i;save();displayExam();scrollTo(0,0)
 if(typing||matchMedia('(pointer:fine)').matches)$('#answer')?.focus({preventScroll:true})
}
function confirmExam(){const n=questionsFor(exam).filter(q=>!exam.ans[q.id]?.trim()).length;dialog('답안을 제출할까?','<p>'+(n?n+'문제가 비어 있어.':'모든 답이 입력됐어.')+'</p><div class="between">'+btn('','계속 풀기','pop.close()','soft')+btn('check','채점하기','grade()','primary')+'</div>')}
function grade(){
 if(!isCurrentExam())return
 stopClock();pop.close();const list=questionsFor(exam);let good=0
 let html=list.map((q,i)=>{
 let ans=exam.ans[q.id]?.trim()||'미응답',ok=correct(q,ans)
 if(!ok)remember({...q,tags:q.tags||chap(q.ch)[0].tags,desc:q.desc||'시험에서 틀린 문제야. 이번에는 시간을 재지 않고 풀어 보자.'},ans)
 else{good++;delete S.wrong[q.id]}
 return '<details '+(ok?'':'open')+'><summary>'+icon(ok?'circle-check':'circle-x')+(i+1)+'. '+q.title+(q.section?' · '+q.ch+'장 '+q.section:'')+'<small>'+(ok?'정답':'오답')+'</small></summary>'+q.q+codeView(q)+optionText(q)+'<p>내 답　'+esc(ans)+'<br>정답　'+esc(q.a[0])+'</p><p>'+esc(q.why)+'</p></details>'
 }).join('')
 S.history.unshift(new Date().toLocaleDateString('ko-KR')+'　'+duration[exam.set]+'분 연습　'+good+' / '+list.length);S.history=S.history.slice(0,10);retireExam(exam.set)
 main.innerHTML='<h1>'+list.length+'문제 중 '+good+'문제 정답</h1><p class="lead">문항을 누르면 답과 해설을 확인할 수 있어.</p>'+'<div class="row shortcuts">'+btn('notebook-pen','오답 노트',"go('review')",'soft')+(exam.set===1?btn('refresh-cw','새 40문제 풀기','startExam(1)','primary'):'')+'</div>'+html;frame();scrollTo(0,0)
}
const labModes=['반복문','넘파이','리스트','코드 실행']
function lab(code){
 main.innerHTML=(code&&item?btn('arrow-left','문제로 돌아가기',"go('study',mode==='study'?null:item)",'back'):'')+'<h1>실습실</h1><div class="row tabs">'+labModes.map((s,i)=>btn('',s,'tab('+i+')')).join('')+'</div><div id="bench"></div>'
 tab(code?3:0,code)
}
const grid=(ar,sel=()=>false,fn='')=>'<div class="matrix" style="--n:'+ar[0].length+'">'+ar.map((r,i)=>r.map((v,j)=>fn?btn('',v,fn+'('+i+','+j+')',sel(i,j)?'on':''):'<span class="'+(sel(i,j)?'on':'')+'">'+v+'</span>').join('')).join('')+'</div>'
let matMode=0
function tab(n,code){
 if(worker){worker.terminate();worker=null}
 document.querySelectorAll('.tabs button').forEach((b,i)=>b.classList.toggle('selected',i===n))
 const b=$('#bench')
 if(n===0){b.innerHTML='<h2>몇 칸씩 이동할까?</h2><div class="flex">'+['시작','끝','간격'].map((l,i)=>'<label>'+l+'<input type="number" oninput="ranges()" value="'+[2,11,2][i]+'"></label>').join('')+'</div><div id="plot"></div>';ranges()}
 if(n===1){b.innerHTML='<div class="row choices">'+['axis=0','axis=1','*','@','인덱싱'].map((x,i)=>btn('',x,'matrix('+i+',0,0)','soft')).join('')+'</div><div id="plot"></div>';matrix(0)}
 if(n===2){b.innerHTML='<h2>한 칸일까, 두 칸일까?</h2><div class="row choices">'+['append','extend','pop','sort'].map((v,i)=>btn('',v,'arrayDemo('+i+')','soft')).join('')+'</div><div id="plot"></div>';arrayDemo(0)}
 if(n===3){b.innerHTML='<p>코드를 바꾸고 실행해 봐. 처음에는 파이썬을 기기에 내려받는 시간이 필요해.</p><textarea id="editor" spellcheck="false" aria-label="파이썬 코드"></textarea><div class="between">'+btn('square','중지','stopRun()')+btn('play','실행','runCode()','primary')+'</div><pre id="output" role="status">출력 결과가 여기에 표시돼.</pre><p class="note">브라우저 안에서 실행해. print와 넘파이를 지원해. input과 그래픽 창, 기기의 실제 파일은 사용할 수 없어.</p>'
 $('#editor').value=code||S.code||'for i in range(2, 11, 2):\n    print(i)'
 $('#editor').oninput=e=>{S.code=e.target.value;save()};$('#editor').onkeydown=e=>{if(e.key==='Tab'){e.preventDefault();e.target.setRangeText('    ',e.target.selectionStart,e.target.selectionEnd,'end')}if((e.metaKey||e.ctrlKey)&&e.key==='Enter')runCode()}}
}
function stopRun(){if(worker){worker.terminate();clearTimeout(navTimer);worker=null;$('#output').textContent='실행을 멈췄어.'}}
function runCode(){
 stopRun();let w=worker=new Worker('run.js'),msg=$('#output')
 msg.textContent='파이썬을 준비하고 있어…'
 let fin=t=>{if(w!==worker)return;stopRun();msg.textContent=t}
 w.onmessage=({data})=>{if(data.ready){msg.textContent='실행 중…';navTimer=setTimeout(()=>fin('10초가 지나서 멈췄어. 반복문의 종료 조건을 확인해 봐.'),10000)}
 else fin(data.out||'출력 없음 · print로 값을 확인해 봐.')}
 w.onerror=()=>fin('실행 환경을 열 수 없어. 연결을 확인하고 다시 실행해 줘.')
 w.postMessage($('#editor').value)
}
function ranges(){
 let fields=[...document.querySelectorAll('.flex input')], [a,b,d]=fields.map(x=>x.valueAsNumber),el=$('#plot')
 if(fields.some(f=>!Number.isSafeInteger(f.valueAsNumber)||Math.abs(f.valueAsNumber)>1000)||!d){el.innerHTML='<p>−1000부터 1000까지 정수를 써 봐. 간격은 0이 될 수 없어.</p>';return}
 let vals=[];for(let i=a;d>0?i<b:i>b;i+=d)vals.push(i)
 el.innerHTML=codeView({code:'for i in range('+[a,b,d].join(', ')+'):\n    print(i)'})+'<h3>총 '+vals.length+'번 반복</h3><div class="trail">'+vals.slice(0,40).map((v,i)=>'<span>'+v+'</span>').join(icon('arrow-right'))+'</div><p>'+(vals.length?(vals.length>40?'처음 40개만 보여 줘. ':'')+'마지막은 '+vals.at(-1)+'이야. 그다음 '+(vals.at(-1)+d)+'은 끝값에 닿거나 그 선을 넘어가.':'시작부터 범위 밖이라 출력이 없어.')+'</p>'
}
function matrix(n,r=0,c=0){
 matMode=n;document.querySelectorAll('.choices button').forEach((b,i)=>b.classList.toggle('selected',i===n))
 const m=[[10,20,30],[40,50,60]],a=[[1,2],[3,4]],b=[[5,6],[7,8]],mx=$('#plot')
 let x=m[r][c],cell=grid(m,(i,j)=>n===0?c===j:n===1?r===i:i===r&&j===c,'reMat')
 if(n<2||n===4){
 let values=n===0?[25,35,45]:[20,50]
 mx.innerHTML='<p>표에서 한 칸을 눌러 계산에 쓰는 숫자를 확인해 봐.</p><div class="board">'+cell+'</div><h2>'+(n===0?'세로로 계산한 열별 평균':n===1?'가로로 계산한 행별 평균':'행과 열은 0부터 시작해')+'</h2><div class="example">'+(n===4?'m['+r+', '+c+'] → '+x:n===0?'('+m[0][c]+' + '+m[1][c]+') ÷ 2 = '+values[c]:'('+m[r].join(' + ')+') ÷ 3 = '+values[r])+'</div><p>'+(n===4?'m[:, '+c+'] → ['+m[0][c]+' '+m[1][c]+']':'m.mean(axis='+n+') → ['+values.join('. ')+'.]　shape ('+values.length+',)')+'</p>'
 }else{
 let v=n===2?[[5,12],[21,32]]:[[19,22],[43,50]]
 mx.innerHTML='<p>결과 행렬에서 궁금한 칸을 눌러 봐.</p><div class="board">'+grid(a,(i,j)=>i===r&&(n===3||j===c))+(n===2?'*':'@')+grid(b,(i,j)=>j===c&&(n===3||i===r))+' = '+grid(v,(i,j)=>i===r&&j===c,'reMat')+'</div><h2>'+(n===2?'같은 자리끼리 곱하기':'한 행과 한 열을 곱해 더하기')+'</h2><div class="example">'+(n===2?a[r][c]+' × '+b[r][c]:a[r][0]+' × '+b[0][c]+' + '+a[r][1]+' × '+b[1][c])+' = '+v[r][c]+'</div>'
 }
}
function reMat(i,j){matrix(matMode,i,j)}
function arrayDemo(i){
 const arr=[[3,1,'[4, 2]'],[3,1,4,2],[3],[1,3]][i]
 document.querySelectorAll('.choices button').forEach((b,j)=>b.classList.toggle('selected',i===j))
 $('#plot').innerHTML=codeView({code:'a = [3, 1]\nx = a.'+['append([4, 2])','extend([4, 2])','pop()','sort()'][i]})+'<div class="board">'+grid([arr],(r,c)=>c>1)+'</div><p>길이는 '+arr.length+'이고, x에 저장되는 값은 '+(i===2?'1':'None')+'이야.</p>'+btn('book-open','간식 상자 만화 보기',"visual('comic')",'soft')
}
let refLinks=null,secretKey=null
const isSheet=k=>k==='worksheet'||k.startsWith('sheet')
const privateNames={...Object.fromEntries([2,3,4,5,6,7,10].map(ch=>['sheet'+ch,ch+'장 '+names[ch]+' 학습지'])),worksheet:'12장 넘파이 학습지',guide:'기말 분석과 80분 복습 계획',practice:'예상문제 40제 · 우선순위순',terms:'기말 개념 요약본',all:'개념 정리와 예상문제 종합본',deep:'파이썬과 넘파이 대화 · 13분 3초',mock:'미니 모의고사와 해설 · 범위 반영'}
const nbNames={quiz:'기말 실전 20제',lab:'넘파이 실험실',cards:'플래시카드 24장',mock:'15분 미니 모의고사 원본',map:'기말 마인드맵',slides:'파이썬 실전 코드 추적',info:'문법 여섯 쌍',comic:'간식 상자 만화',short:'핵심 요약 오디오',long:'심층 대화 오디오',numpy:'넘파이 오디오',video:'행과 열 영상',old:'기존 파이썬 퀴즈'}
function resource(ic,title,n,action){return btn(ic,'<span><b>'+title+'</b><small>'+n+'</small></span>'+icon('chevron-right'),action,'line')}
function library(){
 main.innerHTML='<h1>자료실</h1><div class="row tabs">'+['듣기와 영상','그림과 카드','원본 자료'].map((s,i)=>btn('',s,'shelf('+i+')')).join('')+'</div><div id="shelf"></div>';shelf(0)
}
function shelf(i){
 document.querySelectorAll('.tabs button').forEach((b,j)=>b.classList.toggle('selected',i===j))
 $('#shelf').innerHTML=i===0?
 resource('headphones','잠들기 전, 파이썬과 넘파이','10분 27초 · 질문 뒤에 생각할 시간 포함',"listen('night')")+
 resource('headphones','파이썬 문법과 넘파이 요약','2분 3초 · 빠른 복습',"listen('short')")+
 resource('headphones','넘파이 축과 행렬 곱','2분 1초 · 숫자와 기호',"listen('numpy')")+
 resource('video','행과 열, 눈으로 푸는 넘파이','1분 40초 · 세로 영상',"listen('matrix')")+
 resource('headphones','파이썬과 넘파이 대화','13분 3초 · 개인 자료',refLinks?"privateFile('deep')":"shelf(2)")+
 '<h2>문제와 해설</h2>'+
 '<a class="line" href="assets/workbook.pdf?v=8" target="_blank" rel="noopener">'+icon('file-text')+'<span><b>학습지 핵심 40제</b><small>PDF · 9쪽부터 정답과 해설</small></span>'+icon('chevron-right')+'</a>':
 i===1?
 resource('layers-3','플래시카드','총 '+flash.length+'장 · '+S.known.length+'장 익힘','cards()')+
 resource('book-open-text','파이썬 실전 코드 추적','슬라이드 8장',"visual('slide',1)")+
 resource('file-text','헷갈리는 여섯 쌍','예제로 보는 문법 차이',"comparePairs()")+
 resource('book-open','간식 상자에 몇 칸이 늘었지?','리스트 연산 만화',"visual('comic')")+
 resource('list-tree','장별 개념 지도','주제를 눌러 해당 문제로 이동','tree()'):
 refLinks?'<div class="between"><h2>내 파일</h2>'+btn('lock-keyhole','다시 잠그기','lock()')+'</div><p class="note">기말 분석은 이번 시험 범위에 맞췄어. 원본 학습지와 이전 자료에는 시험에서 빠진 부분이 남아 있어.</p>'+Object.entries(privateNames).map(([k,v])=>resource(k==='deep'?'headphones':'file-text',v,k==='deep'?'M4A':isSheet(k)?'DOCX':k==='mock'?'TXT':'PDF',"privateFile('"+k+"')")).join('')+'<h2>NotebookLM 바로가기</h2><p class="note">원본 노트북에 접근할 수 있는 Google 계정으로 열려. 모의고사 11번은 점 5개, 구간 4개로 읽어 줘.</p>'+Object.entries(nbNames).map(([k,t])=>'<a class="line" target="_blank" rel="noopener noreferrer" href="'+esc(refLinks[k])+'">'+icon('external-link')+t+'</a>').join(''):
 '<h2>개인 자료 열기</h2><p>모의고사와 학습지 연습은 누구나 이용할 수 있어. 개인 원본과 NotebookLM 링크는 전용 파일이 있어야 열려.</p><p>본인 소유의 <b>Ai programming_개인자료_열기.html</b> 파일을 선택해 줘.</p><label class="filepick">'+icon('lock-keyhole')+'개인 자료 파일 선택<input type="file" accept=".html" onchange="readKey(this)"></label><p class="note">전용 파일은 이 기기에서만 읽어. 친구에게는 홈의 ‘링크 공유’로 공개 주소만 보내 줘.</p>'
}
const audioTopics=[[0,'두 줄의 배열'],[40,'축별 평균'],[72,'곱셈과 linspace'],[118,'검산'],[147,'조건문'],[183,'range와 슬라이싱'],[206,'반복문'],[249,'함수'],[286,'리스트'],[337,'튜플'],[372,'딕셔너리와 집합'],[388,'난수의 끝값'],[412,'리스트와 배열'],[435,'평균 계산'],[495,'행렬 곱'],[534,'마지막 복습']]
function listen(k,url=''){
 let v=k==='matrix',tag=v?'video':'audio'
 dialog(({matrix:'행과 열, 눈으로 푸는 넘파이',numpy:'넘파이 축과 행렬 곱',short:'파이썬 문법과 넘파이 요약',night:'잠들기 전, 파이썬과 넘파이',deep:'파이썬과 넘파이 대화'})[k],'<'+tag+' id="player" controls preload="metadata" playsinline src="'+(url||'assets/'+k+(v?'.mp4':'.m4a?v=8'))+'"></'+tag+'>'+(k==='night'?'<div class="chaptermarks">'+audioTopics.map(([n,t])=>btn('',Math.floor(n/60)+':'+String(n%60).padStart(2,'0')+'　'+t,"seek("+n+")",'line')).join('')+'</div>':''))
 if(k==='night'||k==='deep')k+='8'
 const m=$('#player');m.onloadedmetadata=()=>{let s=Number(localStorage.getItem('listen'+k)||0);if(s<m.duration-3)m.currentTime=s}
 m.ontimeupdate=()=>localStorage.setItem('listen'+k,m.ended?0:m.currentTime)
 if(url)pop.addEventListener('close',()=>URL.revokeObjectURL(url),{once:true})
}
function seek(n){$('#player').currentTime=n;$('#player').play()}
function comparePairs(){
 const pairs=[
  ['range와 randint','list(range(1, 3)) → [1, 2]','randint(1, 3) → 1, 2, 3 중 하나'],
  ['append와 extend','[1]에 [2, 3]을 append하면 [1, [2, 3]]','[1]에 [2, 3]을 extend하면 [1, 2, 3]'],
  ['pop과 remove','a.pop(1)은 1번 위치의 값을 꺼내서 돌려줘.','a.remove(1)은 처음 만난 값 1을 지우고 None을 돌려줘.'],
  ['튜플과 정수','(7,)은 원소가 하나인 튜플이야.','(7)은 정수 7이야.'],
  ['값과 객체','[1] == [1] → True','[1] is [1] → False'],
  ['행과 열의 평균','[[1, 2], [3, 4]]에서 axis=0 → [2., 3.]','같은 배열에서 axis=1 → [1.5, 3.5]']
 ]
 dialog('헷갈리는 여섯 쌍',pairs.map(([title,left,right])=>'<h3>'+title+'</h3><p>'+esc(left)+'<br>'+esc(right)+'</p>').join(''))
}
const slidePages=[1,2,3,4,5,8,9,10]
function visual(name,n){
 let slide=name==='slide',src='assets/'+(slide?'slide-'+String(slidePages[n-1]).padStart(2,'0'):name)+'.webp'
 dialog(slide?'코드 추적　'+n+' / '+slidePages.length:'간식 상자에 몇 칸이 늘었지?',(slide?'<div class="between">'+btn('chevron-left','이전',"visual('slide',"+(n===1?slidePages.length:n-1)+")")+btn('chevron-right','다음',"visual('slide',"+(n%slidePages.length+1)+")")+'</div>':'')+'<a href="'+src+'" target="_blank" rel="noopener"><img class="plate" src="'+src+'" alt="크게 보기"></a>'+(slide&&n===2?'<p>반복되는 i는 5, 3, 1이야. 3은 건너뛰고 1에서 멈춰서 5만 나와.</p>':'')+'<a class="soft out" target="_blank" href="'+('assets/'+(slide?'slides':name)+'.pdf?v=8')+'">'+icon('expand')+'원본 크게 보기</a>',true)
}
function tree(){dialog('개념 지도',studyChapters.map(c=>'<section class="tree"><h3>'+c+'장 '+names[c]+'</h3><div class="row shortcuts">'+chap(c).map(q=>btn('',q.title,'jump('+q.id+')','term')).join('')+'</div></section>').join(''),true)}
function cards(i=0,back=false){cardNo=(i+flash.length)%flash.length;let k=cardNo
 dialog('플래시카드　'+(k+1)+' / '+flash.length,btn('',esc(flash[k][+back])+'<small>'+(back?'질문으로':'눌러서 정답 보기')+'</small>','cards('+k+','+(!back)+')','flash')+'<div class="between">'+ib('chevron-left','이전 카드','cards('+(k-1)+')')+btn('check',S.known.includes(k)?'익힘 취소':'이제 알아','known('+k+')','soft')+ib('chevron-right','다음 카드','cards('+(k+1)+')')+'</div>')
}
function known(k){if(S.known.includes(k))S.known=S.known.filter(i=>i!==k);else S.known.push(k);save();shelf(1);cards(k+1)}
async function unseal(name){
 const r=await fetch('source/'+name+'.bin?v=8')
 if(!r.ok)throw Error('missing')
 const data=new Uint8Array(await r.arrayBuffer())
 return crypto.subtle.decrypt({name:'AES-GCM',iv:data.slice(0,12)},secretKey,data.slice(12))
}
async function unlock(s,notice=true){
 try{
 let bytes=Uint8Array.from(atob(s.replaceAll('-','+').replaceAll('_','/')),c=>c.charCodeAt(0))
 secretKey=await crypto.subtle.importKey('raw',bytes,'AES-GCM',false,['decrypt'])
 refLinks=JSON.parse(new TextDecoder().decode(await unseal('items')))
 sessionStorage.setItem('one-line-private',s)
 if(page==='library')shelf(2)
 if(notice)toast('개인 자료를 열었어. 자료실에서 원본을 볼 수 있어.')
 }catch{secretKey=null;refLinks=null;sessionStorage.removeItem('one-line-private');toast('파일과 연결 상태를 확인하고 다시 열어 줘.')}
}
function lock(){secretKey=null;refLinks=null;sessionStorage.removeItem('one-line-private');shelf(2)}
async function readKey(input){if(!input.files[0])return;let m=(await input.files[0].text()).match(/#unlock=([\w-]{43})/);if(!m)return toast('전용 HTML 파일을 선택해 줘.');unlock(m[1])}
async function privateFile(k){
 try{
 let raw=await unseal(k),ext=k==='deep'?'m4a':isSheet(k)?'docx':k==='mock'?'txt':'pdf'
 if(k==='mock')raw=new TextDecoder().decode(raw)
 const url=URL.createObjectURL(new Blob([raw],{type:({m4a:'audio/mp4',txt:'text/plain;charset=utf-8',pdf:'application/pdf'})[ext]||'application/octet-stream'}))
 if(k==='deep')return listen('deep',url)
 dialog(privateNames[k],'<div class="row choices">'+(ext!=='docx'?'<a class="primary out" href="'+url+'" target="_blank" rel="noopener">열기</a>':'')+'<a class="soft out" download="'+privateNames[k]+'.'+ext+'" href="'+url+'">다운로드</a></div>')
 pop.addEventListener('close',()=>setTimeout(()=>URL.revokeObjectURL(url),5000),{once:true})
 }catch{toast('개인 자료를 다시 열어 줘.')}
}
const supplied=location.hash.match(/^#unlock=([\w-]{43})$/)?.[1]
if(supplied)history.replaceState(null,'',location.pathname)
history.scrollRestoration='manual'
window.addEventListener('popstate',e=>restorePage(e.state))
if(new URLSearchParams(location.search).get('review')==='40'&&!supplied){
 history.replaceState({screen:'home'},'',location.pathname)
 openWorkbook()
}else restorePage(history.state)
if(supplied||sessionStorage.getItem('one-line-private'))unlock(supplied||sessionStorage.getItem('one-line-private'),!!supplied)
document.addEventListener('keydown',e=>{
 if(e.key==='Escape')document.body.classList.remove('drawer')
 if(e.key==='Enter'&&!e.isComposing&&!pop.open&&e.target===document.body&&page==='study'){e.preventDefault();$('#answer')?.focus()}
 if(e.key==='Enter'&&!e.isComposing&&e.target.id==='answer'&&page==='study'&&!e.target.value.trim()){e.preventDefault()}
})
