export interface Review {
  /** The name of one of reviewSubjects below */
  subject: string;
  /** The student's own words */
  text: string;
  /** Name as the student agreed to show it, e.g. "Ayesha R." */
  name: string;
  /** e.g. "IGCSE student" or "IAL student" */
  level: string;
  /** Stars out of 5, only if the student gave a rating */
  rating?: number;
}

/** Edexcel Easy on Google, where students can read every review and leave their own */
export const GOOGLE_REVIEWS_URL = "https://share.google/DQSmckNbW7JrUPPAc";

// The same split as the Contact page: who answers for which subject
const MOHIMA = "8801842900265";
const MRIMMOAEE = "8801953303300";

/**
 * Subjects in the order the carousel shows them. `headline` and `expect` are Edexcel Easy's own words,
 * shown until the subject has a student review. They must never read like a student's quote.
 */
export const reviewSubjects: { name: string; headline: string; expect: string; whatsapp: string }[] = [
  {
    name: "Physics",
    headline: "See the ideas behind the equations",
    expect: "Take forces, electricity, waves and radioactivity one topic at a time, then test yourself on real past papers.",
    whatsapp: MOHIMA,
  },
  {
    name: "Maths",
    headline: "Practise until the method feels natural",
    expect: "From IGCSE Maths A, Maths B and Further Pure to IAL Pure 1 to 4: learn the method, then use it on exam questions.",
    whatsapp: MOHIMA,
  },
  {
    name: "Chemistry",
    headline: "Connect every reaction to a reason",
    expect: "Bonding, energetics, rates and organic chemistry, broken into topics you can take one step at a time.",
    whatsapp: MRIMMOAEE,
  },
  {
    name: "Biology",
    headline: "Turn long chapters into clear topics",
    expect: "Cells, inheritance, ecology and the human body, organised so you always know what to revise next.",
    whatsapp: MOHIMA,
  },
  {
    name: "ICT and IT",
    headline: "Learn it, then do it on a computer",
    expect: "Cover the theory for your written papers and build the software skills you need for the practical exams.",
    whatsapp: MRIMMOAEE,
  },
  {
    name: "Computer Science",
    headline: "Think it through, then code it",
    expect: "Practise problem solving and programming, and see how data, computers and networks fit together.",
    whatsapp: MRIMMOAEE,
  },
];

// Real student reviews only. Each one added here gets its own card in the home page carousel.
// A subject without one shows its "What to expect" text and invites students to send theirs.
export const reviews: Review[] = [];
