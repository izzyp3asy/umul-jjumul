// The first choice in each authoring record is correct. Display order is set per game.
const officeExpressions = [
  ['익일', '기준이 되는 날의 다음 날', '화요일 접수 건은 접수일 익일에 발송합니다.', '언제 발송할 예정일까요?',
    '수요일', '화요일 바로 다음 날이에요.', '화요일', '접수한 날은 당일이에요.', '월요일', '월요일은 접수일의 전날이에요.', '신청일 익일에 결과를 알려 드려요.'],
  ['차주', '기준이 되는 주의 다음 주', '이번 주에는 초안을 쓰고, 차주 회의에서 검토해요.', '언제 초안을 함께 살펴볼까요?',
    '다음 주 회의에서', '지금 기준으로 한 주 뒤를 가리켜요.', '이번 주 마지막 날에', '차주는 이번 주 안의 어느 날을 가리키지 않아요.', '다음 달 첫 회의에서', '기준 단위는 달이 아니라 주예요.', '차주 화요일에 다시 뵐게요.'],
  ['전일', '기준이 되는 날의 바로 전날', '금요일 행사 전일까지 명찰을 받아 주세요.', '가장 늦게 받아도 되는 날은 언제일까요?',
    '목요일', '행사가 열리는 금요일의 하루 전이에요.', '금요일', '금요일은 행사 당일이에요.', '토요일', '토요일은 행사가 끝난 다음 날이에요.', '교육 전일에 안내 문자를 보내 드립니다.'],
  ['초안', '고치고 다듬기 위해 처음 잡아 본 문서', '기획안 초안을 보냅니다. 빠진 내용을 알려 주세요.', '받은 문서를 어떻게 다루면 좋을까요?',
    '빠진 내용이나 수정 의견을 전한다.', '완성하기 전에 방향과 내용을 확인하는 단계예요.', '바로 최종본으로 배포한다.', '초안에는 의견에 따라 달라질 내용이 있어요.', '제목만 적힌 빈 양식이라고 본다.', '초안에는 작성자가 처음 정리한 내용이 들어 있어요.', '회의 전에 목차 초안부터 공유할게요.'],
  ['취합', '여러 곳에서 받은 자료를 한데 모음', '팀별 참석 인원을 취합해 총원을 알려 주세요.', '요청받은 결과물은 무엇일까요?',
    '팀별 응답을 모아 합산한 인원', '여러 팀의 응답을 한데 모아야 전체 인원을 알 수 있어요.', '우리 팀 인원만 적은 쪽지', '다른 팀의 응답도 함께 모아야 해요.', '팀마다 따로 보낸 행사 안내', '안내를 보내는 일과 응답을 모으는 일은 달라요.', '각자 적은 질문을 취합해서 전달할게요.'],
  ['인계', '맡은 일이나 물건을 다음 담당자에게 넘김', '퇴근 전에 미처리 건을 야간 담당자에게 인계해 주세요.', '어떤 행동이 요청에 맞을까요?',
    '남은 일과 진행 상황을 다음 담당자에게 전한다.', '다음 사람이 이어서 처리할 수 있게 넘기는 일이에요.', '남은 일을 모두 완료로 표시한다.', '미처리 건은 앞으로 해야 할 일이에요.', '내일 내가 볼 메모만 남긴다.', '누가 이어받을지 정해져 있으니 그 사람에게 전달해야 해요.', '거래처 연락처와 마지막으로 협의한 내용을 인계했어요.'],
  ['결재', '권한이 있는 사람이 안건을 검토해 승인함', '팀장님 결재가 나면 출장 일정을 확정해요.', '무엇을 기다리는 상황일까요?',
    '출장 안건에 대한 승인', '팀장님이 안건을 검토하고 승인해야 일정을 확정해요.', '출장비 카드 대금 납부', '돈을 치르는 말은 결제예요.', '출장지 도착 알림', '아직 일정을 확정하기 전이에요.', '구매 요청서를 결재받은 뒤 주문할게요.'],
  ['결제', '물건값이나 서비스 대금을 치름', '회의실 예약은 카드 결제 후 확정됩니다.', '예약을 확정하려면 무엇을 해야 할까요?',
    '카드로 이용료를 낸다.', '가격을 지불하는 절차예요.', '팀장에게 승인 도장을 받는다.', '승인 절차를 가리킬 때는 결재라고 써요.', '예약 안내를 팀에 전달한다.', '여기서 필요한 건 안내 공유가 아니라 이용료 납부예요.', '참가비 결제 영수증을 첨부합니다.'],
  ['참조', '판단하거나 이해할 때 다른 자료를 참고함', '작성 예시는 첨부한 지난달 보고서를 참조해 주세요.', '첨부 파일을 어떻게 쓰라는 뜻일까요?',
    '새 보고서를 쓸 때 예시로 살펴본다.', '지난달 자료를 작성에 참고하라는 뜻이에요.', '지난달 보고서를 그대로 제출한다.', '예시를 보라는 것이지 그대로 제출하라는 뜻은 아니에요.', '첨부 파일을 수정해서 반송한다.', '지난달 파일 자체를 고쳐 달라는 요청은 없어요.', '세부 일정은 공지 하단의 표를 참조해 주세요.'],
  ['별첨', '본문과 따로 붙인 자료', '장소별 이동 경로는 별첨 약도를 확인해 주세요.', '약도는 어디에서 찾을까요?',
    '본문과 함께 제공된 별도 자료', '약도를 안내문 밖의 별도 자료로 붙였어요.', '안내문 첫 문장', '별첨은 본문과 나누어 제공한 자료예요.', '행사가 끝난 뒤 올릴 후기', '이미 함께 제공한 약도를 확인해 달라는 안내예요.', '자세한 비용은 별첨 견적서에 적혀 있어요.'],
  ['유선', '업무 연락에서 전화 통화를 가리키는 말', '주소가 달라서 유선으로 확인한 뒤 발송해 주세요.', '어떤 방법으로 확인할까요?',
    '전화해서 주소를 확인한다.', '업무상 유선 확인은 보통 전화를 걸어 확인하는 일이에요.', '이메일로 주소를 요청한다.', '이메일 요청과 전화 확인은 연락 방식이 달라요.', '등록된 주소대로 바로 보낸다.', '발송하기 전에 주소가 맞는지 통화해야 해요.', '유선으로 안내드린 일정을 메일에도 적어 둡니다.'],
  ['보류', '결정이나 처리를 잠시 미루어 둠', '견적이 도착할 때까지 발주를 보류해 주세요.', '지금 주문은 어떻게 해야 할까요?',
    '견적이 올 때까지 주문을 잠시 미룬다.', '조건을 확인한 다음 다시 결정할 수 있도록 기다리는 거예요.', '앞으로도 주문하지 않기로 확정한다.', '영구 취소로 정한 것은 아니에요.', '지금 주문하고 나중에 금액을 확인한다.', '견적을 받기 전에는 주문을 진행하지 말라는 뜻이에요.', '추가 자료를 받을 때까지 판단을 보류했어요.'],
  ['정정', '잘못 적거나 알린 내용을 바로잡음', '회의 시간을 오후 네 시로 정정합니다.', '일정표에는 어떻게 반영할까요?',
    '기존 시간을 오후 네 시로 고친다.', '이전에 알린 시간을 바르게 고쳐 전달한 거예요.', '기존 회의 뒤에 회의를 하나 더 넣는다.', '회의를 추가한 것이 아니라 시각을 고쳤어요.', '회의를 취소하고 일정표에서 지운다.', '새로 안내한 시각에 회의가 열려요.', '메일에 잘못 적은 층수를 3층으로 정정합니다.'],
  ['시안', '최종안을 정하기 전에 시험 삼아 만든 안', '행사 안내판 시안 두 가지를 보내니 골라 주세요.', '받는 사람이 할 일은 무엇일까요?',
    '두 안을 비교해 사용할 방향을 고른다.', '완성 전에 구성을 검토하고 고를 수 있게 만든 안이에요.', '두 가지 모두 바로 출력한다.', '아직 어느 안을 사용할지 고르는 단계예요.', '행사 날짜를 새로 정한다.', '검토 대상은 행사 일정이 아니라 안내판이에요.', '자리 배치 시안을 보고 이동하기 편한지 확인해 주세요.']
].map(([term,gloss,example,ask,a,whyA,b,whyB,c,whyC,tip])=>({
  term,gloss,example,ask,choices:[[a,whyA],[b,whyB],[c,whyC]],key:0,meaning:gloss,tip
}));

function shuffleQuizItems(items){
  const result=items.slice();
  for(let i=result.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [result[i],result[j]]=[result[j],result[i]];
  }
  return result;
}

function dealQuiz(bank,history){
  const terms=bank.map(q=>q.term);
  const size=Math.min(7,terms.length);
  const remaining=uniqueValid(history.quizRemaining,terms);
  // Add newly introduced terms to an existing unfinished cycle.
  if(remaining.length){
    const known=history.quizKnownTerms??terms.filter(term=>!extraExpressions.some(q=>q.term===term));
    remaining.push(...terms.filter(term=>!known.includes(term)&&!remaining.includes(term)));
  }
  history.quizKnownTerms=terms;
  const previous=uniqueValid(history.lastQuizTerms,terms);
  const selected=shuffleQuizItems(remaining).slice(0,size);
  let available=remaining.filter(term=>!selected.includes(term));
  if(selected.length<size){
    const refill=shuffleQuizItems(terms.filter(term=>!selected.includes(term)));
    const preferred=refill.filter(term=>!previous.includes(term));
    const fallback=refill.filter(term=>previous.includes(term));
    const added=preferred.concat(fallback).slice(0,size-selected.length);
    selected.push(...added);
    available=refill.filter(term=>!added.includes(term));
  }
  history.quizRemaining=available;
  history.lastQuizTerms=selected;
  return shuffleQuizItems(selected).map(term=>{
    const question=bank.find(q=>q.term===term);
    const choices=shuffleQuizItems(question.choices);
    return {...question,choices,key:choices.indexOf(question.choices[question.key])};
  });
}
