export interface ClassSession {
  /** Day or days as students should see them, e.g. "Sunday and Tuesday" */
  day: string;
  /** Start and end time with the time zone, e.g. "7:00 PM to 8:30 PM (Bangladesh time)" */
  time: string;
}

export interface LiveSubject {
  subject: string;
  /** The weekly class routine, shown when the subject is chosen. Subjects without one show no routine. */
  routine?: ClassSession[];
  /** WhatsApp number the Join button opens, with the country code and no +. Left out, Join opens the site's main number. */
  whatsapp?: string;
}

// Mrimmoaee's number, for the ICT, IT, Computer Science and Chemistry classes
const MRIMMOAEE_WHATSAPP = "8801953303300";

// Placeholder until the real times are known. To fill in a subject, replace this with its classes, e.g.
// routine: [{ day: "Sunday", time: "7:00 PM to 8:30 PM (Bangladesh time)" }]
const timesNeeded: ClassSession[] = [{ day: "", time: "" }];

/** Every subject with live classes, in the order the dropdown shows them */
export const liveClassLevels: { name: "IGCSE" | "IAL"; subjects: LiveSubject[] }[] = [
  {
    name: "IGCSE",
    subjects: [
      { subject: "Physics" },
      { subject: "Chemistry", routine: timesNeeded, whatsapp: MRIMMOAEE_WHATSAPP },
      { subject: "Maths B" },
      { subject: "Maths A" },
      { subject: "Further Pure Maths" },
      { subject: "ICT", routine: timesNeeded, whatsapp: MRIMMOAEE_WHATSAPP },
      { subject: "Computer Science", whatsapp: MRIMMOAEE_WHATSAPP },
    ],
  },
  {
    name: "IAL",
    subjects: [
      { subject: "Physics" },
      { subject: "Maths" },
      { subject: "Chemistry", routine: timesNeeded, whatsapp: MRIMMOAEE_WHATSAPP },
      { subject: "IT", routine: timesNeeded, whatsapp: MRIMMOAEE_WHATSAPP },
      { subject: "Computer Science", routine: timesNeeded, whatsapp: MRIMMOAEE_WHATSAPP },
      { subject: "Biology" },
    ],
  },
];
