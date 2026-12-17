'use strict'
// Each choice question points to a worksheet drill so the source, chapter,
// explanation and glossary remain available in the review screen.
const choiceVariants=[
 // 2장
 [6201,4001,'변수 이름으로 쓸 수 있는 것은?',['team-name','2teams','team_2','for'],'3','밑줄은 쓸 수 있어. 숫자로 시작하거나 빼기 기호를 넣거나 예약어를 이름으로 쓸 수는 없어.'],
 [6202,4005,'두 줄을 실행하면 한 줄에 어떻게 나올까?',['10:20분','10 20 분','10:20:분','10-20분'],'1','sep은 10과 20 사이에만 들어가고, end가 빈 문자열이라 다음 출력이 바로 이어져.',"print(10, 20, sep=':', end='')\nprint('분')"],
 [6203,4007,'두 글자를 이어 붙인 결과는?',['da','at','ta','aa'],'4','두 번째 글자도 마지막 글자도 a야.',"s = 'data'\nprint(s[1] + s[-1])"],
 [6204,4010,'계산 결과가 맞는 것을 모두 골라 봐.',['13 // 4 → 3','13 % 4 → 3','13 / 4 → 3.25','2 ** 4 → 16'],'ㄱㄷㄹ','13은 4×3+1이야. 나머지는 1이고 2의 네제곱은 16이야.'],
 [6205,4006,'키보드로 7을 입력했어. 오류 없이 실행되는 식을 모두 골라 봐.',['x + 1','x * 2','int(x) + 1','x - 1'],'ㄴㄷ','입력값은 문자열이야. 반복하거나 정수로 변환해서 계산할 수 있어.','x = input()'],
 [6206,4002,'점수 90을 포함한 문장이 출력되는 코드를 모두 골라 봐.',['print(f"점수 {s}")','print("점수 {s}")','print("점수 " + s)','print("점수", s)'],'ㄱㄹ','f 문자열은 값을 넣어 주고 print에 인자를 따로 주면 공백을 두고 출력해. 문자열과 숫자는 바로 더할 수 없어.','s = 90'],
 // 3장
 [6301,4018,'dust가 35일 때 출력될 등급은?',['좋음','보통','나쁨','매우 나쁨'],'2','첫 조건을 통과하지 못해도 35 이하에는 포함돼. 이후 조건은 검사하지 않아.',"dust = 35\nif dust <= 15: print('좋음')\nelif dust <= 35: print('보통')\nelif dust <= 75: print('나쁨')\nelse: print('매우 나쁨')"],
 [6302,4016,'정수 n이 홀수인지 검사하는 조건은?',['n // 2 == 1','n % 2 == 0','n / 2 == 0','n % 2 == 1'],'4','홀수는 2로 나눴을 때 나머지가 1이야. 몫이 1인 수만 찾는 건 달라.'],
 [6303,4012,'출력 결과를 골라 봐.',['끝','입장','입장 끝','출력 없음'],'1','조건이 거짓이어도 들여쓰기 밖의 마지막 줄은 항상 실행돼.',"age = 17\nif age >= 19:\n    print('입장')\nprint('끝')"],
 [6304,4017,'다음 조건을 만족하는 age 값을 모두 골라 봐.',['9','10','19','20'],'ㄴㄷ','10은 포함하고 20은 제외하므로 10부터 19까지야.','10 <= age < 20'],
 [6305,4019,'아래 조건으로 판정할 때 윤년인 해를 모두 골라 봐.',['2000년','2100년','2024년','2026년'],'ㄱㄷ','2000은 400의 배수야. 2024는 4의 배수면서 100의 배수가 아니야.','(year % 4 == 0 and year % 100 != 0) or year % 400 == 0'],
 [6306,4014,'3과 5의 공배수일 때 참이 되는 n을 모두 골라 봐.',['10','15','25','45'],'ㄴㄹ','두 나눗셈의 나머지가 모두 0이어야 해. 15와 45만 해당돼.','n % 3 == 0 and n % 5 == 0'],
 // 4장
 [6401,4022,'내림차순으로 8, 5, 2를 만드는 것은?',['range(8, 2, -3)','range(8, 1, -3)','range(8, 1, 3)','range(8, -2, -3)'],'2','2를 포함하려면 끝은 2보다 작아야 해. 끝을 -2로 두면 -1까지 나와.'],
 [6402,4029,'반복이 끝났을 때 출력되는 n은?',['2','4','6','8'],'4','2, 4, 6에서 본문을 실행한 뒤 8이 되면 조건이 거짓이야.','n = 2\nwhile n <= 6:\n    n += 2\nprint(n)'],
 [6403,4023,'별표가 모두 몇 개 찍힐까?',['6개','5개','3개','2개'],'1','두 줄에 세 개씩 찍으니 2×3이야. 안쪽 반복은 매번 처음부터 시작해.',"for i in range(2):\n    for j in range(3):\n        print('*', end='')\n    print()"],
 [6404,4032,'출력되는 숫자를 모두 골라 봐.',['1','2','3','4'],'ㄱㄷ','2에서는 이번 출력만 건너뛰고 4에서는 반복을 끝내.','for n in range(1, 6):\n    if n == 2: continue\n    if n == 4: break\n    print(n)'],
 [6405,4024,'1부터 4까지의 합을 구할 수 있는 식을 모두 골라 봐.',['sum(range(1, 5))','sum(range(4))','sum(range(4, 0, -1))','sum(range(5))'],'ㄱㄷㄹ','range(4)는 3에서 끝나. 0을 더해도 합은 변하지 않고 역순으로 더해도 10이야.'],
 [6406,4025,'반복이 끝난 뒤 참인 식을 모두 골라 봐.',['total == 10','x == 5','len(a) == 4','total / len(a) == 4'],'ㄴㄹ','마지막 원소는 5야. 세 수의 합은 12이고 평균은 4야.','a = [3, 4, 5]\ntotal = 0\nfor x in a:\n    total += x'],
 // 5장
 [6501,4033,'아래 함수를 호출한 결과는?',['10','12','4','7'],'2','두 번째 인자로 3을 줬으니 기본값 2 대신 3으로 곱해.','def scale(x, n=2):\n    return x * n\nprint(scale(4, 3))'],
 [6502,4039,'result의 자료형은?',['int','list','tuple','dict'],'3','쉼표로 구분한 두 값을 반환하면 하나의 튜플로 묶여.','def rect(w, h):\n    return w*h, 2*(w+h)\nresult = rect(2, 5)'],
 [6503,4041,'마지막 줄에 출력되는 값은?',['None','4','8','오류 발생'],'1','함수 안에서 8을 먼저 출력해. 반환문이 없어서 바깥 print는 None을 출력해.','def twice(n):\n    print(n * 2)\nprint(twice(4))'],
 [6504,4035,'주어진 함수에서 결과가 6인 호출을 모두 골라 봐.',['total(6)','total(2, 4)','total()','total(1, 2, 3)'],'ㄱㄴㄹ','넘긴 수가 튜플로 모여서 더해져. 아무것도 넘기지 않으면 합은 0이야.','def total(*nums):\n    return sum(nums)'],
 [6505,4043,'함수 정의와 호출에 관한 설명으로 맞는 것을 모두 골라 봐.',['a는 매개변수다.','b의 기본값은 5다.','5는 전달한 인자다.','v에 7이 저장된다.'],'ㄱㄷㄹ','a에 5가 들어가고 b에는 기본값 2가 쓰여. 반환값은 7이야.','def add(a, b=2):\n    return a + b\nv = add(5)'],
 [6506,4037,'오류 없이 숫자를 반환하는 호출을 모두 골라 봐.',['div(3, 0)','div(0, 2)','div(6, 3)','div(0, 0)'],'ㄴㄷ','분모가 0이면 None을 반환해. 분자가 0인 경우 분모만 0이 아니면 계산할 수 있어.','def div(a, b):\n    if b == 0: return None\n    return a / b'],
 // 6장
 [6601,4048,'실행 후 a의 길이와 마지막 원소는?',['4와 4','3과 4','3과 [3, 4]','4와 [3, 4]'],'3','append는 받은 리스트를 통째로 한 칸에 넣어. 세 번째 칸에 [3, 4]가 있어.','a = [1, 2]\na.append([3, 4])'],
 [6602,4055,'슬라이싱 결과를 골라 봐.',['[7, 5, 3]','[7, 5, 3, 1]','[7, 6, 5, 4, 3, 2]','[]'],'1','7번부터 두 칸씩 뒤로 움직여. 끝 번호인 1은 빼.','a = list(range(9))\nprint(a[7:1:-2])'],
 [6603,4049,'두 값은 어떻게 출력될까?',['3 1','1 2','2 1','1 3'],'4','sort가 원본을 [1, 2, 3]으로 바꿔. 첫 칸은 1, 마지막 칸은 3이야.','a = [3, 1, 2]\na.sort()\nprint(a[0], a[-1])'],
 [6604,4047,'[20, 30]을 얻는 식을 모두 골라 봐.',['a[1:3]','a[1:2]','a[-3:-1]','a[1:]'],'ㄱㄷ','길이 4에서 -3과 -1은 각각 1과 3을 가리켜. 끝 인덱스는 제외돼.','a = [10, 20, 30, 40]'],
 [6605,4053,'코드 실행 후 참인 식을 모두 골라 봐.',['min(a) == 5','max(a) == 9','len(a) == 4','sum(a) == 21'],'ㄱㄴㄹ','9를 추가한 뒤 2를 지우면 [7, 5, 9]가 돼. 원소는 3개야.','a = [7, 2, 5]\na.append(9)\na.remove(2)'],
 [6606,4051,'[2, 4, 6, 8]을 만드는 식을 모두 골라 봐.',['list(range(2, 8, 2))','list(range(2, 9, 2))','list(range(10))[2::2]','list(range(2, 10, 2))'],'ㄴㄷㄹ','끝을 8로 두면 8이 빠져. 0부터 9까지의 리스트에서 2번부터 두 칸씩 읽어도 돼.'],
 // 7장
 [6701,4059,'출력 결과를 골라 봐.',['0 2','0 3','None 2','KeyError'],'1','get은 없는 키에 지정한 기본값을 돌려줘. 새 항목을 추가하지는 않아.',"d = {'a': 2, 'b': 4}\nprint(d.get('c', 0), len(d))"],
 [6707,4067,'리스트와 딕셔너리에서 각각 어떤 값이 나올까?',['10 10','20 10','20 20','10 20'],'2','리스트의 인덱스 1은 두 번째 칸이므로 20이야. 딕셔너리는 키 1에 연결된 값 10을 꺼내.','a = [10, 20, 30]\nd = {1: 10, 2: 20, 3: 30}\nprint(a[1], d[1])'],
 [6703,4065,'A에는 있고 B에는 없는 원소만 남기는 식은?',['A & B','A | B','B - A','A - B'],'4','차집합은 순서가 중요해. A에서 B의 원소를 제외하면 돼.','A = {1, 3, 5}\nB = {3, 4}'],
 [6704,4061,'튜플이 되는 표현을 모두 골라 봐.',['(5)','(5,)','5, 6','[5]'],'ㄴㄷ','정수 하나에 괄호만 씌워도 여전히 정수야. 여기서는 쉼표가 튜플을 만들어.'],
 [6705,4066,'아래 집합에서 참인 식을 모두 골라 봐.',['len(a) == 3','a & b == {2}','len(a | b) == 5','a - b == {1, 3}'],'ㄱㄴㄹ','중복된 2를 한 번만 세므로 a는 {1, 2, 3}이야. 합집합에는 4개가 있어.','a = set([1, 2, 2, 3])\nb = {2, 4}'],
 [6706,4060,'딕셔너리에 대해 참인 식을 모두 골라 봐.',["'a' in d",'8 in d',"d['a'] == 8","('b', 5) in d.items()"],'ㄱㄷㄹ','같은 키의 값은 바뀌고, in은 기본적으로 키를 검사해. items에는 키와 값이 쌍으로 들어 있어.',"d = {'a': 1, 'b': 5}\nd['a'] = 8"],
 // 10장
 [7101,4071,'마지막 줄의 출력은?',["봄 봄","봄 별","별 봄","별 별"],'3','self.name은 각 객체의 속성이야. a의 이름을 바꿔도 b에는 영향이 없어.',"class Dog:\n    def __init__(self, name): self.name = name\na = Dog('봄')\nb = Dog('봄')\na.name = '별'\nprint(a.name, b.name)"],
 [7102,4073,'print(book)에서 책 제목을 문자열로 보여 주려면 어떤 메서드를 정의할까?',['__str__','__add__','__init__','__eq__'],'1','__str__이 객체를 표시할 문자열을 반환해. __init__은 초기 설정을 맡아.'],
 [7107,4077,'학생이 인사하면 무엇이 출력될까?',['None','안녕','오류 발생','안녕!'],'4','Student는 Person의 say 메서드를 물려받아. self.say()가 돌려준 문자열에 느낌표를 붙여서 반환해.',"class Person:\n    def say(self): return '안녕'\nclass Student(Person):\n    def greet(self): return self.say() + '!'\ns = Student()\nprint(s.greet())"],
 [7104,4075,'값과 객체를 비교했을 때 참인 식을 모두 골라 봐.',['a == b','a is b','b is c','a is c'],'ㄱㄹ','서로 다른 리스트도 값은 같을 수 있어. c가 가리키는 객체는 a와 같아.','a = [4, 5]\nb = [4, 5]\nc = a'],
 [7108,4079,'코드 실행 후 맞는 설명을 모두 골라 봐.',['s는 Student의 인스턴스다.','s.score는 메서드다.','s.score의 값은 80이다.','s.passed()의 결과는 True다.'],'ㄱㄷㄹ','s.score는 점수 80을 담은 속성이야. passed 메서드는 점수가 70 이상인지 확인해서 True를 반환해.','class Student:\n    def __init__(self, score): self.score = score\n    def passed(self): return self.score >= 70\ns = Student(80)'],
 [7106,4080,'정수 점수 s가 아래 조건을 만족해서 합격하는 경우를 모두 골라 봐.',['69','70','100','101'],'ㄴㄷ','70은 합격 기준에 포함되고 100은 유효한 최고점이야. 101은 범위를 벗어나.','0 <= s <= 100 and s >= 70'],
 // 12장
 [7201,4083,'배열의 shape은?',['(2, 3)','(3, 2)','(6,)','(3,)'],'2','안쪽 리스트가 세 개이고 각 줄에 원소가 두 개씩 들어 있어.','m = np.array([[1, 2], [3, 4], [5, 6]])'],
 [7202,4090,'두 열의 평균 [4., 6.]을 구하는 식은?',['m.mean(axis=1)','m.mean()','m.mean(axis=0)','m.sum(axis=0)'],'3','세로로 2와 6, 4와 8을 묶어 평균을 내면 돼. axis=0으로 행 방향을 따라 계산해.','m = np.array([[2, 4], [6, 8]])'],
 [7203,4094,'A @ x = b의 해 x를 구하는 식은?',['np.linalg.solve(A, b)','np.linalg.solve(b, A)','A * b','A @ b'],'1','계수 행렬 A와 오른쪽 값 b 순서로 넣어. 구한 해를 A @ x로 검산할 수 있어.','A = np.array([[2., 0.], [0., 3.]])\nb = np.array([4., 9.])'],
 [7204,4084,'원소가 5개인 1차원 배열을 만드는 식을 모두 골라 봐.',['np.arange(1, 10, 2)','np.linspace(0, 1, 5)','np.zeros((5, 1))','np.arange(5)'],'ㄱㄴㄹ','(5, 1)은 칸이 다섯 개라도 2차원이야. 나머지 세 개의 모양은 (5,)야.'],
 [7205,4092,'실행 결과에 대해 참인 식을 모두 골라 봐.',['(A * B)[0, 0] == 4','(A @ B)[0, 0] == 6','(A @ B)[1, 1] == 3','(A * B)[1, 0] == 1'],'ㄱㄴㄷ','같은 칸끼리 곱하면 왼쪽 아래는 0이야. 행렬 곱의 대각선 두 칸은 1×4+2×1, 0×2+3×1이야.','A = np.array([[1, 2], [0, 3]])\nB = np.array([[4, 2], [1, 1]])'],
 [7206,4087,'70점 이상인 값만 원래 순서대로 남기는 식을 모두 골라 봐.',['s[s > 70]','s[s >= 70]','s[70 <= s]','s[s < 70]'],'ㄴㄷ','70 자체를 포함해야 해. 방향을 바꾼 두 비교식은 같은 불리언 배열을 만들어.','s = np.array([69, 70, 91, 60])']
].map(([id,source,q,opts,answer,why,code=''])=>{
 const {ch,section,title,tags}=drills.find(d=>d.id===source)
 return {id,source,ch,section,title,tags,q,opts,code,a:[answer],why,multi:answer.length>1}
})

const worksheetChapters=[2,3,4,5,6,7,10,12]
const fullLength=worksheetChapters.length*5
const worksheetPool=[...drills,...choiceVariants]
const worksheetById=new Map(worksheetPool.map(q=>[q.id,q]))

function shuffled(items){
 const result=items.slice()
 for(let i=result.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1))
  const temp=result[i];result[i]=result[j];result[j]=temp
 }
 return result
}

// Each block of eight visits every worksheet. A saved attempt stores the
// final order, so moving between questions never triggers another draw.
function drawFullExam(previous=[]){
 const exclude=new Set(previous)
 const groups=new Map()
 for(const chapter of worksheetChapters){
  const pool=worksheetPool.filter(q=>q.ch===chapter&&!exclude.has(q.id))
  const one=shuffled(pool.filter(q=>q.opts&&!q.multi))[0]
  const many=shuffled(pool.filter(q=>q.multi))[0]
  // Avoid asking a drill alongside its choice variant, or testing the
  // same age = int(input()) blank in both chapters 2 and 5.
  const short=pool.filter(q=>!q.opts&&q.id!==one.source&&q.id!==many.source&&
    !(q.id===4045&&groups.get(2).includes(4006)))
  const ids=[one.id,many.id,...shuffled(short).slice(0,3).map(q=>q.id)]
  if(ids.length!==5)throw new Error('학습지 문항 부족 '+chapter)
  groups.set(chapter,shuffled(ids))
 }
 const order=[]
 for(let round=0;round<5;round++){
  const chapters=shuffled(worksheetChapters)
  if(order.length&&chapters[0]===worksheetById.get(order.at(-1)).ch){
   chapters.push(chapters.shift())
  }
  for(const ch of chapters)order.push(groups.get(ch)[round])
 }
 return order
}
