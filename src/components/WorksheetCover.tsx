import { Asterisk, Lock } from "lucide-react";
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

/**
 * White exam-paper front page in the Edexcel paper style: plain type, rules, a paper reference
 * box and candidate detail lines. It carries the Edexcel Easy name, never Pearson's logo.
 */
const ExamPaperCover = ({ ws, label, showPaid, size = "lg", className = "" }: WorksheetCoverProps) => {
  const sm = size === "sm";
  const exam = ws.examCover!;
  return (
    <div
      className={`relative w-full aspect-[3/4] rounded-2xl overflow-hidden bg-white text-[#111827] flex flex-col shadow-[0_20px_50px_rgba(30,58,138,0.35)] border border-black/10 ${className}`}
    >
      {/* Top band */}
      <div className={`bg-[#1E3A8A] text-white flex items-center justify-between gap-2 ${sm ? "px-4 py-2.5" : "px-6 py-3.5"}`}>
        <span className={`font-heading font-extrabold tracking-wide ${sm ? "text-xs" : "text-sm"}`}>
          Edexcel <span className="text-[#FACC15]">Easy</span>
        </span>
        {showPaid ? (
          <PaidBadge price={ws.price} />
        ) : (
          <span className={`font-semibold uppercase tracking-wider text-white/80 ${sm ? "text-[10px]" : "text-xs"}`}>
            {label || "Predicted paper"}
          </span>
        )}
      </div>

      <div className={`flex-1 flex flex-col ${sm ? "px-4 pt-3 pb-4" : "px-6 pt-5 pb-6"}`}>
        <p className={`font-medium text-[#4B5563] ${sm ? "text-[10px]" : "text-xs"}`}>{exam.level}</p>
        <p className={`font-heading font-extrabold leading-tight ${sm ? "text-base" : "text-xl"}`}>{exam.subject}</p>
        <div className={`h-[3px] bg-[#1E3A8A] ${sm ? "my-2" : "my-3"}`} />

        <p className={`font-semibold ${sm ? "text-xs" : "text-sm"}`}>{exam.unit}</p>
        <p className={`font-heading font-extrabold leading-tight text-[#1E3A8A] ${sm ? "text-2xl" : "text-[2rem]"}`}>
          {ws.headingHighlight}
          <br />
          {ws.headingRest}
        </p>

        {/* Paper reference box */}
        <div className={`flex items-stretch self-start border-2 border-[#111827] ${sm ? "mt-3" : "mt-5"}`}>
          <span className={`bg-[#111827] text-white font-semibold flex items-center ${sm ? "px-1.5 text-[9px]" : "px-2.5 text-xs"}`}>
            Paper reference
          </span>
          <span className={`font-heading font-extrabold tracking-wider ${sm ? "px-2 py-0.5 text-xs" : "px-3 py-1 text-base"}`}>
            {exam.paperRef}
          </span>
        </div>

        {/* Candidate detail lines */}
        <div className={`mt-auto pt-3 space-y-2 ${sm ? "text-[9px]" : "text-xs"} text-[#6B7280]`}>
          {["Candidate name", "Centre number"].map((field) => (
            <div key={field} className="flex items-end gap-2">
              <span className="shrink-0">{field}</span>
              <span className="flex-1 border-b border-[#9CA3AF]" />
            </div>
          ))}
        </div>
        <p className={`font-semibold text-[#1E3A8A] ${sm ? "mt-3 text-[10px]" : "mt-4 text-xs"}`}>{ws.coverFacts}</p>
      </div>
    </div>
  );
};

/** The book-cover style card for a paid worksheet: blue gradient, title, big asterisk, facts at the bottom. */
const WorksheetCover = (props: WorksheetCoverProps) => {
  const { ws, label, showPaid, size = "lg", className = "" } = props;
  if (ws.examCover) return <ExamPaperCover {...props} />;
  const sm = size === "sm";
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
      <Asterisk className={`text-[#DBEAFE] ${sm ? "w-12 h-12 mt-6" : "w-16 h-16 mt-10"}`} strokeWidth={3} aria-hidden="true" />
      <p className={`mt-auto font-semibold ${sm ? "text-xs" : "text-sm"}`}>{ws.coverFacts}</p>
    </div>
  );
};

export default WorksheetCover;
