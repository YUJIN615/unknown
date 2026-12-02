"use client";

import { useCallback, useEffect, useState } from "react";
import type { SavedCourse } from "./types";

/** 장소/활동 피드백: 1 좋아요, -1 별로예요 (키: contentId 또는 이름) */
export type Feedback = Record<string, 1 | -1>;

const FB_KEY = "unknown_feedback";
const VAR_KEY = "unknown_variety";
const BM_KEY = "unknown_bookmarks";
const CRS_KEY = "unknown_courses";
const EVT = "unknown-prefs-change";

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* 저장 실패해도 이벤트는 쏴서 세션 내 상태는 맞춘다 */
  }
  window.dispatchEvent(new Event(EVT));
}

/** 좋아요/싫어요 맵과 setter. 어느 컴포넌트에서 바꿔도 모두 동기화된다 */
export function useFeedback(): [Feedback, (key: string, v: 1 | -1 | 0) => void] {
  const [fb, setFb] = useState<Feedback>({});

  useEffect(() => {
    const sync = () => setFb(read<Feedback>(FB_KEY, {}));
    sync();
    window.addEventListener(EVT, sync);
    return () => window.removeEventListener(EVT, sync);
  }, []);

  const set = useCallback((key: string, v: 1 | -1 | 0) => {
    const next = { ...read<Feedback>(FB_KEY, {}) };
    if (v === 0) delete next[key];
    else next[key] = v;
    write(FB_KEY, next);
  }, []);

  return [fb, set];
}

/** 북마크한 장소 키 목록(fbKey와 같은 키 체계)과 토글 */
export function useBookmarks(): [string[], (key: string) => void] {
  const [list, setList] = useState<string[]>([]);

  useEffect(() => {
    const sync = () => setList(read<string[]>(BM_KEY, []));
    sync();
    window.addEventListener(EVT, sync);
    return () => window.removeEventListener(EVT, sync);
  }, []);

  const toggle = useCallback((key: string) => {
    const cur = read<string[]>(BM_KEY, []);
    const next = cur.includes(key) ? cur.filter((k) => k !== key) : [...cur, key];
    write(BM_KEY, next);
  }, []);

  return [list, toggle];
}

/** 저장한 코스 목록과 토글(같은 구성의 코스가 있으면 해제, 없으면 추가), 삭제 */
export function useSavedCourses(): [SavedCourse[], (c: SavedCourse) => void, (id: string) => void] {
  const [list, setList] = useState<SavedCourse[]>([]);

  useEffect(() => {
    const sync = () => setList(read<SavedCourse[]>(CRS_KEY, []));
    sync();
    window.addEventListener(EVT, sync);
    return () => window.removeEventListener(EVT, sync);
  }, []);

  const toggle = useCallback((course: SavedCourse) => {
    const cur = read<SavedCourse[]>(CRS_KEY, []);
    const sig = course.stops.map((s) => s.key).join("|");
    const existing = cur.find((c) => c.stops.map((s) => s.key).join("|") === sig);
    const next = existing ? cur.filter((c) => c.id !== existing.id) : [...cur, course];
    write(CRS_KEY, next);
  }, []);

  const remove = useCallback((id: string) => {
    write(CRS_KEY, read<SavedCourse[]>(CRS_KEY, []).filter((c) => c.id !== id));
  }, []);

  return [list, toggle, remove];
}

/** 모든 로컬 데이터 초기화 (프로필 제외 — 프로필은 useProfile로 지운다) */
export function clearAllPrefs() {
  for (const k of [FB_KEY, VAR_KEY, BM_KEY, CRS_KEY]) {
    try {
      localStorage.removeItem(k);
    } catch {
      /* 무시 */
    }
  }
  window.dispatchEvent(new Event(EVT));
}

/** 추천 스타일: 0(안정) ~ 1(다양), 기본 0.5 */
export function useVariety(): [number, (v: number) => void] {
  const [variety, setVariety] = useState(0.5);

  useEffect(() => {
    const sync = () => setVariety(read<number>(VAR_KEY, 0.5));
    sync();
    window.addEventListener(EVT, sync);
    return () => window.removeEventListener(EVT, sync);
  }, []);

  const set = useCallback((v: number) => write(VAR_KEY, Math.min(1, Math.max(0, v))), []);

  return [variety, set];
}
