import { NextResponse } from "next/server";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const BASE = "https://apis.data.go.kr/B551011/KorService2";

/** Next는 .env.local만 자동 로드하므로 env.local(점 없는 파일)도 폴백으로 읽는다 */
function apiKey(): string | null {
  if (process.env.TOUR_API_KEY) return process.env.TOUR_API_KEY;
  for (const file of [".env.local", "env.local"]) {
    try {
      const raw = readFileSync(join(process.cwd(), file), "utf8");
      const m = raw.match(/^TOUR_API_KEY=(.+)$/m);
      if (m) return m[1].trim();
    } catch {
      /* 다음 후보 */
    }
  }
  return null;
}

function stripHtml(s: string): string {
  return s
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .trim();
}

export async function GET(_req: Request, ctx: { params: Promise<{ contentId: string }> }) {
  const { contentId } = await ctx.params;
  if (!/^\d+$/.test(contentId)) {
    return NextResponse.json({ error: "잘못된 contentId" }, { status: 400 });
  }
  const key = apiKey();
  if (!key) {
    return NextResponse.json({ error: "TOUR_API_KEY가 설정되지 않았습니다" }, { status: 500 });
  }

  const url = new URL(`${BASE}/detailCommon2`);
  url.searchParams.set("serviceKey", key);
  url.searchParams.set("MobileOS", "ETC");
  url.searchParams.set("MobileApp", "unknown");
  url.searchParams.set("_type", "json");
  url.searchParams.set("contentId", contentId);

  try {
    const res = await fetch(url, { next: { revalidate: 86400 } }); // 하루 캐시
    const json = await res.json();
    const header = json?.response?.header;
    if (header && header.resultCode !== "0000") {
      return NextResponse.json({ error: header.resultMsg ?? "TourAPI 오류" }, { status: 502 });
    }
    const raw = json?.response?.body?.items?.item;
    const item = Array.isArray(raw) ? raw[0] : raw;
    if (!item) return NextResponse.json({ error: "상세 정보 없음" }, { status: 404 });

    const homepage =
      typeof item.homepage === "string"
        ? (item.homepage.match(/href="([^"]+)"/)?.[1] ??
          (item.homepage.startsWith("http") ? stripHtml(item.homepage) : undefined))
        : undefined;

    return NextResponse.json({
      overview: item.overview ? stripHtml(String(item.overview)) : undefined,
      tel: item.tel ? stripHtml(String(item.tel)) : undefined,
      homepage,
      addr: item.addr1 ? String(item.addr1) : undefined,
    });
  } catch {
    return NextResponse.json({ error: "TourAPI 호출 실패" }, { status: 502 });
  }
}
