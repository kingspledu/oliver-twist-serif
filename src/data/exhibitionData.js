import { NOVEL_STATS } from './chapters.js';

export const ROOMS = [
  {
    id: 'lobby',
    short: '로비',
    name: '로비 · 올리버 트위스트',
    subtitle: 'PROLOGUE · LONDON 1838',
    epigraph: '안개가 걷히기 전, 이름 없는 아이의 첫 울음이 이 복도에서 비롯되었다.',
    x: 0,
    z: 24,
    w: 10,
    d: 8,
    spawn: [0, 1.65, 25.8],
    lookAt: [0, 1.7, 20],
    mapRect: [86, 178, 48, 28],
    stats: [
      { value: '53', label: '연재된 장의 수' },
      { value: '160,579', label: '활자의 총량' },
    ],
    narrative:
      '1837년 겨울부터 1839년 봄까지, 찰스 디킨스가 매달 런던의 독자들 앞에 내어놓은 쉰세 장의 기록이다. 책장 속에 접혀 있던 십육만 개의 활자를 펼쳐 열두 개의 방에 세웠다. 구빈원의 싸늘한 마룻바닥에서 런던의 안개 낀 골목을 지나 브라운로의 고요한 서재까지, 소년이 걸어간 거리를 이제 당신의 걸음으로 건너 보라.',
    material:
      '벽면에 걸린 소년의 원형 초상과 바닥에 고인 빛은 그해 런던의 낮과 밤을 비추는 거울이다.',
    tourText:
      '이곳이 시작의 문이다. 1838년 런던의 활자 십육만 개가 이제부터 열두 개의 방으로 펼쳐진다. 첫걸음을 중앙 복도로 옮겨 보자.',
  },
  {
    id: 'hall',
    short: '홀',
    name: '장마다 한 장',
    subtitle: 'CENTRAL CORRIDOR · LIII CHAPTERS',
    epigraph: '천장에 드리운 백육십 장의 종이는 그해 런던이 삼킨 숨결의 길이다.',
    x: 0,
    z: 0,
    w: 10,
    d: 40,
    spawn: [0, 1.65, 16],
    lookAt: [0, 2.2, -10],
    mapRect: [86, 46, 48, 132],
    stats: [
      { value: '160', label: '천장에 매달린 종이 띠' },
      { value: '5,374', label: '가장 긴 장의 단어 수 (제39장)' },
    ],
    narrative:
      '머리 위로 드리운 백육십 장의 종이는 소설의 제1장부터 제53장까지를 천 단어마다 한 띠씩 잘라 매단 것이다. 분량이 무거운 장일수록 종이는 바닥을 향해 깊게 내려온다. 그 사이로 유독 노랗게 물든 열한 번의 자리는, 소년의 운명이 돌이킬 수 없이 꺾이던 날들의 기록이다.',
    material:
      '어느 종이든 손끝으로 누르면 그 장의 원문 첫머리와 단어의 무게가 열린다.',
    tourText:
      '고개를 들어 보라. 쉰세 장의 원문이 실제 분량 그대로 머리 위에 드리워져 있다. 노란 종이들은 소년의 삶이 크게 흔들리던 열한 번의 고비다.',
  },
  {
    id: 'chairs',
    short: '의자',
    name: '빈 식탁과 의자',
    subtitle: 'THE WORKHOUSE · CHAPTER I–VII',
    epigraph: '“선생님, 조금만 더 주세요.” — 그 한마디가 돌벽을 흔들었다.',
    x: -12,
    z: 13,
    w: 14,
    d: 10,
    spawn: [-8.5, 1.65, 13],
    lookAt: [-15.5, 1.5, 13],
    mapRect: [42, 136, 44, 34],
    stats: [
      { value: '36', label: '구빈원의 나무 의자' },
      { value: '1', label: '하루에 허락된 묽은 죽 한 국자' },
    ],
    narrative:
      '1834년 신구빈법이 세운 구빈원의 식당은 늘 숟가락이 빈 그릇을 긁는 소리로 가득했다. 제비뽑기에 걸린 아홉 살 아이가 빈 그릇을 받쳐 들고 일어나 “조금만 더 주세요”라 청했을 때, 어른들의 식탁은 얼어붙었다. 서른여섯 개의 침묵하는 나무 의자 맞은편에, 그날의 목소리만이 노란 의자 하나로 남았다.',
    material:
      '의자 위에 놓인 흰 쪽지와 노란 의자 앞의 빈 그릇을 누르면 구빈원 시절의 기록이 열린다.',
    tourText:
      '서른여섯 개의 어두운 의자가 줄지어 서 있다. 그 맞은편에 홀로 놓인 노란 의자, 빈 그릇 하나가 놓인 자리가 바로 올리버의 자리다.',
  },
  {
    id: 'stacks',
    short: '시편',
    name: '가져가세요',
    subtitle: 'LONDON BROADSIDES · VI POEMS',
    epigraph: '거리의 바람에 흩날리던 종이처럼, 마음에 닿는 시 한 장을 품에 넣으라.',
    x: 12,
    z: 13,
    w: 14,
    d: 10,
    spawn: [8.5, 1.65, 13],
    lookAt: [14.5, 1.2, 13],
    mapRect: [134, 136, 44, 34],
    stats: [
      { value: '6', label: '거리의 시편' },
      { value: '∞', label: '가져가도 줄지 않는 종이' },
    ],
    narrative:
      '19세기 런던의 골목 어귀에는 한 페니에 팔리던 낱장 시편(Broadside)이 흔했다. 소설 속 여섯 장면을 건져 올려 새 활자로 찍은 시 여섯 편을 바닥에 쌓아 두었다. 마음에 오래 머무는 종이가 있다면 한 장 집어 품에 넣으라. 당신이 가져간 뒤에도 종이 더미는 처음의 높이 그대로 남아 있을 것이다.',
    material:
      '품에 넣은 시편은 상단 [도록 펼치기]의 [품에 넣은 시편]에서 언제든 다시 꺼내 읽을 수 있다.',
    tourText:
      '바닥에 가지런히 쌓인 여섯 묶음의 종이는 소설에서 길어 올린 여섯 편의 시다. 걸음을 멈추고 마음에 남는 한 장을 품에 챙겨 보라.',
  },
  {
    id: 'crowd',
    short: '인물',
    name: '런던의 얼굴들',
    subtitle: 'PORTRAITS OF LONDON · XII FIGURES',
    epigraph: '선과 악, 연민과 배신이 한 도시의 안개 아래 나란히 서 있다.',
    x: -12,
    z: 2,
    w: 14,
    d: 10,
    spawn: [-8.5, 1.65, 2],
    lookAt: [-15, 1.65, 2],
    mapRect: [42, 98, 44, 38],
    stats: [
      { value: '12', label: '받침대 위의 초상' },
      { value: '879', label: '올리버의 이름이 불린 횟수' },
    ],
    narrative:
      '한 권의 소설을 지탱하는 것은 결국 사람의 얼굴이다. 구빈원의 고아 소년부터 촛불 아래 보석 상자를 움켜쥔 노인, 자정의 다리 위에서 목숨을 건 여인, 서재의 문을 열어 준 노신사까지 열두 명의 초상을 세웠다. 가까이 다가서면 그들은 말없이 당신 쪽으로 시선을 돌린다.',
    material:
      '각 초상을 누르면 원문에서 그 이름이 몇 번 불렸는지와 인물의 기록을 읽을 수 있다.',
    tourText:
      '열두 명의 인물이 고요히 서 있는 방이다. 한 걸음 다가설 때마다 그들의 시선이 조용히 당신을 향한다.',
  },
  {
    id: 'works',
    short: '소장품',
    name: '런던의 물건들',
    subtitle: 'RELICS OF THE STORY · XII CRATES',
    epigraph: '사람은 떠나도, 손때가 묻은 작은 물건 하나가 진실의 증인이 된다.',
    x: -24,
    z: 2,
    w: 10,
    d: 10,
    spawn: [-20.5, 1.65, 2],
    lookAt: [-25.5, 1.3, 2],
    mapRect: [8, 98, 34, 38],
    stats: [
      { value: '12', label: '빛이 고인 열린 상자' },
      { value: '1838', label: '사건의 증거품' },
    ],
    narrative:
      '운명의 매듭은 늘 사소한 물건에서 풀리거나 엉킨다. 빈 죽그릇, 훔친 실크 손수건, 서점 심부름으로 건네받은 5파운드 지폐, 그리고 템스강 바닥으로 가라앉았던 어머니의 금 로켓. 열두 개의 나무 상자 안에 그날의 증거품들이 희미한 빛을 머금은 채 놓여 있다.',
    material:
      '열린 상자 위의 패찰을 누르면 그 물건이 등장한 장과 사연이 펼쳐진다.',
    tourText:
      '빈 그릇에서 어머니의 금 로켓까지, 소년의 운명을 뒤바꾼 열두 점의 물건이 나무 상자 안에서 은은히 빛나고 있다.',
  },
  {
    id: 'tunnel',
    short: '골목',
    name: '안개 낀 골목',
    subtitle: 'SAFFRON HILL · FIELD LANE',
    epigraph: '칠십 마일을 걸어 닿은 도시의 첫 얼굴은 젖은 돌과 검은 연기였다.',
    x: 12,
    z: 2,
    w: 14,
    d: 10,
    spawn: [8.5, 1.65, 2],
    lookAt: [16, 1.6, 2],
    mapRect: [134, 98, 44, 38],
    stats: [
      { value: '24', label: '런던 뒷골목을 배경으로 한 장' },
      { value: '70mi', label: '소년이 맨발로 걸어온 거리' },
    ],
    narrative:
      '장의사의 지하실을 빠져나와 일곱 밤을 들판에서 지새운 끝에 닿은 런던. 새프런 힐과 필드 레인의 좁은 골목은 낮에도 볕이 들지 않았다. 겹겹이 세운 스물네 개의 돌 판재 너머, 습한 안개 속에 가스등 불빛 하나가 위태롭게 흔들린다.',
    material:
      '골목 끝의 풍경을 누르면 소년이 런던에 처음 발을 들였던 제8장의 문장이 열린다.',
    tourText:
      '좁은 돌벽이 이어진 새프런 힐의 골목이다. 칠십 마일을 걸어온 소년이 처음 마주했던 차가운 도시의 그림자를 지나간다.',
  },
  {
    id: 'ocean',
    short: '템스강',
    name: '템스강의 안개',
    subtitle: 'LONDON BRIDGE · MIDNIGHT',
    epigraph: '세인트 세이비어 교회의 종이 열두 번 울릴 때, 강물은 비밀을 들었다.',
    x: 24,
    z: 13,
    w: 10,
    d: 10,
    spawn: [20.5, 1.65, 13],
    lookAt: [26.5, 1.7, 13],
    mapRect: [178, 136, 34, 34],
    stats: [
      { value: 'XLVI', label: '런던 브리지의 밤 (제46장)' },
      { value: '12:00', label: '낸시가 다리 계단에 선 시각' },
    ],
    narrative:
      '동쪽 끝의 큰 창 너머로 자정의 템스강이 검게 흐른다. 일요일 밤 열두 시, 낸시는 사익스의 눈을 피해 젖은 돌계단 아래로 내려와 브라운로와 로즈에게 올리버의 비밀을 건넸다. 강물 위에 부서지는 가로등 불빛은 그날 밤 그녀가 끝까지 놓지 않았던 마지막 양심의 색을 닮았다.',
    material:
      '창 너머의 런던 브리지를 누르면 제46장의 기록을 읽을 수 있다.',
    tourText:
      '창밖으로 자정의 템스강이 흐른다. 돌아갈 길이 없음을 알면서도 낸시가 진실을 건넸던 런던 브리지의 밤을 마주하는 방이다.',
  },
  {
    id: 'songs',
    short: '장면',
    name: '가까이 가면 한 장면',
    subtitle: 'FOUR TABLEAUX · LIGHT & SHADOW',
    epigraph: '네 개의 벽면에 멈춰 선 시간들이 걸음을 가까이할수록 숨을 쉰다.',
    x: -12,
    z: -10,
    w: 14,
    d: 10,
    spawn: [-8.5, 1.65, -10],
    lookAt: [-15, 1.7, -10],
    mapRect: [42, 54, 44, 44],
    stats: [
      { value: '4', label: '마주 보는 네 개의 풍경' },
      { value: '1838', label: '구빈원에서 서재까지의 빛' },
    ],
    narrative:
      '구빈원 식당의 외로운 햇살, 황혼의 가스등 골목, 자정의 템스강, 그리고 오후 세 시의 갈색 서재. 소설을 관통하는 네 번의 빛을 마주 보는 네 벽면에 걸었다. 화면 앞에 다가서면 바닥 위로 그 장면의 온기가 조용히 번져 나온다.',
    material:
      '각 풍경을 누르면 장면의 원문 인용과 기록이 열린다.',
    tourText:
      '소설 속 가장 깊은 네 장면을 마주 보는 방이다. 화면 가까이로 걸어가면 바닥에 번지는 빛의 색이 달라진다.',
  },
  {
    id: 'lamps',
    short: '등불',
    name: '켜 둔 밤',
    subtitle: 'SIX NOCTURNES · LAMPLIGHT',
    epigraph: '가장 어두운 밤에 켜진 등불만이 사람의 속마음을 비춘다.',
    x: 12,
    z: -10,
    w: 14,
    d: 10,
    spawn: [8.5, 1.65, -10],
    lookAt: [14.5, 1.4, -10],
    mapRect: [134, 54, 44, 44],
    stats: [
      { value: '6', label: '소설 속 여섯 번의 밤' },
      { value: 'AMBER', label: '다가설수록 밝아지는 등불' },
    ],
    narrative:
      '《올리버 트위스트》의 결정적인 순간들은 대개 해가 진 뒤에 찾아온다. 장의사의 문을 열고 달아나던 새벽, 페이긴의 촛불 아래, 처트시 저택의 총성, 폭풍우 치던 강가, 그리고 뉴게이트 감옥의 마지막 밤. 여섯 개의 등불은 당신이 다가설 때마다 조금 더 환하게 타오른다.',
    material:
      '오른쪽 아래 [등불 끄기]를 눌러 전시장의 불을 내리면 이 방의 호박빛이 더욱 또렷해진다.',
    tourText:
      '소설 속 여섯 번의 밤을 등불로 세웠다. 가까이 다가가는 등불마다 그 밤에 남겨진 질문 하나가 밝아진다.',
  },
  {
    id: 'journal',
    short: '산문',
    name: '세 편의 길이',
    subtitle: 'THREE ESSAYS · PAPER ROLLS',
    epigraph: '오래된 소설을 다시 읽는 일은, 결국 오늘의 우리를 비추는 일이다.',
    x: 24,
    z: -10,
    w: 10,
    d: 10,
    spawn: [20.5, 1.65, -10],
    lookAt: [26.5, 1.5, -10],
    mapRect: [178, 54, 34, 44],
    stats: [
      { value: '3', label: '도록에 실린 세 편의 산문' },
      { value: '4,240', label: '세 편을 합친 글자의 수' },
    ],
    narrative:
      '1838년의 런던을 오늘의 눈으로 다시 읽으며 적은 세 편의 산문이다. 벽에서 흘러내려 바닥까지 뻗은 세 줄의 종이는 각 글이 지닌 실제 분량만큼의 길이를 가졌다. 걸음을 멈추고 종이를 누르면, 천천히 읽을 수 있는 전문이 펼쳐진다.',
    material:
      '제1편 「빈 그릇 하나가 법정을 흔들 때」, 제2편 「두 블록 사이의 런던」, 제3편 「백열한 번 불린 이름, 낸시」.',
    tourText:
      '벽에서 바닥까지 이어진 세 줄의 종이는 이 전시를 위해 새로 쓴 세 편의 산문이다. 한 편쯤 펼쳐 천천히 읽어 보길 권한다.',
  },
  {
    id: 'next',
    short: '다음 장',
    name: '무제 · 제54장',
    subtitle: 'EPILOGUE · THE UNWRITTEN CHAPTER',
    epigraph: '디킨스의 책은 제53장에서 닫혔으나, 당신의 문장은 여기서 열린다.',
    x: 0,
    z: -24,
    w: 10,
    d: 8,
    spawn: [0, 1.65, -21.5],
    lookAt: [0, 1.7, -27.5],
    mapRect: [86, 12, 48, 34],
    stats: [
      { value: 'LIV', label: '아직 쓰이지 않은 제54장' },
      { value: 'SOUND', label: '글자가 선율로 변하는 방' },
    ],
    narrative:
      '전시장의 가장 북쪽, 사방이 따뜻한 호박빛 노랑으로 물든 마지막 방이다. 1838년의 이야기는 제53장에서 끝났지만, 오늘 당신이 세상 앞에 조용히 “조금만 더 달라”고 청하고 싶은 한 문장은 아직 쓰이지 않았다. 앞의 노란 점에 그 문장을 남기고, 벽면을 눌러 당신의 단어가 내는 소리를 들어 보라.',
    material:
      '남긴 문장은 이 기기에만 머무르며, 벽에 건 단어는 주소로 복사해 누군가에게 건넬 수 있다.',
    tourText:
      '열두 번째 방, 아직 쓰이지 않은 제54장이다. 정면 벽을 눌러 당신의 단어가 어떤 선율로 울리는지 들으며 오늘의 걸음을 마치자.',
  },
];

export const KEY_CHAPTER_NUMS = new Set([1, 2, 8, 10, 12, 22, 32, 39, 46, 50, 53]);

// 6 original literary poems (restrained, vivid, zero AI clichés)
export const POEMS = [
  {
    id: 'poem-1',
    roomId: 'stacks',
    category: '시편 I · 제2장',
    title: '빈 그릇의 무게',
    subtitle: '구빈원 저녁 식탁에서',
    source: '창작 시편 · 제2장 「조금만 더 주세요」에서',
    body: `쇠숟가락이 바닥을 긁기 전에
아이들의 눈이 먼저 그릇을 비웠다.

한 국자의 김은
열 걸음도 못 가 식어 버리고
벽 위의 괘종시계만 굶주림의 박자를 셌다.

제비는 가장 작은 손에 떨어졌고
소년은 빈 그릇을 두 손으로 받쳐 들었다.

“선생님, 조금만 더 주세요.”

그 짧은 말이 떨어지자
구빈원의 두꺼운 돌벽 위로
오래된 침묵이 천천히 갈라졌다.`,
  },
  {
    id: 'poem-2',
    roomId: 'stacks',
    category: '시편 II · 제8장',
    title: '칠십 마일의 새벽',
    subtitle: '바넷 언덕을 넘으며',
    source: '창작 시편 · 제8장 런던으로 가는 길에서',
    body: `신발 밑창이 닳아 없어질 무렵
들판의 바람은 석탄 연기 냄새로 바뀌었다.

일곱 번의 밤을 건초 더미에 묻어 두고
소년은 지도에도 없는 이름을 중얼거렸다.
런던, 런던.

바넷의 언덕 위로 안개가 걷히자
굴뚝마다 검은 구름을 뿜는 도시가 일어섰고
어른 코트를 질질 끄는 소년 하나가
모자를 삐딱하게 젖히며 다가왔다.

낯선 도시가 건넨 첫 번째 미소가
얼마나 좁은 골목으로 이어져 있는지
아홉 살의 발걸음은 아직 알지 못했다.`,
  },
  {
    id: 'poem-3',
    roomId: 'stacks',
    category: '시편 III · 제9장',
    title: '촛불과 실크 손수건',
    subtitle: '새프런 힐의 지하실',
    source: '창작 시편 · 제9장 페이긴의 소굴에서',
    body: `촛불 하나에 그림자가 열 개로 늘어난다.
노인은 바지 주머니에 시계와 손수건을 찔러 넣고
방 한가운데를 우스꽝스럽게 서성인다.

아이들은 웃으며 뛰어든다.
종소리가 울리지 않도록,
옷깃이 스치지 않도록,
가난을 장난처럼 익히는 오후.

손끝이 빨라질수록
아이들의 이름은 장부에서 지워지고
마루 밑 작은 상자 속 반지만
차가운 금빛으로 반짝인다.`,
  },
  {
    id: 'poem-4',
    roomId: 'stacks',
    category: '시편 IV · 제14장',
    title: '펜턴빌의 오후 세 시',
    subtitle: '브라운로의 서재',
    source: '창작 시편 · 제14장 서재의 고요에서',
    body: `세상에는 소리치지 않는 방도 있다.
벽을 메운 가죽 책등 위로
오후 세 시의 햇살이 비스듬히 내려앉고
창밖에서는 빗방울 대신 나뭇잎이 흔들린다.

따뜻한 수프 옆에서
소년은 벽에 걸린 여인의 초상을 올려다보았다.
알지 못하는 슬픈 눈매가
거울처럼 제 얼굴을 비추고 있었다.

“이 아이는 거짓을 말하지 않소.”

단 한 사람의 믿음이
긴 겨울의 문턱을 조용히 밀어 열었다.`,
  },
  {
    id: 'poem-5',
    roomId: 'stacks',
    category: '시편 V · 제46장',
    title: '런던 브리지의 돌계단',
    subtitle: '일요일 자정, 낸시',
    source: '창작 시편 · 제46장 런던 브리지 밀회에서',
    body: `템스강 위로 열두 시의 종소리가 가라앉는다.
돌계단은 젖어 있고
안개는 사람의 얼굴을 쉽게 지운다.

돌아갈 길이 없음을 알면서도
그녀는 어둠 속에서 가장 밝은 쪽으로 걸어 나왔다.
“나는 이미 늦었소. 다만 그 아이만큼은 구해 주시오.”

화려한 외투도, 안전한 내일도
그녀의 손에는 아무것도 없었다.
아직 망가지지 않은 한 아이의 이름만이
끝까지 놓지 않은 등불이었다.

새벽이 오기 전 다리를 건너며
그녀는 끝내 뒤돌아보지 않았다.`,
  },
  {
    id: 'poem-6',
    roomId: 'stacks',
    category: '시편 VI · 제53장',
    title: '흰 대리석 위의 이름',
    subtitle: '마지막 책장을 덮으며',
    source: '창작 시편 · 제53장 종장에서',
    body: `교구 서기가 알파벳 순서대로 지어 준 이름,
S 다음이 T여서 얻은 우연한 성씨.
누구의 아들도 아니었던 아이는
마침내 어머니의 반지와 함께 제 이야기를 되찾았다.

구빈원의 좁은 문도,
새프런 힐의 젖은 계단도
모두 지나간 계절이 되었으나

시골 교회의 흰 대리석 판 위에는
단 하나의 이름만이 남아 있다.
아그네스.

기억하는 이가 곁에 있는 한
어둠 속에 묻혔던 이름도
언젠가 따뜻한 빛 아래 다시 불린다.`,
  },
];

// 3 full-length literary essays in dignified 19th-century chronicler prose
export const ESSAYS = [
  {
    id: 'essay-1',
    roomId: 'journal',
    category: '산문 I · 1,240자',
    title: '빈 그릇 하나가 법정을 흔들 때',
    subtitle: '1834년 신구빈법과 제2장의 침묵에 대하여',
    charCount: 1240,
    source: '전시 도록 산문 · 제1편',
    paragraphs: [
      '《올리버 트위스트》를 펼친 이라면 누구나 제2장의 짧은 대목 앞에서 오래 머무른다. “선생님, 조금만 더 주세요(Please, sir, I want some more).” 세월이 흐르며 이 문장은 마치 어린 시절의 동화처럼 널리 회자되었으나, 1838년 런던의 신문과 잡지 속에서 이 말을 처음 읽은 독자들의 마음은 결코 가볍지 않았다. 그것은 한 아이의 투정이 아니라, 당대 영국의 법과 양심을 정면으로 묻는 가장 서늘한 고발이었기 때문이다.',
      '디킨스가 펜을 들기 불과 세 해 전인 1834년, 영국 의회는 「신구빈법」을 공포했다. 가난한 이들에게 푼돈을 나누어 주는 대신 구빈원의 높은 담장 안에 가두고, 그 안의 끼니와 잠자리를 바깥의 가장 고된 일꾼보다도 열악하게 낮추어 스스로 구빈원을 두려워하게 만들겠다는 계산이었다. 부부는 갈라졌고, 아이들에게는 하루 세 번 묽은 오트밀 죽 한 국자만이 허락되었다.',
      '그러므로 제비뽑기에 뽑혀 빈 그릇을 들고 일어선 아홉 살 소년의 걸음은 식탐이 아니라 생존의 마지막 호소였다. 배식대 앞에서 국자를 든 주방장이 창백하게 질리고, 이사회가 격노하여 “저 아이는 결국 교수대에 오를 것”이라 단언한 까닭도 거기에 있다. 그들에게 굶주린 아이의 정직한 요구는 곧 제도의 질서를 깨뜨리는 불온한 반란이었던 셈이다.',
      '〈빈 식탁과 의자〉 방에 서른여섯 개의 어두운 의자를 세우고 그 맞은편에 단 하나의 노란 의자를 놓은 뜻도 다르지 않다. 침묵하는 다수 앞에서 가장 작은 사람이 던진 질문 하나가 방의 공기를 어떻게 바꾸어 놓는지, 백팔십여 년이 지난 오늘에도 그 빈 그릇의 무게는 여전히 가볍지 않다.',
    ],
  },
  {
    id: 'essay-2',
    roomId: 'journal',
    category: '산문 II · 1,460자',
    title: '두 블록 사이의 런던',
    subtitle: '페이긴의 지하실과 브라운로의 서재 사이에서',
    charCount: 1460,
    source: '전시 도록 산문 · 제2편',
    paragraphs: [
      '1838년의 런던은 하나의 도시가 아니었다. 디킨스가 그려 낸 거리에는 서로 벽을 맞대고 있으면서도 끝내 섞이지 않는 두 개의 세계가 공존한다. 한쪽에는 펜턴빌과 처트시의 햇살 드는 서재가 있고, 다른 한쪽에는 새프런 힐과 제이콥스 아일랜드의 눅눅한 진창이 도사리고 있다.',
      '소설을 따라가다 보면 올리버가 이 두 세계 사이를 얼마나 아슬아슬하게 오가는지 새삼 놀라게 된다. 서점 앞에서 억울한 누명을 쓰고 쓰러진 소년은 브라운로의 서재에서 생애 처음으로 따뜻한 수프와 책, 그리고 의심 없는 눈빛을 얻는다. 그러나 책 꾸러미를 안고 심부름을 나간 단 한 번의 오후에, 그는 다시 낸시와 사익스의 손에 붙잡혀 페이긴의 지하실로 끌려 내려간다. 그 시절 런던에서 안식과 나락의 거리는 고작 골목 두 블록에 지나지 않았다.',
      '디킨스는 두 곳의 빛을 극명하게 갈라 적었다. 브라운로의 서재는 정갈한 책장과 오후의 온화한 햇빛, 또렷한 사물의 윤곽으로 채워져 있다. 반면 페이긴의 소굴과 사익스의 은신처에는 늘 비와 진흙, 짙은 석탄 연기, 흔들리는 촛불 그림자가 따라다닌다. 공간의 어둠이 곧 가난과 계급의 감옥이었던 것이다.',
      '전시장의 불을 끄고 손전등 하나에 의지해 복도를 걸어 보길 권한다. 방금 전까지 환하던 벽면과 출입구가 빛이 사라진 순간 얼마나 낯선 미로로 변하는지 몸으로 겪을 때, 밤의 런던을 걸으며 디킨스가 품었을 두려움과 연민이 비로소 가깝게 다가온다.',
    ],
  },
  {
    id: 'essay-3',
    roomId: 'journal',
    category: '산문 III · 1,540자',
    title: '백열한 번 불린 이름, 낸시',
    subtitle: '제46장 런던 브리지의 자정을 다시 읽으며',
    charCount: 1540,
    source: '전시 도록 산문 · 제3편',
    paragraphs: [
      '소설 전체에서 각 인물의 이름이 불린 횟수를 헤아려 보면, 낸시는 백열한 번에 그친다. 올리버나 사익스, 범블과 페이긴에 비하면 그리 많은 분량이 아니다. 그럼에도 마지막 책장을 덮고 난 뒤 오래도록 눈앞에 어른거리는 얼굴은 단연 낸시다. 선인과 악인의 경계가 비교적 뚜렷한 이 이야기 속에서, 낸시는 유일하게 회색 지대의 비애를 온몸으로 짊어진 사람이기 때문이다.',
      '어린 시절부터 페이긴의 소굴에서 자란 그녀는 스스로를 “이미 늦어 버린 사람”이라 부른다. 실제로 브라운로의 집에서 올리버를 다시 납치해 오는 일에 앞장서기도 했다. 그러나 몽크스와 페이긴이 그 아이의 삶 전체를 지워 버리려 한다는 비밀을 엿들은 밤, 그녀는 오래 묻어 두었던 제 안의 마지막 양심을 꺼내 든다.',
      '제46장, 일요일 밤 열두 시. 세인트 세이비어 교회의 종소리가 안개 낀 템스강 위로 번질 때, 낸시는 런던 브리지의 젖은 돌계단에서 브라운로와 로즈 메일리를 만난다. 그들이 안전한 피난처와 새 삶을 약속했으나, 그녀는 끝내 고개를 저었다. 사익스를 등질 수 없다는 처절한 연민, 그리고 자신이 속한 어둠을 부정하지 않으려는 마지막 자존심이 그녀의 발길을 다시 사지로 돌려세웠다.',
      '디킨스는 그녀를 성녀로 꾸미지도, 죄인으로 단죄하지도 않았다. 다만 가장 깊은 진창 속에서도 타인을 살리려는 선택이 가능하다는 사실을 담담히 남겼을 뿐이다. 동쪽 끝 〈템스강의 안개〉 방에서 검은 강물을 바라보다 보면, 백열한 번밖에 불리지 않은 그 이름이 어째서 이 긴 소설의 심장이 되었는지 조용히 고개를 끄덕이게 된다.',
    ],
  },
];

// 12 Characters
export const CHARACTERS = [
  {
    id: 'char-oliver',
    roomId: 'crowd',
    name: '올리버 트위스트',
    en: 'Oliver Twist',
    mentions: NOVEL_STATS.character_totals.Oliver || 879,
    role: '구빈원에서 태어난 고아 소년',
    art: './art/oliver.jpg',
    quote: '“Please, sir, I want some more.”',
    desc: '태어나던 밤 어머니를 잃고 교구 구빈원에서 자란 소년. 굶주림과 범죄의 소굴을 지나면서도 끝내 맑은 눈빛과 정직함을 잃지 않았다. 원문 전체에서 879번 불린다.',
    accent: '#eab308',
  },
  {
    id: 'char-fagin',
    roomId: 'crowd',
    name: '페이긴',
    en: 'Fagin',
    mentions: NOVEL_STATS.character_totals.Fagin || 303,
    role: '새프런 힐 소매치기단의 노인',
    art: './art/fagin.jpg',
    quote: '“Look here, my dear! What a fine game this is.”',
    desc: '거리의 고아들을 거두어 소매치기를 가르치던 음흉한 노인. 마루 밑 보석 상자를 움켜쥔 채 촛불 아래서 늘 의심과 계산 속에 밤을 지새웠다.',
    accent: '#c79300',
  },
  {
    id: 'char-dodger',
    roomId: 'crowd',
    name: '아트풀 도저',
    en: 'The Artful Dodger',
    mentions: NOVEL_STATS.character_totals.Dodger || 138,
    role: '런던 거리의 능청스러운 소매치기',
    art: './art/dodger.jpg',
    quote: '“Hullo, my covey! What’s the row?”',
    desc: '어른 코트를 질질 끌며 런던의 골목을 제집처럼 누비던 소년. 바넷에서 굶주린 올리버에게 처음 말을 걸어 페이긴의 지하실로 이끌었다.',
    accent: '#d4a100',
  },
  {
    id: 'char-nancy',
    roomId: 'crowd',
    name: '낸시',
    en: 'Nancy',
    mentions: NOVEL_STATS.character_totals.Nancy || 111,
    role: '런던 브리지의 자정을 지킨 여인',
    art: './art/nancy.jpg',
    quote: '“It is never too late to repent, they tell us—I hope it is not.”',
    desc: '페이긴의 소굴에서 자라 사익스와 함께 살았으나, 올리버를 지키기 위해 목숨을 걸고 런던 브리지의 돌계단으로 걸어 나왔다.',
    accent: '#eab308',
  },
  {
    id: 'char-sikes',
    roomId: 'crowd',
    name: '빌 사익스',
    en: 'Bill Sikes',
    mentions: NOVEL_STATS.character_totals.Sikes || 446,
    role: '런던의 거친 전문 강도',
    art: './art/sikes.jpg',
    quote: '“Wolves tear your throats!”',
    desc: '페이긴과 결탁해 강도질을 일삼던 거친 사내. 올리버를 처트시 저택의 작은 창문으로 밀어 넣으며 이야기의 어둠을 끝까지 밀어붙였다.',
    accent: '#3b3834',
  },
  {
    id: 'char-brownlow',
    roomId: 'crowd',
    name: '브라운로 씨',
    en: 'Mr. Brownlow',
    mentions: NOVEL_STATS.character_totals.Brownlow || 169,
    role: '펜턴빌 서재의 노신사',
    art: './art/brownlow.jpg',
    quote: '“There is something in that boy’s face that touches and interests me.”',
    desc: '서점 앞에서 누명을 쓰고 쓰러진 소년의 결백을 믿어 준 노신사. 끝까지 포기하지 않고 올리버의 출생과 어머니의 이름을 되찾아 주었다.',
    accent: '#eab308',
  },
  {
    id: 'char-bumble',
    roomId: 'crowd',
    name: '범블',
    en: 'Mr. Bumble',
    mentions: NOVEL_STATS.character_totals.Bumble || 393,
    role: '교구 구빈원 관리인',
    art: null,
    quote: '“If the law supposes that, the law is a ass—a idiot.”',
    desc: '약한 아이들 앞에서는 목에 힘을 주고 권력 앞에서는 허리를 굽히던 교구 관리인. 그 시대의 위선과 허세를 고스란히 품은 인물이다.',
    accent: '#6b6459',
  },
  {
    id: 'char-rose',
    roomId: 'crowd',
    name: '로즈 메일리',
    en: 'Rose Maylie',
    mentions: NOVEL_STATS.character_totals.Rose || 260,
    role: '처트시 저택의 다정한 아가씨',
    art: null,
    quote: '“He is a child, a mere child!”',
    desc: '총상을 입고 쓰러진 올리버를 경찰에 넘기는 대신 따뜻한 침대에 눕힌 인물. 낸시의 고백을 들으며 끝내 올리버의 곁을 지켰다.',
    accent: '#eab308',
  },
  {
    id: 'char-monks',
    roomId: 'crowd',
    name: '몽크스',
    en: 'Monks (Edward Leeford)',
    mentions: NOVEL_STATS.character_totals.Monks || 133,
    role: '그림자 속에 숨은 이복형',
    art: null,
    quote: '“I would rather have him dead, or worse than dead.”',
    desc: '아버지의 유산을 독차지하고자 올리버를 범죄의 구렁텅이로 밀어 넣으려 페이긴과 은밀히 거래했던 사내.',
    accent: '#2c2a30',
  },
  {
    id: 'char-charley',
    roomId: 'crowd',
    name: '찰리 베이츠',
    en: 'Charley Bates',
    mentions: NOVEL_STATS.character_totals.Charley || 178,
    role: '웃음이 많던 소매치기 소년',
    art: null,
    quote: '“What a lark! What a prime lark!”',
    desc: '도저의 곁에서 늘 웃음을 터뜨리던 소년이었으나, 사익스의 참혹한 범죄를 목격한 뒤 어두운 거리를 떠나 성실한 일꾼으로 새 삶을 열었다.',
    accent: '#8c8477',
  },
  {
    id: 'char-grimwig',
    roomId: 'crowd',
    name: '그림위그 씨',
    en: 'Mr. Grimwig',
    mentions: NOVEL_STATS.character_totals.Grimwig || 78,
    role: '브라운로의 괴짜 벗',
    art: null,
    quote: '“If he comes back, I’ll eat my head!”',
    desc: '입버릇처럼 “내 머리를 먹겠소”라며 심술궂은 내기를 걸었지만, 실은 누구보다 깊은 정을 숨기고 있던 노신사.',
    accent: '#7a7266',
  },
  {
    id: 'char-noah',
    roomId: 'crowd',
    name: '노아 클레이폴',
    en: 'Noah Claypole',
    mentions: NOVEL_STATS.character_totals.Noah || 183,
    role: '소워베리 장의사의 도제',
    art: null,
    quote: '“Work’us! How’s your mother?”',
    desc: '구빈원 출신인 올리버의 어머니를 모욕해 소년이 런던으로 떠나게 만든 비겁한 도제. 훗날 런던에서 페이긴의 밀정 노릇을 했다.',
    accent: '#4f4b44',
  },
];

// 12 Artifacts
export const ARTIFACTS = [
  { id: 'art-1', roomId: 'works', chapter: '제2장', name: '빈 죽그릇과 숟가락', desc: '“조금만 더 주세요”라는 외침이 비롯된 구빈원의 낡은 나무 그릇.' },
  { id: 'art-2', roomId: 'works', chapter: '제9장', name: '실크 손수건', desc: '페이긴의 지하실에서 아이들이 장난처럼 소매치기를 익히던 손수건.' },
  { id: 'art-3', roomId: 'works', chapter: '제14장', name: '5파운드 지폐와 책 꾸러미', desc: '브라운로가 올리버의 결백을 믿고 서점 심부름으로 맡겼던 신뢰의 증표.' },
  { id: 'art-4', roomId: 'works', chapter: '제38장', name: '어머니의 금 로켓과 반지', desc: '아그네스의 이름이 새겨진 유품. 몽크스가 폭풍우 치던 밤 강물에 던져 버렸다.' },
  { id: 'art-5', roomId: 'works', chapter: '제9장', name: '페이긴의 보석 상자', desc: '마루 널빤지 아래 숨겨 두고 촛불에 비추어 보던 작은 나무 상자.' },
  { id: 'art-6', roomId: 'works', chapter: '제12장', name: '펜턴빌 서재의 여인 초상', desc: '올리버와 놀랍도록 닮은 슬픈 눈매를 지닌 어머니 아그네스의 초상화.' },
  { id: 'art-7', roomId: 'works', chapter: '제22장', name: '처트시 저택의 작은 창문', desc: '비 내리는 새벽, 사익스가 소년을 밀어 넣었던 좁은 창틀.' },
  { id: 'art-8', roomId: 'works', chapter: '제46장', name: '런던 브리지의 돌계단', desc: '자정의 안개 아래 낸시가 진실을 건넸던 강가의 젖은 계단.' },
  { id: 'art-9', roomId: 'works', chapter: '제1장', name: '교구 명부와 알파벳 이름표', desc: '“S 다음은 T니까 트위스트.” 범블이 차례대로 지어 준 이름의 기록.' },
  { id: 'art-10', roomId: 'works', chapter: '제15장', name: '불스아이의 목줄', desc: '사익스의 그림자처럼 마지막 지붕 위까지 따라나섰던 흰 개의 흔적.' },
  { id: 'art-11', roomId: 'works', chapter: '제52장', name: '뉴게이트 감옥의 철문 열쇠', desc: '사형을 앞둔 마지막 밤, 페이긴이 갇혀 있던 차가운 독방의 열쇠.' },
  { id: 'art-12', roomId: 'works', chapter: '제53장', name: '아그네스의 흰 대리석 판', desc: '이름 하나만 고요히 새겨진 교회의 비석. 소설의 마지막 숨결이 머무는 곳.' },
];

// 4 Cinema Scenes
export const CINEMA_SCENES = [
  {
    id: 'vid-1',
    roomId: 'songs',
    title: 'I · 구빈원의 햇살',
    subtitle: '제2장 — 빈 그릇에 떨어진 한 줄기 빛',
    art: './art/scene_workhouse.jpg',
    color: '#eab308',
    quote: '“Please, sir, I want some more.”',
    desc: '긴 나무 식탁이 끝없이 늘어선 구빈원 식당. 창문 틈으로 쏟아진 한 줄기 호박빛 햇살이 빈 죽그릇 하나를 비춘다.',
  },
  {
    id: 'vid-2',
    roomId: 'songs',
    title: 'II · 런던의 안개 골목',
    subtitle: '제8장 — 가스등 아래 처음 밟은 도시',
    art: './art/scene_london_fog.jpg',
    color: '#d9822b',
    quote: '“A dirtier or more wretched place he had never seen.”',
    desc: '칠십 마일을 걸어 닿은 1838년 런던의 황혼. 젖은 돌바닥 위로 가스등 불빛이 은빛 안개를 가른다.',
  },
  {
    id: 'vid-3',
    roomId: 'songs',
    title: 'III · 자정의 템스강',
    subtitle: '제46장 — 런던 브리지 아래의 약속',
    art: './art/scene_thames_bridge.jpg',
    color: '#5a8fb8',
    quote: '“The tower of old Saint Saviour’s Church struck twelve.”',
    desc: '자정을 알리는 종소리와 함께 검은 템스강 수면 위로 가로등 불빛이 조용히 부서진다.',
  },
  {
    id: 'vid-4',
    roomId: 'songs',
    title: 'IV · 갈색 서재의 오후',
    subtitle: '제14장 — 책과 고요가 있는 첫 번째 집',
    art: './art/scene_study.jpg',
    color: '#e5b83b',
    quote: '“He was in a quiet, cheerful room, surrounded by books.”',
    desc: '세상의 소음이 잦아든 브라운로의 서재. 가죽 장정 책들과 오후의 따뜻한 빛이 소년을 감싼다.',
  },
];

// 6 Nocturnes
export const NOCTURNES = [
  {
    id: 'lamp-1',
    roomId: 'lamps',
    chapter: '제7장 · 새벽',
    title: '장의사의 문을 열던 새벽',
    question: '“아무도 없는 길 위에서 소년은 무엇을 믿고 런던을 향했는가.”',
    desc: '어머니를 모욕한 노아와 맞선 뒤 지하실에 갇힌 올리버는 날이 밝기 전 작은 보따리 하나를 들고 빗장을 열었다.',
  },
  {
    id: 'lamp-2',
    roomId: 'lamps',
    chapter: '제9장 · 자정',
    title: '페이긴의 촛불',
    question: '“어둠 속에서 노인이 꺼내 본 상자 안에는 무엇이 반짝였는가.”',
    desc: '잠든 척하던 올리버는 페이긴이 마루 밑에서 보석 상자를 꺼내 촛불에 비추어 보며 속삭이는 모습을 지켜보았다.',
  },
  {
    id: 'lamp-3',
    roomId: 'lamps',
    chapter: '제22장 · 새벽 2시',
    title: '처트시 저택의 총성',
    question: '“강도의 손에 붙잡힌 아이는 끝내 누구를 깨우려 했는가.”',
    desc: '비 내리는 밤, 작은 창문으로 밀려 들어간 소년은 집 사람들에게 경고를 외치려다 총탄에 스치고 말았다.',
  },
  {
    id: 'lamp-4',
    roomId: 'lamps',
    chapter: '제38장 · 폭풍우 밤',
    title: '강물에 가라앉은 금 로켓',
    question: '“강바닥에 던져 버린 비밀은 정말로 사라지는가.”',
    desc: '몽크스는 범블 부부에게서 사들인 올리버 어머니의 금 로켓과 반지를 폭풍우 치던 밤 물속으로 던져 넣었다.',
  },
  {
    id: 'lamp-5',
    roomId: 'lamps',
    chapter: '제46장 · 일요일 자정',
    title: '런던 브리지의 밀회',
    question: '“돌아갈 길이 없음을 알면서도 왜 그 계단으로 내려갔는가.”',
    desc: '낸시는 브라운로와 로즈를 만나 몽크스의 인상착의와 올리버의 비밀을 전하며 마지막 용기를 남겼다.',
  },
  {
    id: 'lamp-6',
    roomId: 'lamps',
    chapter: '제52장 · 사형 전날 밤',
    title: '뉴게이트 감옥의 마지막 등불',
    question: '“올리버는 왜 자신을 망치려 했던 노인의 감방을 찾았는가.”',
    desc: '모든 진실이 밝혀진 뒤, 소년은 사형을 앞둔 페이긴의 철문 앞에 서서 그를 위해 조용히 기도하고자 했다.',
  },
];

// 6 Workhouse Slips
export const WORKHOUSE_SLIPS = [
  {
    id: 'slip-1',
    roomId: 'chairs',
    chapter: '제1장',
    title: '탄생의 밤',
    desc: '이름도 알려지지 않은 젊은 여인이 구빈원 침대에서 올리버를 낳고, 아이의 이마에 차가운 입술을 맞춘 뒤 숨을 거두었다.',
    quote: '“She imprinted her cold white lips passionately on its forehead.”',
  },
  {
    id: 'slip-2',
    roomId: 'chairs',
    chapter: '제2장',
    title: '제비뽑기와 빈 그릇',
    desc: '굶주림에 지친 구빈원 아이들은 저녁 식사 뒤 한 명이 더 달라고 청하기로 제비를 뽑았고, 그 제비는 올리버에게 돌아갔다.',
    quote: '“Child as he was, he was desperate with hunger, and reckless with misery.”',
  },
  {
    id: 'slip-3',
    roomId: 'chairs',
    chapter: '제2장',
    title: '5파운드의 공고',
    desc: '“조금만 더 주세요”라 말한 죄로 소년은 독방에 갇혔고, 교구 문 앞에는 그를 데려가는 이에게 5파운드를 주겠다는 방이 붙었다.',
    quote: '“Five pounds and Oliver Twist were offered to any man or woman who wanted an apprentice.”',
  },
  {
    id: 'slip-4',
    roomId: 'chairs',
    chapter: '제3장',
    title: '굴뚝 청소부 갬필드',
    desc: '굴뚝 속으로 아이들을 밀어 넣던 갬필드에게 팔려 갈 뻔했으나, 치안판사가 소년의 겁에 질린 얼굴을 보고 서명을 거두었다.',
    quote: '“Take him back to the workhouse, and treat him kindly.”',
  },
  {
    id: 'slip-5',
    roomId: 'chairs',
    chapter: '제5장',
    title: '관 사이의 잠자리',
    desc: '장의사 소워베리의 가게 밑, 검은 천과 관 사이에서 잠들며 소년은 처음으로 죽음과 가난의 서늘한 냄새를 맡았다.',
    quote: '“He was alone in a strange place; and we all know how chilled and desolate the best of us will sometimes feel.”',
  },
  {
    id: 'slip-6',
    roomId: 'chairs',
    chapter: '제7장',
    title: '런던을 향한 첫걸음',
    desc: '어머니를 모욕한 노아에게 맞선 뒤, 올리버는 칠십 마일 너머 런던을 향해 새벽길을 떠났다.',
    quote: '“London!—that great large place!—nobody—not even Mr. Bumble—could ever find him there!”',
  },
];

export function getAllArchiveRecords() {
  const list = [];
  POEMS.forEach((p) => list.push({ ...p, type: 'poem', eyebrow: p.category }));
  ESSAYS.forEach((e) => list.push({ ...e, type: 'essay', eyebrow: e.category }));
  CHARACTERS.forEach((c) =>
    list.push({
      id: c.id,
      roomId: 'crowd',
      type: 'character',
      eyebrow: `인물 도감 · 원문 ${c.mentions}회 등장`,
      title: `${c.name} (${c.en})`,
      desc: c.desc,
      quote: c.quote,
      art: c.art,
      source: c.role,
    })
  );
  ARTIFACTS.forEach((a) =>
    list.push({
      id: a.id,
      roomId: 'works',
      type: 'artifact',
      eyebrow: `소장품 · ${a.chapter}`,
      title: a.name,
      desc: a.desc,
      source: `원작 ${a.chapter}`,
    })
  );
  CINEMA_SCENES.forEach((v) =>
    list.push({
      id: v.id,
      roomId: 'songs',
      type: 'cinema',
      eyebrow: '네 개의 풍경',
      title: v.title,
      desc: v.desc,
      quote: v.quote,
      art: v.art,
      source: v.subtitle,
    })
  );
  NOCTURNES.forEach((n) =>
    list.push({
      id: n.id,
      roomId: 'lamps',
      type: 'lamp',
      eyebrow: `켜 둔 밤 · ${n.chapter}`,
      title: n.title,
      desc: n.desc,
      quote: n.question,
      source: `원작 ${n.chapter}`,
    })
  );
  WORKHOUSE_SLIPS.forEach((s) =>
    list.push({
      id: s.id,
      roomId: 'chairs',
      type: 'slip',
      eyebrow: `구빈원 기록 · ${s.chapter}`,
      title: s.title,
      desc: s.desc,
      quote: s.quote,
      source: `원작 ${s.chapter}`,
    })
  );
  return list;
}

export { NOVEL_STATS };
