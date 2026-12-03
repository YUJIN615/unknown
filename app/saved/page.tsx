"use client";

import Link from "next/link";
import Ticket from "@/components/Ticket";
import { useBookmarks, useFeedback, useSavedCourses } from "@/lib/prefs";

export default function SavedPage() {
  const [bookmarks] = useBookmarks();
  const [courses] = useSavedCourses();
  const [feedback] = useFeedback();

  const likes = Object.values(feedback).filter((v) => v === 1).length;
  const dislikes = Object.values(feedback).filter((v) => v === -1).length;

  const items = [
    { href: "/saved/courses", label: "저장한 코스", count: courses.length, desc: "당일치기에서 저장해 둔 하루 코스" },
    { href: "/saved/places", label: "저장한 장소", count: bookmarks.length, desc: "장소 상세에서 저장해 둔 곳" },
    { href: "/saved/likes", label: "좋아요", count: likes, desc: "좋아요 한 장소와 활동 — 추천에 더 자주 나와요" },
    { href: "/saved/dislikes", label: "별로예요", count: dislikes, desc: "별로예요 한 장소와 활동 — 거의 추천되지 않아요" },
  ];

  return (
    <Ticket head="저장" right="MY LIST" punch>
      {items.map((it) => (
        <Link className="stop" href={it.href} key={it.href}>
          <span className="stop-body">
            <strong className="stop-name">
              {it.label} <span className="count-chip">{it.count}</span>
            </strong>
            <span className="stop-desc">{it.desc}</span>
          </span>
          <span className="stop-more" aria-hidden="true">
            ›
          </span>
        </Link>
      ))}
    </Ticket>
  );
}
