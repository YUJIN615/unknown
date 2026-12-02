export type ConceptKey = "heal" | "food" | "art" | "act" | "photo";

export type Category = "nature" | "culture" | "food" | "cafe" | "activity" | "night";

export interface Spot {
  name: string;
  region: string;
  area: string;
  cat: Category;
  tags: ConceptKey[];
  /** 체력 요구치 1(낮음)~3(높음) */
  energy: 1 | 2 | 3;
  indoor: 0 | 1;
  /** 비용 체감 1(₩)~3(₩₩₩) */
  cost: 1 | 2 | 3;
  desc: string;
  /** TourAPI 대표 이미지 URL (있을 때만) */
  img?: string;
  /** TourAPI contentid (실데이터 출처 추적용) */
  contentId?: string;
  /** 위도 (TourAPI mapy) — 동선 최적화에 사용 */
  lat?: number;
  /** 경도 (TourAPI mapx) */
  lng?: number;
  /** 전국관광지정보표준데이터(법정 지정 관광지)와 매칭된 공식 관광지 */
  verified?: boolean;
}

export interface Activity {
  name: string;
  emo: string;
  tags: ConceptKey[];
  energy: 1 | 2 | 3;
  indoor: 0 | 1;
  /** 1: 혼자·단짝 / 2: 여럿 */
  social: 1 | 2;
  cost: 1 | 2 | 3;
  desc: string;
}

/** 성향 테스트 결과. 각 축은 음수~양수 스케일 */
export interface Profile {
  energy: number;   // -2(여유) ~ +2(풀일정)
  outdoor: number;  // -2(실내) ~ +2(야외)
  social: number;   // -1(혼자·단짝) / +1(여럿)
  novelty: number;  // -1(검증파) / +1(개척파)
  budget: number;   // 1(가성비) / 3(플렉스)
  concept: ConceptKey;
}

export type QuestionKey = Exclude<keyof Profile, "concept">;

export interface Question {
  key: QuestionKey;
  q: string;
  choices: { t: string; s: string; v: number }[];
}

export interface Stop {
  time: string;
  label: string;
  spot: Spot;
  /** 직전 장소로부터의 직선거리(km). 좌표가 있을 때만 */
  dist?: number;
}

export interface Course {
  title: string;
  stops: Spot[];
  why: string;
}

export interface Persona {
  name: string;
  desc: string;
}

/** 저장된 당일치기 코스. 데이터 재수집 후에도 보여줄 수 있게 이름·지역을 함께 보관 */
export interface SavedCourse {
  id: string;
  title: string;
  region: string;
  why: string;
  stops: { key: string; name: string; area: string }[];
  savedAt: string;
}
