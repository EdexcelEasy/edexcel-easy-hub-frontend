export interface Review {
  /** One of reviewSubjects below */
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

/** Subjects in the order the carousel shows them */
export const reviewSubjects = ["Physics", "Maths", "Chemistry", "Biology", "ICT and IT", "Computer Science"];

// Real student reviews only. Each one added here gets its own card in the home page carousel.
// A subject without one shows a "coming soon" card that invites students to send theirs.
export const reviews: Review[] = [];
