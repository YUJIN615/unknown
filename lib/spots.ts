import type { Spot } from "./types";
import generatedRaw from "./spots.generated.json";

/**
 * 추천 장소 데이터.
 * - `npm run fetch:spots` 로 TourAPI에서 수집한 spots.generated.json이 충분히 차 있으면 그걸 사용
 * - 없거나 너무 적으면 아래 큐레이션 샘플(SAMPLE_SPOTS)로 폴백
 */
const generated = (generatedRaw as { spots?: unknown[] }).spots ?? [];

export const SAMPLE_SPOTS: Spot[] = [
  // ── 서울 · 종로·북촌 ──
  { name: "북악산 한양도성길", region: "서울", area: "종로·북촌", cat: "nature", tags: ["heal", "photo"], energy: 3, indoor: 0, cost: 1, desc: "성곽 따라 걷다 보면 서울 전경이 한눈에. 오전 공기가 제일 좋다." },
  { name: "국립현대미술관 서울관", region: "서울", area: "종로·북촌", cat: "culture", tags: ["art"], energy: 1, indoor: 1, cost: 1, desc: "전시 하나만 느긋하게. 비 오는 날 플랜으로도 완벽." },
  { name: "광장시장 먹자골목", region: "서울", area: "종로·북촌", cat: "food", tags: ["food"], energy: 2, indoor: 1, cost: 1, desc: "빈대떡·마약김밥·육회. 서서 먹는 맛이 진짜다." },
  { name: "익선동 한옥 카페", region: "서울", area: "종로·북촌", cat: "cafe", tags: ["photo", "heal"], energy: 1, indoor: 1, cost: 2, desc: "좁은 골목 안 한옥 카페. 평일 낮이 한산해서 좋다." },
  { name: "경복궁·서촌 산책", region: "서울", area: "종로·북촌", cat: "culture", tags: ["art", "photo"], energy: 2, indoor: 0, cost: 1, desc: "고궁 한 바퀴 돌고 서촌 골목으로. 한복 대여하면 입장 무료." },
  { name: "북촌 골목 필름 산책", region: "서울", area: "종로·북촌", cat: "nature", tags: ["photo"], energy: 2, indoor: 0, cost: 1, desc: "필름카메라 한 대 들고 골목 사냥. 이른 아침이 포인트." },
  // ── 서울 · 마포·연남 ──
  { name: "망원시장 간식 털기", region: "서울", area: "마포·망원", cat: "food", tags: ["food"], energy: 2, indoor: 1, cost: 1, desc: "고로케, 닭강정, 칼국수. 포장해서 망원한강공원으로." },
  { name: "망원한강 따릉이 라이딩", region: "서울", area: "마포·망원", cat: "activity", tags: ["act", "heal"], energy: 3, indoor: 0, cost: 1, desc: "망원에서 여의도까지. 해질 무렵 출발이 국룰." },
  { name: "경의선숲길 산책", region: "서울", area: "홍대·연남", cat: "nature", tags: ["heal", "photo"], energy: 1, indoor: 0, cost: 1, desc: "연트럴파크 끝에서 끝까지. 옆길 소품숍 구경은 덤." },
  { name: "연남동 카페골목", region: "서울", area: "홍대·연남", cat: "cafe", tags: ["photo"], energy: 1, indoor: 1, cost: 2, desc: "골목마다 다른 컨셉. 두 집 돌면 반나절이 간다." },
  { name: "홍대 소극장 공연", region: "서울", area: "홍대·연남", cat: "culture", tags: ["art"], energy: 1, indoor: 1, cost: 2, desc: "연극이든 밴드 공연이든 하나. 당일 티켓도 종종 있다." },
  { name: "홍대 라이브클럽 밤", region: "서울", area: "홍대·연남", cat: "night", tags: ["art", "act"], energy: 2, indoor: 1, cost: 2, desc: "모르는 밴드의 공연이 오히려 좋다. 금요일 밤 추천." },
  // ── 서울 · 성수·서울숲 ──
  { name: "서울숲 산책", region: "서울", area: "성수·서울숲", cat: "nature", tags: ["heal", "photo"], energy: 1, indoor: 0, cost: 1, desc: "사슴 보고 은행나무길 걷고. 가을이 절정." },
  { name: "성수동 편집숍 투어", region: "서울", area: "성수·서울숲", cat: "activity", tags: ["photo", "art"], energy: 2, indoor: 1, cost: 2, desc: "공장 개조 공간들 구경만 해도 반나절." },
  { name: "대림창고 카페", region: "서울", area: "성수·서울숲", cat: "cafe", tags: ["photo", "art"], energy: 1, indoor: 1, cost: 2, desc: "창고 개조 카페의 원조. 공간이 메뉴의 절반." },
  { name: "뚝도시장 먹거리", region: "서울", area: "성수·서울숲", cat: "food", tags: ["food"], energy: 2, indoor: 1, cost: 1, desc: "로컬 분위기 그대로. 청년 상인 가게들이 알짜." },
  { name: "응봉산 야경", region: "서울", area: "성수·서울숲", cat: "night", tags: ["photo", "heal"], energy: 2, indoor: 0, cost: 1, desc: "20분 오르면 한강·성수대교 야경이 펼쳐진다." },
  // ── 서울 · 남산·시청 ──
  { name: "남산 야경 산책", region: "서울", area: "명동·남산", cat: "night", tags: ["photo", "heal"], energy: 2, indoor: 0, cost: 1, desc: "케이블카 대신 걸어 올라가면 야경이 두 배로 보람차다." },
  { name: "남산 둘레길", region: "서울", area: "명동·남산", cat: "nature", tags: ["heal"], energy: 2, indoor: 0, cost: 1, desc: "소나무길 따라 한 바퀴. 도심이라는 게 안 믿긴다." },
  { name: "명동 칼국수 골목", region: "서울", area: "명동·남산", cat: "food", tags: ["food"], energy: 1, indoor: 1, cost: 1, desc: "마늘 듬뿍 칼국수와 왕만두. 줄은 금방 빠진다." },
  { name: "덕수궁 돌담길·미술관", region: "서울", area: "명동·남산", cat: "culture", tags: ["art", "photo"], energy: 1, indoor: 1, cost: 1, desc: "돌담길 걷고 국립현대미술관 덕수궁관까지. 고궁의 밤도 운치." },
  { name: "남대문시장 갈치조림 골목", region: "서울", area: "명동·남산", cat: "food", tags: ["food"], energy: 2, indoor: 1, cost: 1, desc: "좁은 골목에 다닥다닥. 매콤한 갈치조림에 밥 두 공기." },
  { name: "서울로7017 노을", region: "서울", area: "명동·남산", cat: "nature", tags: ["photo"], energy: 1, indoor: 0, cost: 1, desc: "옛 고가 위 공중정원. 노을 시간대 기차역 뷰가 좋다." },
  // ── 경기·인천 · 가평·양평 ──
  { name: "양평 두물머리", region: "경기·인천", area: "양평", cat: "nature", tags: ["heal", "photo"], energy: 1, indoor: 0, cost: 1, desc: "물안개 낀 아침 풍경이 유명. 연잎핫도그는 거들 뿐." },
  { name: "가평 수상레저", region: "경기·인천", area: "가평", cat: "activity", tags: ["act"], energy: 3, indoor: 0, cost: 3, desc: "바나나보트부터 수상스키까지. 여름 한정 체력 전소 코스." },
  { name: "아침고요수목원", region: "경기·인천", area: "가평", cat: "nature", tags: ["heal", "photo"], energy: 2, indoor: 0, cost: 2, desc: "겨울 오색별빛축제, 봄 야생화. 사계절 다 다른 정원." },
  { name: "옥천냉면 거리", region: "경기·인천", area: "양평", cat: "food", tags: ["food"], energy: 1, indoor: 1, cost: 1, desc: "해장국집과 냉면집이 나란히. 완자 추가는 필수." },
  { name: "북한강변 베이커리 카페", region: "경기·인천", area: "가평", cat: "cafe", tags: ["photo", "heal"], energy: 1, indoor: 1, cost: 2, desc: "강 보이는 통창 자리 사수. 주말 오전이 그나마 한산." },
  { name: "쁘띠프랑스", region: "경기·인천", area: "가평", cat: "culture", tags: ["art", "photo"], energy: 2, indoor: 0, cost: 2, desc: "어린왕자 테마 마을. 인형극 시간 맞춰 가면 알차다." },
  // ── 경기·인천 · 파주·강화 ──
  { name: "헤이리 예술마을", region: "경기·인천", area: "파주", cat: "culture", tags: ["art", "photo"], energy: 2, indoor: 1, cost: 2, desc: "갤러리·책방·소품숍이 마을 하나에. 반나절 순삭." },
  { name: "임진각 평화누리공원", region: "경기·인천", area: "파주", cat: "nature", tags: ["heal", "photo"], energy: 1, indoor: 0, cost: 1, desc: "바람개비 언덕과 넓은 잔디밭. 연 날리는 사람들 구경." },
  { name: "장단콩 두부마을", region: "경기·인천", area: "파주", cat: "food", tags: ["food"], energy: 1, indoor: 1, cost: 2, desc: "갓 만든 손두부 정식. 콩비지는 포장해 가기." },
  { name: "강화 루지", region: "경기·인천", area: "강화", cat: "activity", tags: ["act"], energy: 3, indoor: 0, cost: 2, desc: "1.8km 트랙을 내리 달린다. 두 번은 타야 제맛." },
  { name: "조양방직 카페", region: "경기·인천", area: "강화", cat: "cafe", tags: ["photo", "art"], energy: 1, indoor: 1, cost: 2, desc: "폐방직공장 그대로 카페로. 공간 스케일에 압도된다." },
  { name: "프로방스 마을 빛축제", region: "경기·인천", area: "파주", cat: "night", tags: ["photo"], energy: 2, indoor: 0, cost: 2, desc: "알록달록 유럽풍 마을이 밤엔 전구로 뒤덮인다." },
  // ── 경기·인천 · 수원·인천 ──
  { name: "수원 통닭거리", region: "경기·인천", area: "수원", cat: "food", tags: ["food"], energy: 2, indoor: 1, cost: 2, desc: "왕갈비통닭의 성지. 화성 산책 후 치킨이 코스." },
  { name: "수원화성 성곽길", region: "경기·인천", area: "수원", cat: "culture", tags: ["art", "heal"], energy: 3, indoor: 0, cost: 1, desc: "성곽 한 바퀴 5.7km. 화홍문 야경 구간이 백미." },
  { name: "행궁동 벽화마을 카페", region: "경기·인천", area: "수원", cat: "cafe", tags: ["photo"], energy: 1, indoor: 1, cost: 2, desc: "골목 벽화 구경하다 카페 투어로. 로컬 감성 가득." },
  { name: "월미도 야경·바이킹", region: "경기·인천", area: "인천", cat: "night", tags: ["act", "photo"], energy: 2, indoor: 0, cost: 2, desc: "바닷바람 맞으며 디스코팡팡. 레트로 감성 그 자체." },
  { name: "송도 센트럴파크", region: "경기·인천", area: "인천", cat: "nature", tags: ["heal", "photo"], energy: 1, indoor: 0, cost: 1, desc: "수로 따라 수상택시. 저녁엔 빌딩 야경이 배경." },
  { name: "차이나타운 짜장면 거리", region: "경기·인천", area: "인천", cat: "food", tags: ["food"], energy: 2, indoor: 1, cost: 1, desc: "원조 짜장면의 고향. 공갈빵과 월병 디저트까지." },
  { name: "개항장 근대건축 산책", region: "경기·인천", area: "인천", cat: "culture", tags: ["art", "photo"], energy: 2, indoor: 0, cost: 1, desc: "100년 전 은행·창고 건물 사이 골목. 카페거리와 이어진다." },
  // ── 강원 · 강릉·평창 ──
  { name: "안목해변 커피거리", region: "강원", area: "강릉", cat: "cafe", tags: ["photo", "heal"], energy: 1, indoor: 1, cost: 2, desc: "바다 보며 커피 한 잔. 강릉 여행의 공식 마무리." },
  { name: "주문진 방파제 (도깨비 촬영지)", region: "강원", area: "강릉", cat: "nature", tags: ["photo"], energy: 1, indoor: 0, cost: 1, desc: "그 장면 그대로. 꽃다발 들고 인생샷 찍는 곳." },
  { name: "대관령 양떼목장", region: "강원", area: "평창", cat: "nature", tags: ["heal", "photo"], energy: 2, indoor: 0, cost: 2, desc: "초원과 양떼. 건초 주기 체험은 꼭 하기." },
  { name: "초당 순두부마을", region: "강원", area: "강릉", cat: "food", tags: ["food"], energy: 1, indoor: 1, cost: 2, desc: "짬뽕순두부가 원조를 이겼다는 평도. 아침 식사로 최고." },
  { name: "경포호 자전거 한 바퀴", region: "강원", area: "강릉", cat: "activity", tags: ["act", "heal"], energy: 2, indoor: 0, cost: 1, desc: "호수 둘레 4.3km. 벚꽃 시즌엔 천천히 갈 수밖에 없다." },
  { name: "오죽헌", region: "강원", area: "강릉", cat: "culture", tags: ["art"], energy: 1, indoor: 0, cost: 1, desc: "신사임당과 율곡의 집. 검은 대나무숲이 의외의 포토존." },
  // ── 강원 · 속초·양양 ──
  { name: "영금정 해돋이", region: "강원", area: "속초", cat: "nature", tags: ["heal", "photo"], energy: 2, indoor: 0, cost: 1, desc: "정자에서 보는 일출. 새벽 기상 난이도는 있지만 후회 없음." },
  { name: "속초 중앙시장 닭강정", region: "강원", area: "속초", cat: "food", tags: ["food"], energy: 2, indoor: 1, cost: 1, desc: "줄 서는 닭강정과 씨앗호떡. 포장해서 해변으로." },
  { name: "양양 서핑 입문", region: "강원", area: "양양", cat: "activity", tags: ["act"], energy: 3, indoor: 0, cost: 3, desc: "강습 2시간이면 보드 위에 선다. 실패해도 그게 추억." },
  { name: "설악산 케이블카·권금성", region: "강원", area: "속초", cat: "nature", tags: ["heal", "photo"], energy: 2, indoor: 0, cost: 2, desc: "등산 없이 설악 절경을 담는 치트키." },
  { name: "낙산사", region: "강원", area: "양양", cat: "culture", tags: ["art", "heal"], energy: 2, indoor: 0, cost: 1, desc: "바다 절벽 위 사찰. 홍련암에서 보는 동해가 압권." },
  { name: "서피비치 선셋 라운지", region: "강원", area: "양양", cat: "night", tags: ["photo", "act"], energy: 2, indoor: 0, cost: 2, desc: "해변 빈백에 누워 노을. 여름밤엔 DJ 파티도 열린다." },
  // ── 강원 · 춘천·정선 ──
  { name: "춘천 닭갈비 골목", region: "강원", area: "춘천", cat: "food", tags: ["food"], energy: 2, indoor: 1, cost: 2, desc: "철판 닭갈비에 볶음밥 마무리는 선택이 아니라 필수." },
  { name: "남이섬", region: "강원", area: "춘천", cat: "nature", tags: ["heal", "photo"], energy: 2, indoor: 0, cost: 2, desc: "메타세쿼이아길과 자전거. 배 타고 들어가는 맛이 있다." },
  { name: "소양강 스카이워크", region: "강원", area: "춘천", cat: "activity", tags: ["act", "photo"], energy: 1, indoor: 0, cost: 1, desc: "유리 바닥 위를 걷는 스릴. 소양강 처녀상과 세트." },
  { name: "정선 레일바이크", region: "강원", area: "정선", cat: "activity", tags: ["act", "heal"], energy: 2, indoor: 0, cost: 2, desc: "폐철길 따라 계곡 사이를 달린다. 가을이 절정." },
  { name: "김유정역·실레 이야기길", region: "강원", area: "춘천", cat: "culture", tags: ["art"], energy: 2, indoor: 0, cost: 1, desc: "소설 속 마을을 걷는 문학 산책로. 레트로 기차역 포토존." },
  { name: "감자밭 카페", region: "강원", area: "춘천", cat: "cafe", tags: ["food", "photo"], energy: 1, indoor: 1, cost: 2, desc: "춘천 감자빵의 본점. 밭 뷰 보면서 갓 나온 빵." },
  // ── 부산·경남 · 해운대·송정 ──
  { name: "해운대 블루라인파크", region: "부산·경남", area: "해운대", cat: "activity", tags: ["act", "photo"], energy: 2, indoor: 0, cost: 3, desc: "해안선 따라 달리는 스카이캡슐. 미포→청사포 방향 추천." },
  { name: "송정 서핑", region: "부산·경남", area: "송정", cat: "activity", tags: ["act"], energy: 3, indoor: 0, cost: 3, desc: "도심에서 가장 가까운 서핑 해변. 초보 강습 많다." },
  { name: "동백섬 산책로", region: "부산·경남", area: "해운대", cat: "nature", tags: ["heal", "photo"], energy: 2, indoor: 0, cost: 1, desc: "해운대 끝 숲길. 누리마루와 등대 쪽 바다 뷰." },
  { name: "해운대 전통시장", region: "부산·경남", area: "해운대", cat: "food", tags: ["food"], energy: 2, indoor: 1, cost: 1, desc: "씨앗호떡과 어묵 골목. 해변 바로 뒤라 동선 완벽." },
  { name: "해리단길 카페", region: "부산·경남", area: "해운대", cat: "cafe", tags: ["photo"], energy: 1, indoor: 1, cost: 2, desc: "옛 철길 뒷골목이 카페 거리로. 아기자기한 가게들." },
  { name: "더베이101 야경", region: "부산·경남", area: "해운대", cat: "night", tags: ["photo"], energy: 1, indoor: 0, cost: 2, desc: "마린시티 불빛이 바다에 반사되는 그 사진 명소." },
  // ── 부산·경남 · 광안리·서면 ──
  { name: "광안리 밤바다", region: "부산·경남", area: "광안리", cat: "night", tags: ["photo", "heal"], energy: 1, indoor: 0, cost: 1, desc: "광안대교 불빛 보며 맥주 한 캔. 드론쇼 하는 날이면 대박." },
  { name: "전포 카페거리", region: "부산·경남", area: "서면", cat: "cafe", tags: ["photo"], energy: 1, indoor: 1, cost: 2, desc: "공구상가 골목이 카페 성지로. 디저트 맛집 밀집 구역." },
  { name: "서면 돼지국밥 골목", region: "부산·경남", area: "서면", cat: "food", tags: ["food"], energy: 1, indoor: 1, cost: 1, desc: "부산 왔으면 국밥. 수육백반으로 업그레이드 가능." },
  { name: "광안리 패들보드", region: "부산·경남", area: "광안리", cat: "activity", tags: ["act"], energy: 3, indoor: 0, cost: 2, desc: "광안대교 보며 SUP. 아침 바다가 잔잔해서 입문에 좋다." },
  { name: "부산시민공원", region: "부산·경남", area: "서면", cat: "nature", tags: ["heal"], energy: 1, indoor: 0, cost: 1, desc: "미군기지가 도심 공원으로. 잔디밭 피크닉 명당." },
  { name: "F1963 복합문화공간", region: "부산·경남", area: "광안리", cat: "culture", tags: ["art"], energy: 1, indoor: 1, cost: 1, desc: "와이어 공장이 전시장·서점·카페로. 반나절 코스." },
  // ── 부산·경남 · 원도심·영도 ──
  { name: "감천문화마을", region: "부산·경남", area: "원도심", cat: "culture", tags: ["art", "photo"], energy: 2, indoor: 0, cost: 1, desc: "계단 많음 주의. 어린왕자 포토존은 줄 서야 한다." },
  { name: "자갈치시장 회센터", region: "부산·경남", area: "원도심", cat: "food", tags: ["food"], energy: 2, indoor: 1, cost: 3, desc: "직접 골라 바로 썰어주는 회. 2층에서 바다 보며 먹는다." },
  { name: "영도 흰여울문화마을", region: "부산·경남", area: "영도", cat: "nature", tags: ["photo", "heal"], energy: 2, indoor: 0, cost: 1, desc: "절벽 위 골목마을. 바다 끼고 걷는 산책로가 백미." },
  { name: "보수동 책방골목", region: "부산·경남", area: "원도심", cat: "culture", tags: ["art"], energy: 1, indoor: 1, cost: 1, desc: "헌책 냄새 가득한 골목. 절판된 책 보물찾기." },
  { name: "영도 창고형 카페", region: "부산·경남", area: "영도", cat: "cafe", tags: ["photo"], energy: 1, indoor: 1, cost: 2, desc: "조선소 뷰 통창 카페들. 배 지나가는 걸 멍하니 본다." },
  { name: "용두산공원 야경", region: "부산·경남", area: "원도심", cat: "night", tags: ["photo"], energy: 1, indoor: 0, cost: 1, desc: "부산타워에서 내려다보는 원도심과 항구의 밤." },
  // ── 부산·경남 · 통영·거제 ──
  { name: "통영 케이블카·루지", region: "부산·경남", area: "통영", cat: "activity", tags: ["act", "heal"], energy: 2, indoor: 0, cost: 2, desc: "한려수도 내려다보고, 내려와서 루지 질주." },
  { name: "거제 바람의 언덕", region: "부산·경남", area: "거제", cat: "nature", tags: ["heal", "photo"], energy: 1, indoor: 0, cost: 1, desc: "풍차와 바다. 이름 그대로 바람이 세니 겉옷 챙기기." },
  { name: "통영 중앙시장 회·꿀빵", region: "부산·경남", area: "통영", cat: "food", tags: ["food"], energy: 2, indoor: 1, cost: 2, desc: "활어회 포장해서 바로 앞 바다 보며. 후식은 꿀빵." },
  { name: "거제 매미성", region: "부산·경남", area: "거제", cat: "nature", tags: ["photo"], energy: 1, indoor: 0, cost: 1, desc: "한 사람이 쌓아 올린 성. 바다 배경 돌성이 이국적." },
  { name: "동피랑 벽화마을", region: "부산·경남", area: "통영", cat: "culture", tags: ["art", "photo"], energy: 2, indoor: 0, cost: 1, desc: "언덕 골목 전체가 갤러리. 꼭대기에서 강구안 뷰." },
  { name: "거제 몽돌해변 카페", region: "부산·경남", area: "거제", cat: "cafe", tags: ["heal", "photo"], energy: 1, indoor: 1, cost: 2, desc: "파도에 몽돌 구르는 소리가 BGM. 자갈 소리 ASMR 실화." },
  // ── 전라 · 전주 ──
  { name: "전주 한옥마을", region: "전라", area: "전주", cat: "culture", tags: ["art", "photo"], energy: 2, indoor: 0, cost: 1, desc: "한복 입고 골목 누비기. 경기전·전동성당까지 세트." },
  { name: "남부시장 야시장", region: "전라", area: "전주", cat: "night", tags: ["food"], energy: 2, indoor: 1, cost: 1, desc: "금·토 밤에만 열리는 야시장. 문어꼬치는 필수." },
  { name: "객리단길 카페", region: "전라", area: "전주", cat: "cafe", tags: ["photo"], energy: 1, indoor: 1, cost: 2, desc: "한옥마을 옆 로컬 카페 골목. 웨이팅 적고 분위기 좋다." },
  { name: "전주 콩나물국밥 골목", region: "전라", area: "전주", cat: "food", tags: ["food"], energy: 1, indoor: 1, cost: 1, desc: "해장의 성지. 모주 한 잔 곁들이면 완성." },
  { name: "자만벽화마을", region: "전라", area: "전주", cat: "nature", tags: ["photo"], energy: 2, indoor: 0, cost: 1, desc: "언덕 골목 벽화 산책. 한옥마을 전망 포인트가 숨어 있다." },
  { name: "덕진공원 연화교", region: "전라", area: "전주", cat: "nature", tags: ["heal", "photo"], energy: 1, indoor: 0, cost: 1, desc: "여름엔 연꽃이 호수를 덮는다. 아침 산책 명소." },
  // ── 전라 · 여수·순천 ──
  { name: "여수 낭만포차", region: "전라", area: "여수", cat: "night", tags: ["food", "photo"], energy: 2, indoor: 0, cost: 2, desc: "밤바다 보며 해물삼합에 소주 한 잔. 그 노래가 절로 나온다." },
  { name: "여수 해상케이블카", region: "전라", area: "여수", cat: "activity", tags: ["act", "photo"], energy: 2, indoor: 0, cost: 2, desc: "바다 위를 건너는 케이블카. 크리스탈 캐빈 도전?" },
  { name: "순천만 습지", region: "전라", area: "순천", cat: "nature", tags: ["heal", "photo"], energy: 2, indoor: 0, cost: 1, desc: "갈대밭 사이 데크길. 용산전망대 일몰이 하이라이트." },
  { name: "여수 게장백반 골목", region: "전라", area: "여수", cat: "food", tags: ["food"], energy: 1, indoor: 1, cost: 2, desc: "간장게장 무한리필 백반. 밥도둑 검거 현장." },
  { name: "오동도 동백 산책", region: "전라", area: "여수", cat: "nature", tags: ["heal"], energy: 2, indoor: 0, cost: 1, desc: "방파제 걸어 들어가는 섬. 겨울~봄 동백이 절정." },
  { name: "순천 드라마촬영장", region: "전라", area: "순천", cat: "culture", tags: ["art", "photo"], energy: 2, indoor: 0, cost: 1, desc: "7080 거리 세트장. 교복 빌려 입고 레트로 화보 찍기." },
  { name: "돌산 바다뷰 카페", region: "전라", area: "여수", cat: "cafe", tags: ["photo", "heal"], energy: 1, indoor: 1, cost: 2, desc: "돌산대교와 바다가 통창에. 노을 시간이 피크." },
  // ── 전라 · 담양·목포 ──
  { name: "담양 죽녹원", region: "전라", area: "담양", cat: "nature", tags: ["heal"], energy: 1, indoor: 0, cost: 1, desc: "대나무숲 공기 샤워. 나오는 길에 떡갈비 거리." },
  { name: "메타세쿼이아 가로수길", region: "전라", area: "담양", cat: "nature", tags: ["photo", "heal"], energy: 1, indoor: 0, cost: 1, desc: "끝이 안 보이는 초록 터널. 자전거 대여도 된다." },
  { name: "담양 떡갈비 골목", region: "전라", area: "담양", cat: "food", tags: ["food"], energy: 1, indoor: 1, cost: 3, desc: "숯불 떡갈비에 대통밥. 든든하게 먹고 죽녹원 산책." },
  { name: "목포 근대역사거리", region: "전라", area: "목포", cat: "culture", tags: ["art", "photo"], energy: 2, indoor: 0, cost: 1, desc: "시간이 멈춘 거리. 근대건축 사이로 느린 산책." },
  { name: "목포 해상케이블카", region: "전라", area: "목포", cat: "activity", tags: ["act", "photo"], energy: 2, indoor: 0, cost: 3, desc: "유달산 넘어 바다 건너 고하도까지. 국내 최장 코스." },
  { name: "목포 원도심 다방 카페", region: "전라", area: "목포", cat: "cafe", tags: ["photo"], energy: 1, indoor: 1, cost: 1, desc: "옛 다방 감성 그대로. 쌍화차와 계란 동동." },
  // ── 제주 · 동부 ──
  { name: "성산일출봉", region: "제주", area: "제주 동부", cat: "nature", tags: ["heal", "photo"], energy: 3, indoor: 0, cost: 1, desc: "20분 등반에 뷰는 평생급. 아침 일찍이 한산하다." },
  { name: "우도 자전거 일주", region: "제주", area: "제주 동부", cat: "activity", tags: ["act", "photo"], energy: 3, indoor: 0, cost: 2, desc: "배 타고 들어가 전기자전거로 한 바퀴. 땅콩아이스크림 필수." },
  { name: "비자림 숲길", region: "제주", area: "제주 동부", cat: "nature", tags: ["heal"], energy: 1, indoor: 0, cost: 1, desc: "천년 숲의 피톤치드. 비 온 다음 날이 가장 좋다." },
  { name: "함덕 해수욕장", region: "제주", area: "제주 동부", cat: "nature", tags: ["heal", "photo"], energy: 1, indoor: 0, cost: 1, desc: "에메랄드빛 얕은 바다. 서우봉 둘레길까지 이어 걷기." },
  { name: "해녀의 부엌 공연", region: "제주", area: "제주 동부", cat: "culture", tags: ["art", "food"], energy: 1, indoor: 1, cost: 3, desc: "해녀 이야기 연극 보고 해산물 한 상. 예약 필수." },
  { name: "세화 바다뷰 카페", region: "제주", area: "제주 동부", cat: "cafe", tags: ["photo", "heal"], energy: 1, indoor: 1, cost: 2, desc: "민트색 바다가 창밖에. 세화 오일장 날짜 맞으면 더 좋다." },
  { name: "성산 해물뚝배기", region: "제주", area: "제주 동부", cat: "food", tags: ["food"], energy: 1, indoor: 1, cost: 2, desc: "전복·딱새우 가득. 일출봉 오르고 먹는 아침이 꿀맛." },
  // ── 제주 · 서부 ──
  { name: "애월 해안도로 카페", region: "제주", area: "제주 서부", cat: "cafe", tags: ["photo", "heal"], energy: 1, indoor: 1, cost: 2, desc: "창밖이 전부 바다. 노을 시간대 자리 경쟁 치열." },
  { name: "오설록 티뮤지엄", region: "제주", area: "제주 서부", cat: "culture", tags: ["art", "heal"], energy: 1, indoor: 1, cost: 2, desc: "녹차밭 옆 티 뮤지엄. 말차 소프트콘 들고 밭 산책." },
  { name: "한라산 영실코스", region: "제주", area: "제주 서부", cat: "activity", tags: ["act", "heal"], energy: 3, indoor: 0, cost: 1, desc: "왕복 3~4시간, 한라산 입문 코스. 윗세오름 컵라면이 보상." },
  { name: "협재 해수욕장", region: "제주", area: "제주 서부", cat: "nature", tags: ["heal", "photo"], energy: 1, indoor: 0, cost: 1, desc: "비양도 보이는 투명 바다. 일몰까지 보고 가는 게 정석." },
  { name: "애월 고기국수", region: "제주", area: "제주 서부", cat: "food", tags: ["food"], energy: 1, indoor: 1, cost: 1, desc: "진한 사골 국물에 돔베고기 추가. 아침부터 줄 선다." },
  { name: "수월봉 노을", region: "제주", area: "제주 서부", cat: "night", tags: ["photo", "heal"], energy: 1, indoor: 0, cost: 1, desc: "제주 서쪽 끝 절벽 위 일몰. 차귀도 실루엣이 그림." },
  // ── 제주 · 시내 ──
  { name: "제주 흑돼지 거리", region: "제주", area: "제주 시내", cat: "food", tags: ["food"], energy: 2, indoor: 1, cost: 3, desc: "근고기로 두툼하게. 멜젓에 찍어야 제주식." },
  { name: "동문시장 야시장", region: "제주", area: "제주 시내", cat: "night", tags: ["food"], energy: 2, indoor: 1, cost: 1, desc: "흑돼지꼬치·전복김밥·딱새우회. 저녁 먹방 코스." },
  { name: "이호테우 목마등대", region: "제주", area: "제주 시내", cat: "nature", tags: ["photo"], energy: 1, indoor: 0, cost: 1, desc: "빨강·하양 목마 등대와 노을. 공항 가기 전 마지막 코스." },
  { name: "아라리오뮤지엄", region: "제주", area: "제주 시내", cat: "culture", tags: ["art"], energy: 1, indoor: 1, cost: 2, desc: "옛 극장·모텔 건물의 현대미술관. 탑동 산책과 세트." },
  { name: "사라봉 일몰", region: "제주", area: "제주 시내", cat: "nature", tags: ["heal", "photo"], energy: 2, indoor: 0, cost: 1, desc: "제주항 내려다보며 지는 해. 시내에서 10분 거리." },
  { name: "원도심 책방 카페", region: "제주", area: "제주 시내", cat: "cafe", tags: ["heal", "art"], energy: 1, indoor: 1, cost: 1, desc: "독립서점 겸 카페. 제주 작가들 책 구경하다 반나절." },
];

/** 수집 데이터가 30곳 이상이면 실데이터, 아니면 샘플 사용 */
export const SPOTS: Spot[] = generated.length >= 30 ? (generated as Spot[]) : SAMPLE_SPOTS;

export const USING_GENERATED = generated.length >= 30;
