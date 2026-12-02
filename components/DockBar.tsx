"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const icons = {
  home: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 10.5 12 3l9 7.5" />
      <path d="M5 9.5V21h14V9.5" />
    </svg>
  ),
  bookmark: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 3h12v18l-6-4.5L6 21z" />
    </svg>
  ),
  user: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c1.5-3.5 4.5-5 8-5s6.5 1.5 8 5" />
    </svg>
  ),
};

const TABS = [
  { href: "/", icon: icons.home, label: "메인" },
  { href: "/saved", icon: icons.bookmark, label: "저장" },
  { href: "/my", icon: icons.user, label: "마이" },
];

export default function DockBar() {
  const pathname = usePathname();
  const active = (href: string) =>
    href === "/" ? pathname !== "/saved" && pathname !== "/my" : pathname.startsWith(href);

  return (
    <nav className="dock" aria-label="주 메뉴">
      <div className="dock-inner">
        {TABS.map((t) => (
          <Link
            key={t.href}
            href={t.href}
            className={active(t.href) ? "on" : ""}
            aria-current={active(t.href) ? "page" : undefined}
          >
            <span className="ico">{t.icon}</span>
            {t.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
