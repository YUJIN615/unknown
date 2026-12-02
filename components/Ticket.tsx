import type { ReactNode } from "react";

export default function Ticket({
  head,
  right,
  punch = false,
  children,
}: {
  head: string;
  right?: ReactNode;
  punch?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={`ticket${punch ? " punch" : ""}`}>
      <div className="ticket-head">
        <strong>{head}</strong>
        <span>{right}</span>
      </div>
      <div className="ticket-body">{children}</div>
    </div>
  );
}
