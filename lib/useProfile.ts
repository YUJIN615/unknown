"use client";

import { useCallback, useEffect, useState } from "react";
import type { Profile } from "./types";

const KEY = "unknown_profile";

/**
 * 성향 프로필을 localStorage에 보관하는 훅.
 * 반환: [profile, setProfile, loaded] — loaded 전에는 렌더 보류 권장(hydration 안전).
 */
export function useProfile(): [Profile | null, (p: Profile | null) => void, boolean] {
  const [profile, setProfileState] = useState<Profile | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setProfileState(JSON.parse(raw) as Profile);
    } catch {
      /* 프라이빗 모드 등에서 실패해도 무시 */
    }
    setLoaded(true);
  }, []);

  const setProfile = useCallback((p: Profile | null) => {
    setProfileState(p);
    try {
      if (p) localStorage.setItem(KEY, JSON.stringify(p));
      else localStorage.removeItem(KEY);
    } catch {
      /* 저장 실패해도 세션 내 상태로는 유지 */
    }
  }, []);

  return [profile, setProfile, loaded];
}
