// Chapter 7 opens a typed conversation. The next story keeps its own persistent chapter id.
const visitChapterId = 8;
const closetItems = [
  {key:'top',label:'상의',names:['네이비 재킷','라일락 카디건','크림 니트']},
  {key:'bottom',label:'하의',names:['일자 슬랙스','플리츠스커트','스트레이트 데님']},
  {key:'shoe',label:'신발',names:['가죽 로퍼','워킹 스니커즈','스트랩 플랫']}
];
const visitEvents = [
  {day:'목요일',time:'14:00 – 15:00',title:'협력사 첫 미팅',place:'서관 3층 미팅룸',walk:'역에서 도보 15분',note:'비즈니스 캐주얼. 재킷은 선택. 도착하면 로비에서 담당자에게 연락해 주세요.'},
  {day:'화요일',time:'10:30 – 11:30',title:'샘플실 방문',place:'동관 2층 샘플실',walk:'로비에서 샘플실까지 계단 이동',note:'복장 자유. 현장에서는 앞이 막힌 신발을 신어 주세요. 명함과 샘플 목록을 챙겨 주세요.'}
];
let visitEventIndex=0;
let wearing=[0,0,0];

const externalVisit = {
  name:'캘린더에 외부 미팅이 떴다',place:'외부 미팅',who:'내 생각',room:0,
  scenes:[
    {topic:'캘린더에서 방문 조건 읽기',kind:'calendar',action:true,scene:'외근 전날 저녁. 업무 캘린더를 열었어요. 내일 일정을 눌러 장소와 준비할 것을 확인해 보세요.',
     line:'내일 어디에서 만나기로 했지?',choices:[['초대 내용을 확인한다.','일정과 방문 장소를 확인했어요.','초대 메모에서 복장과 이동 조건을 함께 살펴봤어요.','캘린더에 적힌 장소에서 뵐게요.',1]],reflect:'방문 전에 초대 메모에서 무엇을 확인했나요?'},
    {topic:'하루 일정에 맞춰 옷 조합하기',kind:'closet',action:true,scene:'내일 입을 옷을 꺼내 봐요. 거울을 보면서 상의와 하의, 신발을 바꿔 볼 수 있어요.',
     line:'이 차림으로 이동하고 회의할 수 있을까?',choices:[],reflect:'내 옷장에서 어떤 조합이 그날의 이동과 미팅에 잘 맞았나요?'},
    {topic:'재킷 주머니 덮개 정리하기',action:true,scene:'며칠 뒤 또 다른 미팅 날. 오늘은 덮개가 달린 재킷을 입었어요. 왼쪽 덮개만 주머니 속으로 말려 들어갔네요.',
     line:'한쪽만 들어가 있어서 양쪽 모양이 다르네.',prompt:'주머니 덮개를 어떻게 할까요?',
     choices:[
       ['왼쪽 덮개를 꺼내 양쪽이 똑같이 놓이게 한다.','양쪽 선이 가지런해졌네.','덮개가 겉에 놓이는 디자인이라 자연스럽게 정리됐어요.','덮개가 말려 들어갔네요. 잠깐 정리할게요.',1],
       ['안에 넣을 수 있는 디자인이라 양쪽 덮개를 모두 넣는다.','양쪽이 평평해졌네.','덮개가 안으로 매끈하게 들어가는 재킷이라면 가능한 연출이에요. 실내인지 실외인지로 예절 점수가 정해지지는 않아요.','이 재킷은 덮개를 안으로 넣어도 편하네요.',1],
       ['가방과 휴대폰을 들고 있어 일단 인사부터 한다.','짐을 놓고 나서 정리해도 되겠다.','덮개 모양은 옷매무새의 문제예요. 상대가 이미 인사를 건넸다면 응대한 뒤 정리해도 자연스러워요.','안녕하세요. 먼저 짐을 내려놓겠습니다.',0]
     ],reflect:'재킷의 모양과 인사 타이밍을 함께 생각하면 무엇부터 하게 될까요?'},
    {topic:'손과 주머니, 앉을 때의 단추',action:true,scene:'명함을 주고받고 의자를 권유받았어요. 휴대폰과 열쇠가 재킷 한쪽에 몰려 있고, 싱글 투버튼 재킷의 위 단추가 잠겨 있어요.',
     line:'앉아 보니 앞자락이 당기고 주머니가 묵직하네.',prompt:'어떻게 자리를 잡을까요?',
     choices:[
       ['위 단추를 풀고 휴대폰과 열쇠는 가방에 넣는다.','편하게 앉을 수 있고 명함도 구겨지지 않겠네.','일반적인 싱글 투버튼 재킷은 서 있을 때 위 단추를 잠그고 앉을 때 풀면 앞판이 편해요. 무거운 물건을 나누면 주머니도 덜 처져요.','자료를 꺼내고 바로 시작할게요.',1],
       ['인사할 때는 주머니에서 손을 빼고, 자리에 앉으며 옷매무새를 정리한다.','악수하거나 명함을 받을 손이 비었네.','상대가 손을 내밀 때 바로 응할 수 있어요. 앉으면서 당기는 단추를 풀면 돼요.','반갑습니다. 명함 감사합니다.',1],
       ['두 단추를 다 잠근 채로 앉는다.','앉으니까 아랫단이 조금 당기네.','이 장면의 싱글 투버튼 재킷은 아래 단추를 열어 두는 방식이 일반적이에요. 앉아서 불편하면 위 단추도 풀어 보세요.','잠깐 옷매무새만 정리할게요.',0]
     ],reflect:'받은 명함과 무거운 소지품을 어디에 두면 앉아서도 편할까요?'}
  ]
};
stories[visitChapterId]=externalVisit;

function prepareVisit(history){
  visitEventIndex=history.lastVisitEvent===0?1:history.lastVisitEvent===1?0:Math.floor(Math.random()*visitEvents.length);
  history.lastVisitEvent=visitEventIndex;
  wearing=[0,0,0];
  updateLookChoice();
}
function updateLookChoice(){
  const names=closetItems.map((group,i)=>group.names[wearing[i]]);
  const feedback=visitEventIndex===0
    ? ['재킷을 선택했어요. 초대에 적힌 복장에 맞고, 도보 이동 때는 들고 가도 돼요.','재킷이 선택인 날이에요. 카디건은 이동 중 벗고 입기 편해요.','초대에 재킷이 선택이라고 적혀 있어요. 니트만으로도 미팅을 준비할 수 있어요.'][wearing[0]]
    : '샘플실의 요청은 앞이 막힌 신발이에요. 고른 '+names[2]+'도 발끝을 덮어요.';
  const movement=['로퍼를 신고 걸을 때 뒤꿈치가 쓸리지 않는지 살펴봐요.','걷기 편한 스니커즈라 이동할 때 발이 편하겠어요.','계단을 오르기 전에 플랫의 스트랩이 잘 잠겼는지 확인해요.'][wearing[2]];
  externalVisit.scenes[1].choices=[[names.join(' · '),'내일 옷은 이렇게 준비해 두자.',feedback+' '+movement,'방문 일정과 이동 경로를 확인했어요.',1]];
}
function agendaView(preview=false){
  const event=visitEvents[visitEventIndex];
  if(preview)return '<div class="agenda visit-preview"><b>업무 캘린더</b><p>내일 외근이네. 어디로 가고 뭘 챙겨야 하지?</p></div>';
  return `<div class="agenda"><header><span>업무 캘린더</span><b>내일 · ${event.day}</b></header><p class="agenda-row"><time>09:00</time> 팀 일정 확인</p><details class="invite"><summary><time>${event.time}</time><strong>${event.title}</strong></summary><dl><dt>장소</dt><dd>${event.place}</dd><dt>이동</dt><dd>${event.walk}</dd><dt>메모</dt><dd>${event.note}</dd></dl></details></div>`;
}
function closetView(){
  const event=visitEvents[visitEventIndex];
  const layers=['base','bottom'+wearing[1],'shoe'+wearing[2],'top'+wearing[0]];
  const look=externalVisit.scenes[1].choices[0][0];
  return `<section class="closet"><header><b>윤서의 옷장</b><span>${event.day} · ${event.title}</span></header><div class="closet-mirror"><div class="look" role="img" aria-label="${look}">${layers.map(name=>`<img alt="" src="art/wardrobe/${name}.png" width="72" height="112">`).join('')}</div></div><p class="closet-note">${event.walk} · ${event.note}</p></section>`;
}
function closetControls(){
  return '<h2 class="prompt">내일 입을 옷</h2><div class="closet-controls">'+closetItems.map((group,i)=>
    `<div><span>${group.label}</span>${btn('wearPrev'+i,'‹','cycle','aria-label="'+group.label+' 이전"')}<strong aria-live="polite">${group.names[wearing[i]]}</strong>${btn('wearNext'+i,'›','cycle','aria-label="'+group.label+' 다음"')}</div>`
  ).join('')+'</div>'+btn('pick0','이 차림으로 준비하기','btn gold');
}
function changeGarment(action,button){
  const i=Number(action.slice(-1)), count=closetItems[i].names.length;
  wearing[i]=(wearing[i]+(action.startsWith('wearNext')?1:-1)+count)%count;
  updateLookChoice();
  const stage=document.querySelector('.closet');
  stage.outerHTML=closetView();
  button.parentElement.querySelector('strong').textContent=closetItems[i].names[wearing[i]];
}
