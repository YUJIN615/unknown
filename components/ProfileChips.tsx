import { CONCEPTS } from "@/lib/meta";
import type { Profile } from "@/lib/types";

export default function ProfileChips({ profile: p }: { profile: Profile }) {
  const c = CONCEPTS[p.concept];
  return (
    <div className="trait-row">
      <span className="chip gold">
        {c.emo} {c.label}
      </span>
      <span className="chip">{p.energy > 0 ? "⚡ 풀일정파" : p.energy < 0 ? "🛋️ 여유파" : "🌗 컨디션파"}</span>
      <span className="chip">{p.outdoor > 0 ? "🏞️ 야외" : p.outdoor < 0 ? "🏠 실내" : "🔁 반반"}</span>
      <span className="chip">{p.social > 0 ? "👥 여럿이" : "🎧 혼자·단짝"}</span>
      <span className="chip">{p.budget === 3 ? "💳 플렉스" : "🪙 가성비"}</span>
    </div>
  );
}
