import type { Activity } from "./types";

/** 랜덤 룰렛용 활동 (지역 무관) */
export const ACTIVITIES: Activity[] = [
  { name: "도자기 원데이 클래스", emo: "🏺", tags: ["art"], energy: 1, indoor: 1, social: 1, cost: 2, desc: "내 손으로 빚은 컵, 2주 뒤 택배로 온다. 기다림도 재미." },
  { name: "보드게임 카페 정복", emo: "🎲", tags: ["act"], energy: 2, indoor: 1, social: 2, cost: 1, desc: "안 해본 게임 3개 도전. 직원 추천 받으면 실패 없다." },
  { name: "방탈출 카페", emo: "🗝️", tags: ["act"], energy: 2, indoor: 1, social: 2, cost: 2, desc: "공포 테마는 각오하고. 탈출 성공률 50% 테마가 적당히 짜릿." },
  { name: "한강 피크닉 세트", emo: "🧺", tags: ["heal", "photo"], energy: 1, indoor: 0, social: 2, cost: 1, desc: "돗자리+치킨+노을. 라면은 편의점 즉석조리기로." },
  { name: "새벽 등산 후 두부집", emo: "⛰️", tags: ["act", "heal"], energy: 3, indoor: 0, social: 1, cost: 1, desc: "일출 보고 내려와서 먹는 순두부. 하루를 2배로 쓰는 기분." },
  { name: "필름카메라 동네 산책", emo: "📸", tags: ["photo"], energy: 1, indoor: 0, social: 1, cost: 2, desc: "36컷 한 롤만 들고 나가기. 현상소 기다림이 설렘." },
  { name: "전시 보고 감상 기록", emo: "🖼️", tags: ["art"], energy: 1, indoor: 1, social: 1, cost: 2, desc: "전시 하나 골라 보고 카페에서 한 줄 감상 남기기." },
  { name: "동네 빵지순례", emo: "🥐", tags: ["food"], energy: 2, indoor: 1, social: 1, cost: 2, desc: "베이커리 3곳 도장깨기. 소금빵 비교 평가는 진지하게." },
  { name: "북카페에서 책 한 권", emo: "📚", tags: ["heal"], energy: 1, indoor: 1, social: 1, cost: 1, desc: "휴대폰은 가방에. 짧은 소설 한 권 완독이 목표." },
  { name: "실내 클라이밍 체험", emo: "🧗", tags: ["act"], energy: 3, indoor: 1, social: 1, cost: 2, desc: "첫 방문 강습 받으면 초보 코스는 바로 탄다. 내일 팔 근육통 보장." },
  { name: "야시장 먹방 투어", emo: "🍢", tags: ["food"], energy: 2, indoor: 0, social: 2, cost: 1, desc: "현금 조금 들고 가서 끌리는 것만. 디저트 배는 따로." },
  { name: "코인노래방 솔로 콘서트", emo: "🎤", tags: ["act"], energy: 2, indoor: 1, social: 1, cost: 1, desc: "아무도 없다. 평소 못 부르던 고음 지르고 오기." },
  { name: "스파·찜질방 반나절", emo: "🧖", tags: ["heal"], energy: 1, indoor: 1, social: 1, cost: 2, desc: "불가마→냉탕→식혜+맥반석계란 루틴. 완벽한 방전 해소." },
  { name: "자전거 강변 라이딩", emo: "🚴", tags: ["act", "heal"], energy: 3, indoor: 0, social: 1, cost: 1, desc: "공공자전거 빌려서 왕복 20km. 반환점 카페 찍고 오기." },
  { name: "쿠킹 클래스", emo: "🍳", tags: ["food", "art"], energy: 2, indoor: 1, social: 2, cost: 3, desc: "파스타든 한식이든 하나 배워서 주말에 써먹기." },
  { name: "심야영화 혼영", emo: "🎬", tags: ["art", "heal"], energy: 1, indoor: 1, social: 1, cost: 2, desc: "막차 걱정 없는 날, 제일 늦은 회차로. 상영관이 거의 전세." },
  { name: "플리마켓 구경", emo: "🧷", tags: ["photo", "art"], energy: 2, indoor: 0, social: 2, cost: 2, desc: "주말 플리마켓에서 득템 사냥. 셀러와 수다가 반이다." },
  { name: "드로잉 클래스", emo: "✏️", tags: ["art"], energy: 1, indoor: 1, social: 1, cost: 2, desc: "못 그려도 되는 게 컨셉. 와인 곁들이는 클래스도 있다." },
  { name: "러닝 크루 참여", emo: "🏃", tags: ["act"], energy: 3, indoor: 0, social: 2, cost: 1, desc: "오픈채팅으로 신청하고 5km부터. 끝나고 다 같이 국밥." },
  { name: "VR 게임존", emo: "🥽", tags: ["act"], energy: 2, indoor: 1, social: 2, cost: 2, desc: "좀비 슈팅부터 리듬게임까지. 땀 나는 거 순식간." },
  { name: "셀프 사진관", emo: "🪞", tags: ["photo"], energy: 1, indoor: 1, social: 2, cost: 2, desc: "프로필·우정샷 셀프 촬영. 소품 많은 곳으로 고르기." },
  { name: "위스키·와인 시음회", emo: "🥃", tags: ["food"], energy: 1, indoor: 1, social: 2, cost: 3, desc: "보틀숍 시음회는 입문자 환영. 취향 노트 적어오기." },
  { name: "식물원 온실 산책", emo: "🪴", tags: ["heal", "photo"], energy: 1, indoor: 1, social: 1, cost: 1, desc: "한겨울에도 초록 가득. 온실은 사진도 잘 나온다." },
  { name: "동네 목욕탕 건물 카페", emo: "🛁", tags: ["photo", "heal"], energy: 1, indoor: 1, social: 1, cost: 2, desc: "굴뚝 있는 그 카페. 공간 구경이 메뉴의 절반." },
];
