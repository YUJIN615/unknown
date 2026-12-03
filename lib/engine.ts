import { CONCEPTS, PERSONAS } from "./meta";
import { SPOTS } from "./spots";
import type { Activity, Category, Course, Persona, Profile, Spot, Stop } from "./types";

/** 추천 옵션: 좋아요/싫어요 피드백과 추천 다양성 */
export interface RecOptions {
  /** fbKey(spot) 또는 활동 이름 → 1(좋아요) / -1(별로예요) */
  feedback?: Record<string, 1 | -1>;
  /** 0(안정: 점수순 고정에 가깝게) ~ 1(다양: 의외의 곳 적극 혼합). 기본 0.5 */
  variety?: number;
}

/** 피드백 저장 키: 실데이터는 contentId, 샘플은 이름 */
export const fbKey = (s: Spot) => s.contentId ?? s.name;

/** 프로필 energy(-2~2)를 스팟 energy(1~3) 스케일로 */
function energyTarget(p: Profile): number {
  return p.energy > 0 ? 3 : p.energy < 0 ? 1 : 2;
}

/**
 * 콘텐츠 기반 매칭 점수.
 * 컨셉 일치가 최우선, 그다음 에너지 궁합·실내외·예산.
 * 선택한 세부 지역에는 큰 보너스를 줘서 사실상 우선 배치.
 * 좋아요는 가점, 별로예요는 강한 감점(후보가 부족할 때만 등장).
 */
export function scoreSpot(spot: Spot, p: Profile, areas?: string[], opts?: RecOptions): number {
  let s = 1;
  if (spot.tags.includes(p.concept)) s += 4;
  s += 2 - Math.abs(energyTarget(p) - spot.energy);
  if (p.outdoor > 0 && !spot.indoor) s += 1.5;
  if (p.outdoor < 0 && spot.indoor) s += 1.5;
  if (p.budget === 1 && spot.cost === 1) s += 1;
  if (p.budget === 3 && spot.cost >= 2) s += 1;
  if (areas && areas.length > 0 && areas.includes(spot.area)) s += 6;
  if (spot.verified) s += 2; // 법정 지정 관광지 (전국관광지정보표준데이터 매칭)

  const fb = opts?.feedback?.[fbKey(spot)];
  if (fb === 1) s += 2.5;
  if (fb === -1) s -= 6;

  const variety = opts?.variety ?? 0.5;
  if (p.novelty > 0) s += Math.random() * 4 * variety; // 개척파 탐험 보너스(다양성에 비례)
  return s;
}

/** 두 장소 간 직선거리(km). 좌표가 없으면 null */
export function distKm(a: Spot, b: Spot): number | null {
  if (a.lat == null || a.lng == null || b.lat == null || b.lng == null) return null;
  const R = 6371;
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

/**
 * 동선 보너스: 직전 장소에서 가까울수록 가점.
 * 1km 이내 ≈ +2.7, 8km ≈ 0, 14km 이상 ≈ -2 (멀리 튀는 동선 억제).
 * 좌표가 없는 데이터(샘플)는 0 — 기존 동작 유지.
 */
function proximityBonus(prev: Spot | undefined, cand: Spot): number {
  if (!prev) return 0;
  const d = distKm(prev, cand);
  if (d == null) return 0;
  return Math.max(-2, 3 - d * 0.35);
}

function pickTop(
  cands: Spot[],
  p: Profile,
  n: number,
  used: Set<string>,
  areas?: string[],
  near?: Spot,
  opts?: RecOptions,
): Spot[] {
  // 지터(동점 섞기) 크기가 다양성 슬라이더를 따라간다: 0 → 0.2(사실상 점수순), 1 → 2.4
  const jitter = 0.2 + (opts?.variety ?? 0.5) * 2.2;
  const pool = cands
    .filter((c) => !used.has(c.name))
    .map((c) => ({ c, s: scoreSpot(c, p, areas, opts) + proximityBonus(near, c) + Math.random() * jitter }))
    .sort((a, b) => b.s - a.s);
  const picked = pool.slice(0, n).map((x) => x.c);
  picked.forEach((x) => used.add(x.name));
  return picked;
}

/** 성향 가중 확률 샘플링 (softmax 유사) — 랜덤 룰렛용 */
export function weightedRandom(items: Activity[], p: Profile, opts?: RecOptions): Activity {
  // 온도 T: 다양성이 낮으면 점수 높은 활동에 확 몰리고, 높으면 고르게 퍼진다
  const T = 0.8 + (opts?.variety ?? 0.5) * 2.4;
  const weights = items.map((it) => {
    let s = 1;
    if (it.tags.includes(p.concept)) s += 3;
    s += 2 - Math.abs(energyTarget(p) - it.energy);
    if (p.outdoor > 0 && !it.indoor) s += 1;
    if (p.outdoor < 0 && it.indoor) s += 1;
    if ((p.social > 0 && it.social === 2) || (p.social < 0 && it.social === 1)) s += 1.5;
    const fb = opts?.feedback?.[it.name];
    if (fb === 1) s += 2.5;
    if (fb === -1) s -= 6;
    return Math.exp(s / T);
  });
  const total = weights.reduce((a, b) => a + b, 0);
  let r = Math.random() * total;
  for (let i = 0; i < items.length; i++) {
    r -= weights[i];
    if (r <= 0) return items[i];
  }
  return items[items.length - 1];
}

type Slot = [time: string, cats: string, label: string];

const SLOT_PLAN: { day1: Slot[]; dayMid: Slot[]; dayLast: Slot[] } = {
  day1: [
    ["09:30", "nature|culture", "오전"],
    ["12:00", "food", "점심"],
    ["14:00", "activity|culture|nature", "오후"],
    ["16:30", "cafe", "카페"],
    ["18:00", "food", "저녁"],
    ["20:00", "night", "밤"],
  ],
  dayMid: [
    ["09:30", "nature|activity", "오전"],
    ["12:00", "food", "점심"],
    ["14:00", "culture|activity|nature", "오후"],
    ["18:00", "food|night", "저녁"],
  ],
  dayLast: [
    ["10:00", "cafe|nature", "오전"],
    ["12:00", "food", "점심"],
    ["13:30", "culture|nature", "마무리"],
  ],
};

/**
 * 성향 맞춤 일정 생성.
 * 세부 지역을 고르면 그 동네를 우선 배치하고, 모자라면 같은 권역에서 채운다.
 */
export function buildItinerary(
  region: string,
  areas: string[],
  nights: number,
  p: Profile,
  opts?: RecOptions,
): Stop[][] {
  const regionSpots = SPOTS.filter((s) => s.region === region);
  // 세부 지역 선택은 하드 필터: 그 지역 안에서 먼저 뽑고, 소진될 때만 같은 권역에서 채운다
  const areaSpots = areas.length ? regionSpots.filter((s) => areas.includes(s.area)) : regionSpots;
  const used = new Set<string>();
  const days: Stop[][] = [];
  const dayCount = nights + 1;

  for (let d = 0; d < dayCount; d++) {
    const slots = d === 0 ? SLOT_PLAN.day1 : d === dayCount - 1 ? SLOT_PLAN.dayLast : SLOT_PLAN.dayMid;
    const stops: Stop[] = [];
    let prev: Spot | undefined; // 하루 단위 동선: 직전 장소에서 가까운 곳 우선
    for (const [time, cats, label] of slots) {
      const catList = cats.split("|") as Category[];
      let pick = pickTop(areaSpots.filter((s) => catList.includes(s.cat)), p, 1, used, areas, prev, opts)[0];
      if (!pick && areaSpots !== regionSpots)
        pick = pickTop(regionSpots.filter((s) => catList.includes(s.cat)), p, 1, used, areas, prev, opts)[0]; // 선택 지역 소진 → 같은 권역
      if (!pick) pick = pickTop(areaSpots, p, 1, used, areas, prev, opts)[0]; // 카테고리 무시
      if (!pick) pick = pickTop(regionSpots, p, 1, used, areas, prev, opts)[0];
      if (pick) {
        const l = catList.includes("food") && pick.cat !== "food" ? "자유" : label;
        const dist = prev ? (distKm(prev, pick) ?? undefined) : undefined;
        stops.push({ time, label: l, spot: pick, dist });
        prev = pick;
      }
    }
    days.push(stops);
  }
  return days;
}

/** 당일치기 3코스: 성향 찰떡 / 도전 / 여유 */
export function buildCourses(region: string, areas: string[], p: Profile, opts?: RecOptions): Course[] {
  const regionSpots = SPOTS.filter((s) => s.region === region);
  // 세부 지역 선택은 하드 필터 (소진 시에만 권역 폴백)
  const areaSpots = areas.length ? regionSpots.filter((s) => areas.includes(s.area)) : regionSpots;
  const pick1 = (cats: Category[], fp: Profile, used: Set<string>, near?: Spot): Spot[] => {
    let r = pickTop(areaSpots.filter((s) => cats.includes(s.cat)), fp, 1, used, areas, near, opts);
    if (!r.length && areaSpots !== regionSpots)
      r = pickTop(regionSpots.filter((s) => cats.includes(s.cat)), fp, 1, used, areas, near, opts);
    return r;
  };
  const courses: Course[] = [];
  const titles = ["찰떡 코스", "도전 코스", "여유 코스"];
  const flavors = [p.concept, "act", "heal"] as const;

  for (let i = 0; i < 3; i++) {
    const used = new Set(courses.flatMap((c) => c.stops.map((s) => s.name)));
    const flavor = flavors[i] === p.concept && i > 0 ? (i === 1 ? "act" : "heal") : flavors[i];
    const fp: Profile = { ...p, concept: flavor };
    const morning = pick1(["nature", "culture", "activity"], fp, used);
    const lunch = pick1(["food"], fp, used, morning[0]);
    const after = pick1(["culture", "activity", "nature"], fp, used, lunch[0] ?? morning[0]);
    // 카페 타임: 카페가 소진됐으면 가벼운 실내·산책 장소로 대체
    let rest = pick1(["cafe"], fp, used, after[0] ?? lunch[0]);
    if (!rest.length) rest = pick1(["culture", "nature"], fp, used, after[0] ?? lunch[0]);
    // 저녁: 식당 우선, 없으면 야시장·포차 같은 night
    let dinner = pick1(["food"], fp, used, rest[0] ?? after[0]);
    if (!dinner.length) dinner = pick1(["night"], fp, used, rest[0] ?? after[0]);
    const stops = [...morning, ...lunch, ...after, ...rest, ...dinner];
    if (stops.length < 2) continue;
    courses.push({
      title: titles[i],
      stops,
      why:
        i === 0
          ? `${CONCEPTS[p.concept].label} 성향에 점수가 가장 높은 조합이에요.`
          : i === 1
            ? "평소 안 하던 걸 섞은, 살짝 벗어나는 조합."
            : "체력 아끼면서 기분 전환되는 느슨한 조합.",
    });
  }
  return courses;
}

export function personaOf(p: Profile): Persona {
  const set = PERSONAS[p.concept];
  const [name, desc] = p.energy >= 0 ? set.hi : set.lo;
  return { name, desc };
}
