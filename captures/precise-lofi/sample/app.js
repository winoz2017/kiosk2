const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const brands=all('.tabs button').map(b=>b.textContent)
const products=[
 ['한글깨치기','놀이로 흥미롭게, 원리 학습으로 탄탄하게, 유아 발달 단계에 맞춘 최적의 한글 학습','#대표한글학습지 #한글날개돋기 #한글놀이','유아 한글 학습지'],
 ['바로셈 수학','수학 연산을 한 번에 끝내는 바로셈 수학','#초등연산 #중등연산 #연산연습','초등 중등 수학 학습지'],
 ['창의STEAM','대시와 함께 모험하며 배우는 쉽고 재미있는 코딩 학습','#유아코딩 #초등코딩 #코딩교육','유아 초등 창의/미술 디지털'],
 ['스마트올 키즈','놀이와 함께 시작하는 한글과 수학','#유아 #기초학습','유아 한글 수학 디지털'],
 ['스마트올 초등','교과 과정에 맞춘 초등 학습','#AI학습 #초등','초등 수학 영어 디지털'],
 ['스마트올 중학','내신을 준비하는 과목별 학습','#중등 #시험대비','중등 영어 수학 디지털'],
 ['북클럽멤버십','세상에서 제일 큰 도서관 웅진북클럽 멤버십','#멤버십 #클럽포인트','유아 초등 독서 도서 전집 역사 문해력진단'],
 ['오! 플레잉','손으로 조작하며 읽는 놀이책','#유아전집 #사운드북','유아 독서 도서 전집'],
 ['신비아파트 한자탐험','이야기로 배우는 한자','#문해력 #한자','초등 독서 도서 역사 전집']
]
const topics=[
 ['웅진스마트올 올인원 학습','스스로 학습부터 대면관리까지 수준별 맞춤 커리큘럼'],
 ['AI 격차가 공부격차','실리콘밸리에서 개발한 AI 학습코칭으로 평균 정답률 10% 향상* 효과 증명!','* 평균 정답률 10% 향상 · KAIST 김민기 교수팀 연구 논문 발췌'],
 ['AR 격차가 공부격차','과학 주제를 직접 탐구하고 체험하는 AR 학습'],
 ['메타버스 격차가 공부격차','가상 교실에서 우주와 미술관을 탐험해 보세요.'],
 ['문해력 격차가 공부격차','읽기 근육을 기르는 모두의 문해력 학습']
]
let active=0, slide=0
function select(group,i){all(group+' button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j))}
function brand(i){
 active=i;select('.tabs',i)
 $('.summary h3').innerHTML=['학습에 재미가 더해지는 나다운 공부습관','AI와 함께하는 맞춤 학습','세상에서 제일 큰 도서관'][i]+'<br>'+brands[i]
 $('.summary button').textContent=brands[i]+' 브랜드 바로가기　›'
 $('#items').innerHTML=products.slice(i*3,i*3+3).map(([title,text,tag],j)=>'<button data-item="'+(i*3+j)+'"><span class="box"></span><span><b>'+title+'</b>'+text+'<small>'+tag+'</small></span></button>').join('')
}
function topic(i){
 select('.topics',i)
 const [title,text,note]=topics[i]
 $('.studyGrid h3').textContent=title;$('.studyGrid p').textContent=text;$('.studyGrid small').textContent=note||''
}
all('.tabs button').forEach((b,i)=>b.onclick=()=>brand(i))
all('.topics button').forEach((b,i)=>b.onclick=()=>topic(i))
brand(0);topic(1)
$('.quick').innerHTML=['웅진 스마트올','웅진북클럽','인사이트','도서/전집','한글','수학','영어','창의/미술','문해력진단','역사 전집'].map((v,i)=>'<button data-quick="'+i+'"><i aria-hidden="true">'+['AI','◫','✧','▥','ㅎ','±','A','✎','▤','♜'][i]+'</i>'+v+'</button>').join('')
const dialog=$('dialog'),content=$('#content')
function show(title,html){$('dialog h2').textContent=title;content.innerHTML=html;if(!dialog.open)dialog.showModal()}
function search(query='',filters=[],subset=products){
 show('학습·전집 검색','<input type="text" inputmode="search" aria-label="상품 검색" placeholder="상품명 또는 과목"><div aria-live="polite"></div>')
 const input=$('#content input');input.value=query
 function results(){
 const keys=[...filters,...input.value.trim().split(/\s+/)]
 $('#content div').innerHTML=subset.filter(p=>keys.every(k=>p.join(' ').toLowerCase().includes(k.toLowerCase()))).map(p=>'<button data-item="'+products.indexOf(p)+'">'+p[0]+'<small>'+p[1]+'</small></button>').join('')||'<p>일치하는 상품이 없습니다.</p>'
 }
 input.oninput=()=>{filters=[];subset=products;results()};results();input.focus()
}
const promos=['맞춤 학습 찾기','브랜드 스토리','스마트올','체험 이벤트','독서 프로그램','중학 학습']
function move(n){slide=(n+6)%6;$('#counter').textContent='0'+(slide+1)+' / 06';$('progress').value=slide+1;$('output').textContent=slide?promos[slide]:''}
$('#dismiss').onclick=()=>$('.notice').hidden=true
$('#finder').onsubmit=e=>{e.preventDefault();search('',[...new FormData(e.target).values()].filter(Boolean))}
function list(i){const group=all('#support div')[i];show(group.querySelector('h2').firstChild.textContent,[...group.children].slice(1).map(b=>'<p>'+b.textContent+'</p>').join(''))}
const actions={
 products:()=>search(),brand:()=>search('',[],products.slice(active*3,active*3+3)),
 menu:()=>show('전체 메뉴',$('header nav').innerHTML),
 news:()=>list(0),faq:()=>list(1),
 center:()=>show('센터찾기','<p>샘플에서는 실제 센터 위치를 조회하지 않습니다.</p>'),
 trial:()=>show('체험신청','<p>체험할 상품을 살펴보세요. 실제 신청은 접수되지 않습니다.</p><button data-act="products">상품 보기　›</button>'),
 event:()=>show('프로모션',promos.map((v,i)=>'<button data-slide="'+i+'">'+v+'</button>').join(''))
}
all('#support div>button').forEach(b=>b.onclick=()=>show('게시글 미리보기','<p>'+b.textContent+'</p>'))
document.addEventListener('click',e=>{
 const b=e.target.closest('a,button');if(!b)return
 const d=b.dataset
 if(b.tagName==='A'&&dialog.open)dialog.close()
 if(d.act)actions[d.act]()
 if(d.query)search(d.query)
 if(d.item!==undefined){const p=products[+d.item];show(p[0],'<p>'+p[1]+'<small>'+p[2]+'</small></p><button data-act="products">상품 목록　›</button>')}
 if(d.quick!==undefined){const i=+d.quick;if(i<2){brand(i+1);location.hash='brand'}else if(i===2)location.hash='insight';else search(['도서','한글','수학','영어','창의','문해력','역사'][i-3])}
 if(d.move)move(slide+Number(d.move))
 if(d.slide!==undefined){move(+d.slide);dialog.close();location.hash='home'}
})
let start
$('.banner').addEventListener('touchstart',e=>start=e.touches[0].clientX,{passive:true})
$('.banner').addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-start;if(Math.abs(dx)>40)move(slide+(dx<0?1:-1))})
