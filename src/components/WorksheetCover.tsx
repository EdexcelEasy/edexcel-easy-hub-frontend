import { Asterisk, FileText, Lock } from "lucide-react";
import type { PaidWorksheet } from "@/data/paidWorksheets";

interface WorksheetCoverProps {
  ws: PaidWorksheet;
  /** Small label at the top (e.g. "Worksheet 2"), shown on the worksheet list */
  label?: string;
  /** Show a "Paid" badge, used on the worksheet list */
  showPaid?: boolean;
  size?: "sm" | "lg";
  className?: string;
}

/** Yellow "Paid" badge, with the price when the worksheet has one */
const PaidBadge = ({ price }: { price?: string }) => (
  <span className="inline-flex items-center gap-1 rounded-full bg-[#FACC15] px-2.5 py-0.5 text-xs font-bold text-[#1E3A8A] whitespace-nowrap">
    <Lock className="w-3 h-3" /> {price || "Paid"}
  </span>
);

/** The book-cover style card for a paid worksheet: blue gradient, title, big asterisk (a page symbol for predicted papers), facts at the bottom. */
const WorksheetCover = ({ ws, label, showPaid, size = "lg", className = "" }: WorksheetCoverProps) => {
  const sm = size === "sm";
  const Symbol = ws.isPredictedPaper ? FileText : Asterisk;
  return (
    <div
      className={`relative w-full aspect-[3/4] rounded-2xl border border-white/30 bg-gradient-to-br from-[#2F4FB0] via-[#3F68C8] to-[#5B8DE0] text-white flex flex-col shadow-[0_20px_50px_rgba(30,58,138,0.35)] ${
        sm ? "p-5" : "p-7"
      } ${className}`}
    >
      {(label || showPaid) && (
        <div className="flex items-center justify-between gap-2 mb-3">
          {label && <span className="text-xs font-semibold uppercase tracking-wider text-white/80">{label}</span>}
          {showPaid && <PaidBadge price={ws.price} />}
        </div>
      )}
      <p className={`font-heading font-extrabold leading-tight ${sm ? "text-xl" : "text-2xl"}`}>
        {ws.headingLine1}
        <br />
        <span className="text-[#BFDBFE]">{ws.headingHighlight}</span>
        <br />
        {ws.headingRest}
      </p>
      <Symbol
        className={`text-[#DBEAFE] ${sm ? "w-12 h-12 mt-6" : "w-16 h-16 mt-10"}`}
        strokeWidth={ws.isPredictedPaper ? 2 : 3}
        aria-hidden="true"
      />
      <p className={`mt-auto font-semibold ${sm ? "text-xs" : "text-sm"}`}>{ws.coverFacts}</p>
    </div>
  );
};

export default WorksheetCover;
