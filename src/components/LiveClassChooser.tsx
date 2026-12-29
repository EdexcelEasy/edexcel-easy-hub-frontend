import { useEffect, useRef, useState } from "react";
import { CalendarDays, MessageCircle } from "lucide-react";
import ClassRoutine from "@/components/ClassRoutine";
import { liveClassLevels, type LiveLevel, type LiveSubject } from "@/data/liveClasses";
import { getLiveClassWhatsAppLink, getTrialClassWhatsAppLink } from "@/lib/whatsapp";

// IGCSE is navy and IAL is yellow everywhere on this page, so students can tell them apart
const levelColors: Record<LiveLevel["name"], { solid: string; border: string }> = {
  IGCSE: { solid: "bg-brand-solid text-white", border: "border-brand-solid dark:border-brand" },
  IAL: { solid: "bg-[#FACC15] text-[#1E3A8A]", border: "border-[#FACC15]" },
};

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-background";
const actionClass = `inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl border-2 px-5 py-2 text-base font-semibold transition-colors ${focusRing}`;

interface Choice extends LiveSubject {
  level: LiveLevel["name"];
}

/** IGCSE and IAL subject buttons beside the chosen subject's class routine, Join and trial class buttons */
const LiveClassChooser = () => {
  const [chosen, setChosen] = useState<Choice | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // On small screens the routine is below the subjects, so bring it into view, clear of the chat button
  useEffect(() => {
    if (!chosen) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    panelRef.current?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "nearest" });
  }, [chosen]);

  return (
    <div className="grid items-start gap-6 lg:grid-cols-2">
      <div className="grid gap-6">
        {liveClassLevels.map((level) => (
          <section
            key={level.name}
            aria-labelledby={`live-${level.name}`}
            className={`overflow-hidden rounded-2xl border-2 bg-card ${levelColors[level.name].border}`}
          >
            <h3
              id={`live-${level.name}`}
              className={`flex flex-wrap items-baseline gap-x-3 px-5 py-3 font-heading text-xl font-bold ${levelColors[level.name].solid}`}
            >
              {level.name} <span className="font-sans text-sm font-medium">{level.fullName}</span>
            </h3>
            <div className="flex flex-wrap gap-2 p-4 sm:p-5">
              {level.subjects.map((subject) => {
                const isChosen = chosen?.level === level.name && chosen.subject === subject.subject;
                return (
                  <button
                    key={subject.subject}
                    type="button"
                    aria-pressed={isChosen}
                    aria-label={`${level.name} ${subject.subject}`}
                    onClick={() => setChosen({ ...subject, level: level.name })}
                    className={`min-h-11 rounded-lg border-2 px-4 py-2 text-base font-medium transition-colors ${focusRing} ${levelColors[level.name].border} ${
                      isChosen ? levelColors[level.name].solid : "bg-background text-foreground hover:bg-brand/10"
                    }`}
                  >
                    {subject.subject}
                  </button>
                );
              })}
            </div>
          </section>
        ))}
      </div>

      <div
        ref={panelRef}
        aria-live="polite"
        className={`scroll-mb-24 scroll-mt-24 lg:scroll-mb-6 overflow-hidden rounded-2xl border-2 bg-card lg:sticky lg:top-24 ${
          chosen ? levelColors[chosen.level].border : "border-dashed border-brand/40"
        }`}
      >
        {chosen ? (
          <>
            <h3
              className={`flex items-center gap-2 px-5 py-3 font-heading text-xl font-bold ${levelColors[chosen.level].solid}`}
            >
              <CalendarDays className="h-5 w-5 shrink-0" aria-hidden="true" />
              {chosen.level} {chosen.subject} class routine
            </h3>
            <div className="p-5">
              {chosen.routine ? (
                <ClassRoutine sessions={chosen.routine} />
              ) : (
                <p className="text-base text-muted-foreground">Ask for this subject's class times on WhatsApp.</p>
              )}
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  href={getLiveClassWhatsAppLink(chosen.level, chosen.subject, chosen.whatsapp)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Join ${chosen.level} ${chosen.subject} live classes on WhatsApp`}
                  className={`${actionClass} border-transparent bg-brand-solid text-white hover:bg-brand-solid/90`}
                >
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  Join
                </a>
                <a
                  href={getTrialClassWhatsAppLink(chosen.level, chosen.subject, chosen.whatsapp)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Book a trial class for ${chosen.level} ${chosen.subject} on WhatsApp`}
                  className={`${actionClass} border-brand text-brand hover:bg-brand/10`}
                >
                  Book a trial class
                </a>
              </div>
            </div>
          </>
        ) : (
          <p className="flex items-center gap-3 px-5 py-8 text-base text-muted-foreground">
            <CalendarDays className="h-6 w-6 shrink-0 text-brand" aria-hidden="true" />
            Choose a subject to see its class routine.
          </p>
        )}
      </div>
    </div>
  );
};

export default LiveClassChooser;
