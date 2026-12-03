import type { Metadata } from "next";
import { IBM_Plex_Sans_KR, Gowun_Dodum } from "next/font/google";
import DockBar from "@/components/DockBar";
import { USING_GENERATED } from "@/lib/spots";
import "./globals.css";

const display = IBM_Plex_Sans_KR({
  weight: "700",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const body = Gowun_Dodum({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "UNKNOWN DAY",
  description: "성향 따라 골라주는 여행·당일치기·오늘의 할 일",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" className={`${display.variable} ${body.variable}`}>
      <body>
        <div className="wrap">
          <header>
            <div className="brand">
              UNKNOW<span className="spark">N</span> <span className="spark">D</span>AY
            </div>
            <p className="tagline">성향 따라 골라주는 여행·당일치기·오늘의 할 일</p>
            <div className="rail">DESTINATION ─ UNKNOWN</div>
          </header>
          <main>{children}</main>
          <p className="footer-note">
            {USING_GENERATED ? "장소 정보 출처: 한국관광공사 TourAPI" : "추천 데이터는 데모용 샘플입니다"}
          </p>
        </div>
        <DockBar />
      </body>
    </html>
  );
}
