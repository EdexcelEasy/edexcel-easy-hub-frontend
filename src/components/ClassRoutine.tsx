import type { ClassSession } from "@/data/liveClasses";

const TO_BE_CONFIRMED = "To be confirmed";

/** The weekly class days and times of one live subject */
const ClassRoutine = ({ sessions }: { sessions: ClassSession[] }) => {
  const isIncomplete = sessions.some(({ day, time }) => !day || !time);

  return (
    <>
      <table className="w-full text-left text-base">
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
          We will add the class times here soon. Until then, ask for them on WhatsApp.
        </p>
      )}
    </>
  );
};

export default ClassRoutine;
