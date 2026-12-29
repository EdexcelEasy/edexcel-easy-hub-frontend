import { CalendarDays } from "lucide-react";
import type { ClassSession } from "@/data/liveClasses";

const TO_BE_CONFIRMED = "To be confirmed";

/** The weekly class days and times of one live subject */
const ClassRoutine = ({ name, sessions }: { name: string; sessions: ClassSession[] }) => {
  const isIncomplete = sessions.some(({ day, time }) => !day || !time);

  return (
    <section aria-labelledby="class-routine" className="mt-8 border-t-2 border-border pt-6">
      <h3 id="class-routine" className="flex items-center gap-2 font-heading text-xl font-bold text-brand">
        <CalendarDays className="h-5 w-5 shrink-0" aria-hidden="true" />
        {name} class routine
      </h3>
      <table className="mt-4 w-full max-w-2xl text-left text-base">
        <thead>
          <tr className="border-b-2 border-brand/40 text-sm text-foreground">
            <th scope="col" className="w-2/5 py-2 pr-4 font-semibold">Day</th>
            <th scope="col" className="py-2 font-semibold">Time</th>
          </tr>
        </thead>
        <tbody>
          {sessions.map(({ day, time }, index) => (
            <tr key={index} className="border-b border-border">
              <td className={`py-3 pr-4 ${day ? "font-medium text-foreground" : "text-muted-foreground"}`}>
                {day || TO_BE_CONFIRMED}
              </td>
              <td className={`py-3 ${time ? "text-foreground" : "text-muted-foreground"}`}>
                {time || TO_BE_CONFIRMED}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {isIncomplete && (
        <p className="mt-4 text-sm text-muted-foreground">
          We will add the class times here soon. Until then, tap Join to ask about them on WhatsApp.
        </p>
      )}
    </section>
  );
};

export default ClassRoutine;
