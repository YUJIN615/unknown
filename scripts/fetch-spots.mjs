/**
 * 한국관광공사 TourAPI(KorService2)에서 실제 장소 데이터를 수집해
 * lib/spots.generated.json 으로 저장하는 스크립트.
 *
 * 사용법:
 *   1) 공공데이터포털(data.go.kr)에서 "한국관광공사_국문 관광정보 서비스" 활용 신청 → 인증키 발급
 *   2) .env.local 에 TOUR_API_KEY=<일반 인증키(Decoding)> 추가
 *   3) node scripts/fetch-spots.mjs
 *
 * 특징:
 *   - areaCode/sigunguCode 값을 하드코딩하지 않고 areaCode2 로 "이름 기반" 조회
 *     (KorService2 문서상 해당 파라미터는 법정동 코드로 이관 예정이라 코드값 고정이 위험)
 *   - contentTypeId(12 관광지 / 14 문화시설 / 28 레포츠 / 38 쇼핑 / 39 음식점)별 수집
 *   - 앱의 권역/세부지역 체계로 매핑, 제주는 읍면·경도 기반으로 동부/서부/시내 분류
 *   - 호출량: 약 100회 내외 (일 1,000회 무료 쿼터 안)
 */

import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const BASE = "https://apis.data.go.kr/B551011/KorService2";
const OUT = join(ROOT, "lib", "spots.generated.json");

/* ── 설정: 시군구 이름 → 앱의 (권역, 세부지역) ── */
// 시도 매칭 패턴 (areaCode2 응답 이름에 includes 매칭: '강원특별자치도' 등 개편 명칭 대응)
const SIDO_PATTERNS = {
  서울: "서울",
  인천: "인천",
  경기: "경기",
  강원: "강원",
  대전: "대전",
  세종: "세종",
  충북: "충청북",
  충남: "충청남",
  부산: "부산",
  경남: "경상남",
  전북: "전북",
  전남: "전라남",
  제주: "제주",
};

// sido → { 시군구명: [권역, 세부지역] 또는 { region, default, rules: [[주소 키워드, 세부지역]] } }
// rules 형식은 한 시군구를 동 단위로 더 쪼갤 때 쓴다 (addr1에 키워드 포함 여부로 분류)
const SIGUNGU_MAP = {
  서울: {
    종로구: ["서울", "종로·북촌"],
    중구: ["서울", "명동·남산"],
    용산구: ["서울", "용산·이태원"],
    성동구: ["서울", "성수·서울숲"],
    마포구: {
      region: "서울",
      default: "홍대·연남",
      rules: [
        ["망원", "마포·망원"],
        ["합정", "마포·망원"],
        ["상수", "마포·망원"],
        ["성산동", "마포·망원"],
        ["연남", "홍대·연남"],
        ["서교", "홍대·연남"],
      ],
    },
    영등포구: ["서울", "여의도·영등포"],
    강남구: ["서울", "강남·서초"],
    서초구: ["서울", "강남·서초"],
    송파구: ["서울", "잠실·송파"],
  },
  인천: {
    중구: ["경기·인천", "인천"],
    연수구: ["경기·인천", "인천"],
    강화군: ["경기·인천", "강화"],
  },
  경기: {
    가평군: ["경기·인천", "가평"],
    양평군: ["경기·인천", "양평"],
    파주시: ["경기·인천", "파주"],
    수원시: ["경기·인천", "수원"],
  },
  강원: {
    강릉시: ["강원", "강릉"],
    평창군: ["강원", "평창"],
    속초시: ["강원", "속초"],
    양양군: ["강원", "양양"],
    춘천시: ["강원", "춘천"],
    정선군: ["강원", "정선"],
  },
  부산: {
    해운대구: { region: "부산·경남", default: "해운대", rules: [["송정", "송정"]] },
    수영구: ["부산·경남", "광안리"],
    부산진구: ["부산·경남", "서면"],
    중구: ["부산·경남", "원도심"],
    서구: ["부산·경남", "원도심"],
    영도구: ["부산·경남", "영도"],
    사하구: ["부산·경남", "원도심"],
  },
  경남: {
    통영시: ["부산·경남", "통영"],
    거제시: ["부산·경남", "거제"],
  },
  충북: {
    청주시: ["충청", "청주"],
    단양군: ["충청", "단양"],
    제천시: ["충청", "제천"],
  },
  충남: {
    공주시: ["충청", "공주"],
    부여군: ["충청", "부여"],
    태안군: ["충청", "태안"],
    보령시: ["충청", "보령"],
  },
  전북: {
    전주시: ["전라", "전주"],
  },
  전남: {
    여수시: ["전라", "여수"],
    순천시: ["전라", "순천"],
    담양군: ["전라", "담양"],
    목포시: ["전라", "목포"],
  },
  // 제주는 시군구(제주시/서귀포시)가 너무 넓어서 읍면·경도로 세분 (아래 jejuArea)
};

// 시군구 구분 없이 시도 전체를 한 세부지역으로 수집하는 광역시도
const WIDE_SIDOS = {
  대전: ["충청", "대전"],
  세종: ["충청", "세종"],
};

const JEJU_DOWNTOWN = ["이도", "삼도", "일도", "연동", "노형", "용담", "건입", "화북", "삼양", "아라", "오라"];
const JEJU_EAST = ["구좌읍", "성산읍", "우도면", "조천읍", "표선면", "남원읍"];
const JEJU_WEST = ["애월읍", "한림읍", "한경면", "대정읍", "안덕면"];

function jejuArea(addr, mapx) {
  if (JEJU_EAST.some((k) => addr.includes(k))) return "제주 동부";
  if (JEJU_WEST.some((k) => addr.includes(k))) return "제주 서부";
  if (addr.includes("제주시") && JEJU_DOWNTOWN.some((k) => addr.includes(k))) return "제주 시내";
  const x = parseFloat(mapx); // 경도 기준 동서 분류
  if (Number.isFinite(x)) return x < 126.5 ? "제주 서부" : "제주 동부";
  return "제주 시내";
}

/* ── 수집 대상 contentTypeId와 기본 카테고리 매핑 ──
   38(쇼핑)은 마트·아울렛 등 잡음이 많아 제외 */
const CONTENT_TYPES = {
  12: "nature", // 관광지 (키워드로 culture/night 보정)
  14: "culture", // 문화시설
  28: "activity", // 레포츠
  39: "food", // 음식점 (키워드로 cafe 보정)
};

/* 추천 가치가 낮은 시설 걸러내기 */
const JUNK_RE = /주차장|화장실|안내소|사무소|협회|조합|대여점|상담|센터빌딩|공업사|주유소|졸음쉼터/;

const CAFE_RE = /카페|커피|베이커리|빵|디저트|찻집|티하우스|브런치/;
const NIGHT_RE = /야경|야시장|포차|전망대|불빛|루프탑/;
const CULTURE_RE = /박물관|미술관|궁|문화재|사찰|절$|성당|서원|한옥|역사|기념관|전시/;

function classify(item) {
  const title = item.title ?? "";
  const typeId = String(item.contenttypeid);
  let cat = CONTENT_TYPES[typeId] ?? "nature";

  if (typeId === "39" && CAFE_RE.test(title)) cat = "cafe";
  if (typeId === "12") {
    if (CULTURE_RE.test(title)) cat = "culture";
    if (NIGHT_RE.test(title)) cat = "night";
  }

  // 태그(컨셉) 휴리스틱
  const tags = new Set();
  if (cat === "nature") tags.add("heal");
  if (cat === "culture") tags.add("art");
  if (cat === "activity") tags.add("act");
  if (cat === "food") tags.add("food");
  if (cat === "cafe") tags.add("photo");
  if (cat === "night") tags.add("photo");
  if (/해변|해수욕장|섬|숲|공원|오름|폭포|계곡/.test(title)) tags.add("photo");
  if (/시장|거리|골목/.test(title) && cat === "food") tags.add("food");

  // 에너지·실내외·비용 휴리스틱
  const energy = cat === "activity" ? 3 : cat === "nature" ? 2 : 1;
  const indoor = ["culture", "cafe", "food"].includes(cat) ? 1 : 0;
  const cost = ["food", "activity", "cafe"].includes(cat) ? 2 : 1;

  return { cat, tags: [...tags], energy, indoor, cost };
}

/* ── API 유틸 ── */
function loadEnv() {
  for (const file of [".env.local", "env.local"]) {
    try {
      const raw = readFileSync(join(ROOT, file), "utf8");
      for (const line of raw.split("\n")) {
        const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.+?)\s*$/);
        if (m && !process.env[m[1]]) process.env[m[1]] = m[2];
      }
      return;
    } catch {
      /* 다음 후보 파일 시도, 없으면 환경변수만 사용 */
    }
  }
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/** SIGUNGU_MAP 항목 해석: 고정 [권역, 세부지역]이거나 주소 키워드 rules */
function resolveArea(spec, addr) {
  if (Array.isArray(spec)) return spec;
  for (const [kw, area] of spec.rules) {
    if (addr.includes(kw)) return [spec.region, area];
  }
  return [spec.region, spec.default];
}

async function call(endpoint, params) {
  const url = new URL(`${BASE}/${endpoint}`);
  url.searchParams.set("serviceKey", process.env.TOUR_API_KEY);
  url.searchParams.set("MobileOS", "ETC");
  url.searchParams.set("MobileApp", "unknown");
  url.searchParams.set("_type", "json");
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, String(v));

  const res = await fetch(url);
  const text = await res.text();
  let json;
  try {
    json = JSON.parse(text);
  } catch {
    throw new Error(`${endpoint} 비정상 응답(키 오류/쿼터 초과 가능): ${text.slice(0, 200)}`);
  }
  const header = json?.response?.header;
  if (header && header.resultCode !== "0000") {
    throw new Error(`${endpoint} 오류: ${header.resultCode} ${header.resultMsg}`);
  }
  const items = json?.response?.body?.items?.item;
  return Array.isArray(items) ? items : items ? [items] : [];
}

/* ── 공식 지정 관광지 (전국관광지정보표준데이터, 선택 사항) ──
   있으면 매칭된 장소에 verified 플래그가 붙어 추천 점수에 가점된다.
   입수 경로 2가지:
   A) data/official-spots.csv (또는 .json) — data.go.kr 15021141 페이지에서 내려받아 저장
   B) 표준데이터 통합 API — .env.local 에 STD_API_KEY(또는 TOUR_API_KEY 재사용) + 활용신청 필요 */

function roughKm(lat1, lng1, lat2, lng2) {
  const dy = (lat2 - lat1) * 111;
  const dx = (lng2 - lng1) * 88.8; // 한국 위도대 근사
  return Math.sqrt(dx * dx + dy * dy);
}

const norm = (s) => String(s).replace(/\s|\(.*?\)|관광지|관광단지/g, "");
function nameMatch(a, b) {
  const na = norm(a);
  const nb = norm(b);
  if (!na || !nb) return false;
  return na.includes(nb) || nb.includes(na);
}

function parseCsv(text) {
  const rows = [];
  let row = [], cell = "", q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; }
      else if (c === '"') q = false;
      else cell += c;
    } else if (c === '"') q = true;
    else if (c === ",") { row.push(cell); cell = ""; }
    else if (c === "\n" || c === "\r") {
      if (cell !== "" || row.length) { row.push(cell); rows.push(row); row = []; cell = ""; }
    } else cell += c;
  }
  if (cell !== "" || row.length) { row.push(cell); rows.push(row); }
  return rows;
}

async function loadOfficial() {
  // A) 로컬 파일
  for (const file of ["data/official-spots.csv", "data/official-spots.json"]) {
    try {
      const buf = readFileSync(join(ROOT, file));
      if (file.endsWith(".json")) {
        const j = JSON.parse(buf.toString("utf8"));
        const arr = Array.isArray(j) ? j : (j.records ?? []);
        return arr
          .map((r) => ({ name: r["관광지명"] ?? r.trrsrtNm, lat: parseFloat(r["위도"] ?? r.latitude), lng: parseFloat(r["경도"] ?? r.longitude) }))
          .filter((o) => o.name && Number.isFinite(o.lat) && Number.isFinite(o.lng));
      }
      // CSV: 공공데이터포털 표준데이터는 EUC-KR인 경우가 많다
      let text = buf.toString("utf8");
      if (!text.includes("관광지명")) text = new TextDecoder("euc-kr").decode(buf);
      const rows = parseCsv(text);
      const head = rows[0];
      const iName = head.findIndex((h) => h.includes("관광지명"));
      const iLat = head.findIndex((h) => h.includes("위도"));
      const iLng = head.findIndex((h) => h.includes("경도"));
      if (iName < 0 || iLat < 0 || iLng < 0) return [];
      return rows.slice(1)
        .map((r) => ({ name: r[iName], lat: parseFloat(r[iLat]), lng: parseFloat(r[iLng]) }))
        .filter((o) => o.name && Number.isFinite(o.lat) && Number.isFinite(o.lng));
    } catch {
      /* 다음 경로 */
    }
  }
  // B) 통합 API (활용신청 필요 — 실패하면 조용히 생략)
  const key = process.env.STD_API_KEY || process.env.TOUR_API_KEY;
  if (!key) return [];
  try {
    const out = [];
    for (let page = 1; page <= 5; page++) {
      const url = new URL("https://api.data.go.kr/openapi/tn_pubr_public_trrsrt_api");
      url.searchParams.set("serviceKey", key);
      url.searchParams.set("pageNo", String(page));
      url.searchParams.set("numOfRows", "1000");
      url.searchParams.set("type", "json");
      const res = await fetch(url);
      const j = JSON.parse(await res.text());
      const items = j?.response?.body?.items ?? [];
      if (!Array.isArray(items) || !items.length) break;
      for (const it of items) {
        const lat = parseFloat(it.latitude);
        const lng = parseFloat(it.longitude);
        if (it.trrsrtNm && Number.isFinite(lat) && Number.isFinite(lng)) out.push({ name: it.trrsrtNm, lat, lng });
      }
      if (items.length < 1000) break;
      await sleep(100);
    }
    return out;
  } catch {
    return [];
  }
}

/* ── 메인 ── */
async function main() {
  loadEnv();
  if (!process.env.TOUR_API_KEY) {
    console.error(
      "TOUR_API_KEY가 없습니다.\n" +
        "1) data.go.kr에서 '한국관광공사_국문 관광정보 서비스' 활용 신청\n" +
        "2) .env.local에 TOUR_API_KEY=<일반 인증키(Decoding)> 추가 후 재실행",
    );
    process.exit(1);
  }

  // 1) 시도 코드 조회 (이름 기반)
  console.log("· 시도 코드 조회 중...");
  const sidoList = await call("areaCode2", { numOfRows: 50 });
  const sidoCode = {};
  for (const [short, pattern] of Object.entries(SIDO_PATTERNS)) {
    const hit = sidoList.find((s) => String(s.name).includes(pattern));
    if (hit) sidoCode[short] = String(hit.code);
    else console.warn(`  ! 시도 '${short}' 코드를 찾지 못했습니다 (응답 이름 변경 가능성)`);
  }

  const spots = [];
  const seen = new Set();

  function push(item, region, area) {
    const id = String(item.contentid);
    if (seen.has(id) || !item.title) return;
    const title = String(item.title);
    const typeId = String(item.contenttypeid);
    // 품질 필터: 잡음 시설 제외, 주소 없는 항목 제외,
    // 음식점 외 카테고리는 대표 이미지가 있어야 통과 (유명도·정비 수준의 프록시)
    if (JUNK_RE.test(title)) return;
    if (!item.addr1) return;
    if (typeId !== "39" && !item.firstimage) return;
    seen.add(id);
    const { cat, tags, energy, indoor, cost } = classify(item);
    const lat = parseFloat(item.mapy); // mapy = 위도
    const lng = parseFloat(item.mapx); // mapx = 경도
    spots.push({
      name: String(item.title),
      region,
      area,
      cat,
      tags,
      energy,
      indoor,
      cost,
      desc: String(item.addr1 || "").trim(),
      img: item.firstimage || undefined,
      contentId: id,
      lat: Number.isFinite(lat) ? lat : undefined,
      lng: Number.isFinite(lng) ? lng : undefined,
      verified: false,
    });
  }

  // 2) 시군구 단위 수집
  for (const [sido, sigungus] of Object.entries(SIGUNGU_MAP)) {
    const code = sidoCode[sido];
    if (!code) continue;
    const sggList = await call("areaCode2", { areaCode: code, numOfRows: 100 });
    await sleep(100);

    for (const [sggName, spec] of Object.entries(sigungus)) {
      const sgg = sggList.find((s) => String(s.name).startsWith(sggName.replace(/(시|군|구)$/, "")));
      if (!sgg) {
        console.warn(`  ! ${sido} ${sggName} 시군구 코드를 찾지 못했습니다`);
        continue;
      }
      for (const typeId of Object.keys(CONTENT_TYPES)) {
        const items = await call("areaBasedList2", {
          areaCode: code,
          sigunguCode: sgg.code,
          contentTypeId: typeId,
          arrange: "Q", // 수정일순 + 대표이미지 보유 우선
          numOfRows: 25,
        });
        items.forEach((it) => {
          const [region, area] = resolveArea(spec, String(it.addr1 || ""));
          push(it, region, area);
        });
        await sleep(100);
      }
      const label = Array.isArray(spec) ? spec[1] : `${spec.default} 외`;
      console.log(`· ${sido} ${sggName} → ${label} 수집 완료 (누적 ${spots.length})`);
    }
  }

  // 2.5) 광역시도 통째 수집 (대전·세종 등)
  for (const [sido, [region, area]] of Object.entries(WIDE_SIDOS)) {
    const code = sidoCode[sido];
    if (!code) continue;
    for (const typeId of Object.keys(CONTENT_TYPES)) {
      const items = await call("areaBasedList2", {
        areaCode: code,
        contentTypeId: typeId,
        arrange: "Q",
        numOfRows: 30,
      });
      items.forEach((it) => push(it, region, area));
      await sleep(100);
    }
    console.log(`· ${sido} → ${area} 수집 완료 (누적 ${spots.length})`);
  }

  // 3) 제주 (시도 전체 수집 후 읍면·경도로 세분)
  if (sidoCode["제주"]) {
    for (const typeId of Object.keys(CONTENT_TYPES)) {
      const items = await call("areaBasedList2", {
        areaCode: sidoCode["제주"],
        contentTypeId: typeId,
        arrange: "Q",
        numOfRows: 80,
      });
      items.forEach((it) => push(it, "제주", jejuArea(String(it.addr1 || ""), it.mapx)));
      await sleep(100);
    }
    console.log(`· 제주 수집 완료 (누적 ${spots.length})`);
  }

  // 4) 공식 지정 관광지(전국관광지정보표준데이터)와 매칭 → verified 표시
  const official = await loadOfficial();
  if (official.length) {
    let hits = 0;
    for (const s of spots) {
      if (s.lat == null || s.lng == null) continue;
      for (const o of official) {
        const d = roughKm(s.lat, s.lng, o.lat, o.lng);
        if (d < 0.15 || (d < 0.7 && nameMatch(s.name, o.name))) {
          s.verified = true;
          hits++;
          break;
        }
      }
    }
    console.log(`· 공식 지정 관광지 ${official.length}곳과 매칭 → ${hits}곳 verified`);
  } else {
    console.log("· 공식 지정 관광지 데이터 없음 (선택 사항) — README의 데이터 품질 섹션 참고");
  }

  // 5) 지역·카테고리별 상한 정리: 공식 지정 > 이미지 보유 순으로 우선
  const capped = [];
  const buckets = new Map();
  for (const s of spots) {
    const key = `${s.area}|${s.cat}`;
    if (!buckets.has(key)) buckets.set(key, []);
    buckets.get(key).push(s);
  }
  for (const list of buckets.values()) {
    list.sort((a, b) => (b.verified ? 2 : 0) + (b.img ? 1 : 0) - ((a.verified ? 2 : 0) + (a.img ? 1 : 0)));
    capped.push(...list.slice(0, 8));
  }

  writeFileSync(
    OUT,
    JSON.stringify({ generatedAt: new Date().toISOString(), count: capped.length, spots: capped }, null, 2),
  );
  console.log(`\n완료: ${capped.length}곳 → lib/spots.generated.json`);
  console.log("next dev/build 시 자동으로 이 데이터를 사용합니다 (30곳 미만이면 샘플로 폴백).");
}

main().catch((e) => {
  console.error(e.message || e);
  process.exit(1);
});
