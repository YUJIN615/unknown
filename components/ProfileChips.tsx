import Icon from "./Icon";
import { CONCEPTS } from "@/lib/meta";
import type { Profile } from "@/lib/types";

export default function ProfileChips({ profile: p }: { profile: Profile }) {
  const c = CONCEPTS[p.concept];
  return (
    <div className="trait-row">
      <span className="chip gold">
        <Icon name={c.icon} /> {c.label}
      </span>
      <span className="chip">
        <Icon name={p.energy > 0 ? "zap" : p.energy < 0 ? "sofa" : "half"} />{" "}
        {p.energy > 0 ? "풀일정파" : p.energy < 0 ? "여유파" : "컨디션파"}
      </span>
      <span className="chip">
        <Icon name={p.outdoor > 0 ? "tree" : p.outdoor < 0 ? "home" : "shuffle"} />{" "}
        {p.outdoor > 0 ? "야외" : p.outdoor < 0 ? "실내" : "반반"}
      </span>
      <span className="chip">
        <Icon name={p.social > 0 ? "users" : "headphones"} /> {p.social > 0 ? "여럿이" : "혼자·단짝"}
      </span>
      <span className="chip">
        <Icon name={p.budget === 3 ? "card" : "coin"} /> {p.budget === 3 ? "플렉스" : "가성비"}
      </span>
    </div>
  );
}
