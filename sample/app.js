const $=s=>document.querySelector(s), main=$('main'), modal=$('dialog')
const paths={
 home:'M3 10 12 3l9 7v11h-6v-7H9v7H3Z',
 cart:'M2 3h3l3 13h11l3-10H6M9 20h.1m9.9 0h.1',
 arrow:'M3 12h17m-7-7 7 7-7 7',
 phone:'M6 2h12v20H6ZM11 19h2',barcode:'M2 5v14m4-14v14M9 5v14m5-14v14m3-14v14m5-14v14',
 card:'M2 5h20v14H2Zm0 5h20m-16 5h3',coin:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M10 17V7h3a3 3 0 0 1 0 6h-3',
 receipt:'M5 22V2l3 2 4-2 4 2 3-2v20l-3-2-4 2-4-2ZM9 9h6m-6 5h4',
 check:'M4 12l5 5L20 6'
}
const icon=k=>'<svg viewBox="0 0 24 24" class="icon" aria-hidden="true"><path d="'+paths[k]+'"/></svg>'
$('#reset').insertAdjacentHTML('afterbegin',icon('home'))
const groups={
 '스무디/프라페':'망고 스무디|딸기 스무디|말차 프라페|초코 프라페',
 '에이드/주스':'레몬 에이드|자몽 에이드|청포도 에이드|오렌지 주스',
 '티':'청귤캐모마일티|자몽 허니 블랙티|복숭아 아이스티|제주 말차|얼그레이|레몬 생강차|히비스커스|페퍼민트|루이보스|유자차|체리 블랙티|재스민티|다즐링|오렌지티|딸기 허브티|녹차',
 '밀크티':'얼그레이 밀크티|흑당 밀크티|딸기 밀크티|말차 밀크티',
 '커피':'카페라떼|아메리카노|바닐라 라떼|카페모카|콜드브루|연유 라떼|카라멜 마키아토|헤이즐넛 커피|카푸치노|디카페인 커피|오트 라떼|흑임자 라떼|아인슈페너|돌체 라떼|코코넛 커피|플랫 화이트',
 '디카페인':'디카페인 라떼|디카페인 아메리카노|디카페인 모카|디카페인 바닐라',
 '논커피':'초코 라떼|딸기 라떼|고구마 라떼|말차 라떼'
}
const menus=Object.fromEntries(Object.entries(groups).map(([g,names])=>[g,names.split('|').map((name,i)=>({
 name,base:g==='커피'&&i===0?2900:g==='티'&&i===0?2500:[3200,3500,2900,3800][i%4],
 tone:['커피','디카페인'].includes(g)?4+i%3:g==='밀크티'?6:[0,1,2,3,5,0,1,3][i%8]
}))]))
const palettes=[['fff08b','df8114','eaf0d9'],['ffae84','a41522','fbe6dc'],['ffc270','a13f08','f9edd6'],['bfce74','355a26','e5ecdb'],['f2d9ae','663318','f3e8d9'],['aa4819','3b1306','ece3d7'],['f6dfb7','8a502e','f5ecd9']]
let uid=0
function citrus(x,y,r,color){
 return `<g transform="translate(${x} ${y}) scale(${r/50})"><circle r="50" fill="${color}"/><circle r="46" fill="#fff6cf"/><circle r="42" fill="${color}"/>${Array.from({length:10},(_,i)=>`<path transform="rotate(${i*36})" d="M0 0V-44M0 -9L10 -39M0 -13L6 -32" stroke="#fff9d9" stroke-width="2" opacity=".8"/>`).join('')}<circle r="5" fill="#fff6cf"/></g>`
}
function drink(t){
 const [a,b]=palettes[t],id='g'+uid++
 const ice=Array.from({length:9},(_,i)=>`<rect x="${77+i%3*29}" y="${37+Math.floor(i/3)*26}" width="28" height="27" rx="6" transform="rotate(${i*37} ${91+i%3*29} ${50+Math.floor(i/3)*26})" fill="#fff" opacity=".${i%3+1}" stroke="white" stroke-width="3"/>`).join('')
 return `<svg class="drink" aria-hidden="true" viewBox="0 0 240 196">
 <defs><linearGradient id="${id}" x2="0" y2="1"><stop stop-color="#${b}"/><stop offset=".43" stop-color="#${b}"/><stop offset="1" stop-color="#${a}"/></linearGradient>
 <linearGradient id="${id}s"><stop stop-color="#fff" stop-opacity=".8"/><stop offset=".12" stop-opacity=".13"/><stop offset=".2" stop-color="white" stop-opacity=".33"/><stop offset=".38" stop-color="white" stop-opacity="0"/><stop offset=".83" stop-opacity=".17"/><stop offset="1" stop-color="white" stop-opacity=".8"/></linearGradient>
 <radialGradient id="${id}d"><stop stop-opacity=".29"/><stop offset="1" stop-opacity="0"/></radialGradient></defs>
 <ellipse cx="128" cy="170" rx="87" ry="15" fill="url(#${id}d)"/>
 <path d="M66 45Q120 22 174 45L163 165Q120 183 77 165Z" fill="url(#${id})" stroke="white" stroke-width="3"/>
 <ellipse cx="120" cy="46" rx="53" ry="12" fill="#${b}" stroke="#fff9" stroke-width="3"/>${ice}
 ${t<2?citrus(129,110,30,t?'#ff7652':'#efc832'):''}
 <path d="M66 45Q120 74 174 45L163 165Q120 183 77 165Z" fill="url(#${id}s)"/>
 <path d="M75 56L84 156M164 60L156 154" stroke="#fffc" stroke-width="3" fill="none"/>
 ${t<4?`<path d="M119 45Q106 9 77 17Q79 43 119 45Q126 8 152 10Q151 38 119 45" fill="#417446"/><path d="M90 25L119 45 143 19" stroke="#b9d778" stroke-width="2" fill="none"/>`:''}
 ${t<3?citrus(177,146,29,['#a9c731','#fa825d','#ffa82e'][t]):''}</svg>`
}
const won=n=>n.toLocaleString('ko-KR')+'원'
const price=x=>(x.base+(x.extra?500:0))*x.qty
const total=()=>won(cart.reduce((n,x)=>n+price(x),0))
const btn=(label,action,cls='',attrs='')=>`<button class="${cls}" onclick="${action}" ${attrs}>${label}</button>`
let group='티',draft,member=false,count=0,filter='전체'
let cart=[{...menus.티[0],qty:1,temp:'HOT'}]
function bar(content){$('footer').innerHTML='<div class="bar">'+content+'</div>'}
function focusMain(){scrollTo(0,0);main.querySelector('h1').focus({preventScroll:true})}
function home(){
 main.innerHTML=`<section class="hero"><small>SEASONAL TEA</small><h1 tabindex="-1">청귤의 향을 담은 한 잔</h1><p>청귤캐모마일티　2,500원</p>
 <div class="art"><svg viewBox="0 0 360 200" aria-hidden="true"><circle cx="190" cy="145" r="135" fill="#e3ed9f"/><path fill="#719759" d="M61 155Q-11 148 6 72Q73 87 61 155M255 113Q232 36 340 28Q333 111 255 113"/>${citrus(85,155,55,'#b2cc43')}${citrus(276,163,62,'#ffbb41')}</svg>${drink(0)}</div></section>
 <nav aria-label="메뉴 분류">${Object.keys(groups).map(g=>btn(g,`group='${g}';filter='전체';home()`,'',`aria-pressed="${g===group}"`)).join('')}</nav>
 <div class="tools">${['전체','인기'].map(f=>btn(f,`filter='${f}';home()`,'',`aria-pressed="${filter===f}"`)).join('')}<span>${group} · ${listed().length}종</span></div>
 <section class="grid">${listed().map((x,i)=>btn(`<span class="photo" style="background:#${palettes[x.tone][2]}">${drink(x.tone)}</span><b>${x.name}</b><strong>${won(x.base)}</strong><i aria-hidden="true">＋</i>`,`options(${i})`,'product')).join('')}</section>`
 basket();focusMain()
 $('nav [aria-pressed=true]').scrollIntoView({block:'nearest',inline:'center'})
}
function listed(){return menus[group].slice(0,filter==='전체'?16:4)}
function basket(){
 bar(`<div class="mini">${cart.map((x,i)=>`<div>${drink(x.tone)}<span>${x.name}<small>${x.temp} · ${x.qty}잔</small></span>${btn('×',`cart.splice(${i},1);basket()`,'',`aria-label="${x.name} 삭제"`)}</div>`).join('')}</div>`+
 btn(icon('cart')+' '+cart.reduce((n,x)=>n+x.qty,0),'orders()','cart','aria-label="장바구니"')+
 `<div class="total" aria-live="polite"><small>총 결제 금액</small><b>${total()}</b></div>`+btn('결제하기 '+icon('arrow'),'orders()','primary',cart.length?'':'disabled'))
}
function box(title,content){
 modal.oncancel=null;modal.innerHTML='<h2 id="heading">'+title+'</h2>'+content
 if(!modal.open)modal.showModal()
}
const pair=(label,fn)=>'<div class="pair">'+btn('취소','modal.close()')+btn(label,fn,'primary','id="ok"')+'</div>'
function step(x,i=-1){
 return '<div class="step">'+btn('−',`adjust(${i},-1)`,'',`aria-label="수량 줄이기" ${x.qty===1?'disabled':''}`)+x.qty+btn('+',`adjust(${i},1)`,'','aria-label="수량 늘리기"')+'</div>'
}
function adjust(i,n){if(i<0){draft.qty+=n;refresh()}else{cart[i].qty+=n;orders()}}
function refresh(){
 $('.step').outerHTML=step(draft)
 $('#amount').textContent=won(price(draft))
 modal.querySelectorAll('[data-temp]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.temp===draft.temp))
 $('#ok').disabled=!draft.temp
}
function options(i){
 draft={...listed()[i],temp:'',qty:1}
 box(draft.name,`<div class="row">${drink(draft.tone)}${step(draft)}<b id="amount"></b></div>
 <p>온도를 선택해 주세요</p><div class="pair">${['HOT','ICED'].map(t=>btn(t,`draft.temp='${t}';refresh()`,'',`data-temp="${t}"`)).join('')}</div>
 <label><input type="checkbox" onchange="draft.extra=this.checked;refresh()">유료 옵션 · 시럽 추가 (+500원)</label>
 <label><input type="checkbox" onchange="draft.less=this.checked">무료 옵션 · 덜 달게</label>`+pair('선택완료','add()'))
 refresh()
}
function add(){
 const match=cart.find(x=>x.name===draft.name&&x.temp===draft.temp&&!!x.extra===!!draft.extra&&!!x.less===!!draft.less)
 if(match)match.qty+=draft.qty;else cart.push(draft)
 modal.close();basket();$('.mini').scrollLeft=$('.mini').scrollWidth
}
function page(title,content,actions='',note=''){
 main.innerHTML=`<section class="panel"><small>${note}</small><h1 tabindex="-1">${title}</h1>${content}</section>`
 bar(actions);focusMain()
}
const summary=()=>`<section class="summary">주문 금액<b>${total()}</b>할인 금액<b>0원</b>결제 금액<b>${total()}</b></section>`
const actions=(back,next,label='다음')=>btn('전체취소','reset()','quiet')+btn('이전',back)+btn(label,next,'primary')
function orders(){
 page('주문 확인',cart.length?cart.map((x,i)=>`<div class="row">${drink(x.tone)}<span>${x.name}<small>${x.temp}${x.extra?' · 시럽 추가':''}${x.less?' · 덜 달게':''}</small></span>${step(x,i)}<b>${won(price(x))}</b>${btn('×',`cart.splice(${i},1);orders()`,'quiet',`aria-label="${x.name} 삭제"`)}</div>`).join('')+summary():'담긴 상품이 없습니다.',cart.length?actions('home()','loyalty()'):btn('메뉴로','home()','primary'))
}
const tile=(k,text,fn)=>btn(icon(k)+text,fn)
function loyalty(){
 page('스탬프를 적립하시겠어요?',`<p>가상 회원으로 체험할 수 있어요.</p><div class="tiles">${tile('phone','휴대폰번호 조회','keypad()')}${tile('barcode','앱 바코드 조회','member=true;loyalty()')}${tile('coin','포인트 적립','member=true;loyalty()')}</div>`+
 (member?'<table><tr><th>회원</th><th>전화번호</th><th>스탬프</th><th>쿠폰</th></tr><tr><td>가상 회원</td><td>010-****-****</td><td>8개</td><td>0개</td></tr></table>':'')+summary(),actions('orders()','payment()',member?'다음':'적립 생략'),'STEP 01')
}
function keypad(){
 box('스탬프 적립하기','<p>실제 번호 대신 임의의 숫자 8자리를 누르세요.</p><output></output><div class="pad">'+['1','2','3','4','5','6','7','8','9','전체 삭제','0','⌫'].map(k=>btn(k,`key('${k}')`)).join('')+'</div>'+pair('선택완료','member=true;modal.close();loyalty()'));key('전체 삭제')
}
function key(k){
 count=k==='전체 삭제'?0:k==='⌫'?Math.max(0,count-1):Math.min(8,count+1)
 const mask='•'.repeat(count)
 $('output').innerHTML='<b>010</b><b>'+mask.slice(0,4)+'</b><b>'+mask.slice(4)+'</b>';$('#ok').disabled=count!==8
}
modal.onkeydown=e=>{if($('output')&&/^(\d|Backspace)$/.test(e.key)){e.preventDefault();key(e.key==='Backspace'?'⌫':e.key)}}
function payment(){
 page('결제 방식을 선택해 주세요','<p>모의 결제입니다. 실제로 청구되지 않습니다.</p><div class="tiles">'+['카드결제','PAYCO','카카오페이','네이버페이','제로페이','기타 간편결제','쿠폰 / 복합 결제'].map((x,i)=>tile(i?'phone':'card',x,`pay('${x}')`)).join('')+'</div>'+summary(),btn('전체취소','reset()','quiet')+btn('이전','loyalty()') ,'STEP 02')
}
function pay(method){
 page(method==='카드결제'?'카드를 넣어주세요.':method+' 체험','<div class="notice">'+icon('card')+'<h2>'+total()+'</h2><p>모의 결제 처리 중입니다. 실제 카드가 필요하지 않습니다.</p></div>',btn('실패 체험',`box('결제 실패','다른 결제 수단을 선택해 주세요.'+btn('확인','modal.close();payment()','primary'))`)+btn('이전','payment()')+btn('모의 결제 승인','receipt()','primary'))
}
function receipt(){
 page('결제가 완료되었습니다',summary())
 box('영수증을 출력하시겠어요?',icon('receipt')+'<p>결제 금액　'+total()+'</p><div class="pair">'+btn('아니요','finish()')+btn('예','preview()','primary')+'</div>')
 modal.oncancel=e=>{e.preventDefault();finish()}
}
function preview(){
 modal.close();modal.oncancel=null
 page('영수증 미리보기','<p>체험용 · 실제 출력 없음</p>'+cart.map(x=>'<div class="row">'+x.name+' × '+x.qty+'<b>'+won(price(x))+'</b></div>').join('')+summary(),btn('주문 종료','finish()','primary'))
 cart=[];member=false;count=0
}
function finish(){modal.oncancel=null;modal.close();cart=[];member=false;count=0;group='티';filter='전체';home()}
function reset(){if(!cart.length)return finish();box('주문을 모두 취소할까요?',pair('전체취소','finish()'))}
home()
