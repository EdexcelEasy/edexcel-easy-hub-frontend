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
}

// Placeholder until the real times are known. To fill in a subject, replace this with its classes, e.g.
// routine: [{ day: "Sunday", time: "7:00 PM to 8:30 PM (Bangladesh time)" }]
const timesNeeded: ClassSession[] = [{ day: "", time: "" }];

/** Every subject with live classes, in the order the dropdown shows them */
export const liveClassLevels: { name: "IGCSE" | "IAL"; subjects: LiveSubject[] }[] = [
  {
    name: "IGCSE",
    subjects: [
      { subject: "Physics" },
      { subject: "Chemistry", routine: timesNeeded },
      { subject: "Maths B" },
      { subject: "Maths A" },
      { subject: "Further Pure Maths" },
      { subject: "ICT", routine: timesNeeded },
      { subject: "Computer Science" },
    ],
  },
  {
    name: "IAL",
    subjects: [
      { subject: "Physics" },
      { subject: "Maths" },
      { subject: "Chemistry", routine: timesNeeded },
      { subject: "IT", routine: timesNeeded },
      { subject: "Computer Science", routine: timesNeeded },
      { subject: "Biology" },
    ],
  },
];
