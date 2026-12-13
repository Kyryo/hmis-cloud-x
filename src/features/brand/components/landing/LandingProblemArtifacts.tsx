/**
 * The paper a clinic runs on when its systems do not talk to each other: a
 * referral slip, a stock card, a returned claim and a manager's sticky note.
 * Drawn in markup so they stay sharp and need no image requests. All of the
 * details on them are made up.
 */

const HAND = "[font-family:'Bradley_Hand','Segoe_Print','Comic_Neue',cursive]";
const SHEET = "bg-white text-[color:var(--landing-ink)] shadow-[0_18px_30px_-18px_rgba(31,42,36,0.45)]";

function Tape({ className }: { className: string }) {
  return <span className={`absolute h-6 w-20 bg-[#e9dcb8]/80 ${className}`} />;
}

export function ReferralSlip() {
  return (
    <div className={`relative w-[17rem] px-6 pb-8 pt-7 ${SHEET}`}>
      <Tape className="-top-3 left-24 -rotate-3" />
      <p className="text-[11px] font-semibold uppercase tracking-[0.16em]">Referral slip</p>
      <dl className="m-0 mt-4 space-y-3 text-[13px]">
        {[
          ["To", "Laboratory"],
          ["For", "Full blood count"],
          ["Results", ""],
        ].map(([label, value]) => (
          <div key={label} className="flex items-end gap-3 border-b border-dotted border-[color:var(--landing-ink)]/30 pb-1">
            <dt className="w-14 shrink-0 text-[color:var(--landing-ledger-ink)]">{label}</dt>
            <dd className={`m-0 min-h-5 text-base text-[#23408e] ${HAND}`}>{value}</dd>
          </div>
        ))}
      </dl>
      <p className={`mt-4 -rotate-2 text-lg text-[#a83a2a] ${HAND}`}>who has these??</p>
    </div>
  );
}

export function StockCard() {
  const rows = [
    ["Mon", "−20", "60"],
    ["Tue", "−20", "40"],
    ["Wed", "?", "40"],
  ];

  return (
    <div className={`w-[17rem] border-t-[10px] border-[color:var(--landing-green)] px-5 pb-5 pt-4 ${SHEET}`}>
      <p className="text-[11px] font-semibold uppercase tracking-[0.16em]">Stock card</p>
      <p className="mt-1 text-[13px] text-[color:var(--landing-ledger-ink)]">Amoxicillin 500 mg</p>
      <table className="mt-3 w-full border-collapse text-left text-[13px] tabular-nums">
        <thead>
          <tr className="border-b-2 border-[color:var(--landing-ink)]/70">
            <th className="py-1 font-medium">Day</th>
            <th className="py-1 font-medium">Out</th>
            <th className="py-1 text-right font-medium">Balance</th>
          </tr>
        </thead>
        <tbody className={`text-base text-[#23408e] ${HAND}`}>
          {rows.map(([day, out, balance], index) => (
            <tr key={day} className="border-b border-[color:var(--landing-ink)]/15">
              <td className="py-1">{day}</td>
              <td className="py-1">{out}</td>
              <td className={`py-1 text-right ${index === rows.length - 1 ? "line-through" : ""}`}>{balance}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className={`mt-2 text-right text-lg text-[#a83a2a] ${HAND}`}>shelf is empty</p>
    </div>
  );
}

export function ReturnedClaim() {
  return (
    <div className={`relative w-[17rem] px-6 py-6 ${SHEET}`}>
      <p className="text-[11px] font-semibold uppercase tracking-[0.16em]">Insurance claim</p>
      <dl className="m-0 mt-4 space-y-2 font-mono text-xs">
        {[
          ["Consultation", "attached"],
          ["Lab test", "attached"],
          ["Diagnosis code", "______"],
          ["Pre-approval", "______"],
        ].map(([label, value]) => (
          <div key={label} className="flex justify-between gap-4 border-b border-[color:var(--landing-ink)]/10 pb-1.5">
            <dt>{label}</dt>
            <dd className="m-0">{value}</dd>
          </div>
        ))}
      </dl>
      <span className="absolute bottom-8 left-12 -rotate-[14deg] rounded border-[3px] border-[#a83a2a] px-4 py-1 text-2xl font-extrabold uppercase tracking-[0.12em] text-[#a83a2a] opacity-80 mix-blend-multiply">
        Returned
      </span>
      <div className="h-10" />
    </div>
  );
}

export function StickyNote() {
  return (
    <div className="w-[15rem] bg-[#f8e58c] px-6 pb-10 pt-8 text-[color:var(--landing-ink)] shadow-[0_18px_30px_-18px_rgba(31,42,36,0.55)]">
      <p className={`text-xl leading-snug ${HAND}`}>Before Friday:</p>
      <ul className={`m-0 mt-3 list-none space-y-2 p-0 text-lg leading-snug ${HAND}`}>
        <li>☐ how long is the queue?</li>
        <li>☐ what stock is left?</li>
        <li>☐ who still owes us?</li>
      </ul>
    </div>
  );
}
