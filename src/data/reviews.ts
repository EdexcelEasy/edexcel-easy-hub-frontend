/** Edexcel Easy on Google, where students can read every review and leave their own */
export const GOOGLE_REVIEWS_URL = "https://share.google/DQSmckNbW7JrUPPAc";

interface Review {
  name: string;
  /** Stars out of 5 */
  rating: number;
  /** Google's "2 years ago" on REVIEWS_CHECKED_ON */
  yearsAgo: number;
  /** The student's exact words */
  quote?: string;
  /** What the review says, in our words, when we don't have the exact text. Shown as a summary, never as a quote. */
  summary?: string;
  /** e.g. "IAL Physics". Leave out when the review doesn't say. */
  subject?: string;
}

const REVIEWS_CHECKED_ON = new Date("2026-12-29");
const YEAR_MS = 365.25 * 24 * 60 * 60 * 1000;

/** "2 years ago", counting on as time passes so it stays right without edits */
export const reviewAge = ({ yearsAgo }: Review) => {
  const years = yearsAgo + Math.max(0, Math.floor((Date.now() - REVIEWS_CHECKED_ON.getTime()) / YEAR_MS));
  return years === 1 ? "a year ago" : `${years} years ago`;
};

// Real Google reviews only, as sent by the owner on 2026-12-29
export const reviews: Review[] = [
  {
    name: "ABDULLAH al mahmoud",
    rating: 4,
    yearsAgo: 2,
    summary:
      "Praises the IAL Physics teaching, quality of notes and diagrams, recorded meetings for revisiting lessons, and clear, easy-to-follow explanations.",
    subject: "IAL Physics",
  },
  {
    name: "aysha",
    rating: 5,
    yearsAgo: 2,
    summary:
      "Praises Ms. Mohima's detailed explanations, openness to questions, detailed notes, topic-wise worksheets and past papers, organisation, worksheet feedback and end-of-topic tests.",
  },
  {
    name: "Sabeen Shoaib",
    rating: 4,
    yearsAgo: 1,
    quote:
      "She is a very good teacher for computer science and helped & motivated me alot in doing the past papers. Explained me very good when i am stuck somewhere. 🙂",
    subject: "Computer Science",
  },
  {
    name: "Karl Merin",
    rating: 5,
    yearsAgo: 2,
    quote:
      "Good class with clear explanations and practical insights. The tutor knows their stuff and makes the material easy to understand. Recommended for anyone looking to learn effectively.",
  },
  {
    name: "Shahnaz Muzammil",
    rating: 5,
    yearsAgo: 2,
    quote: "I really think these amazing classes are very very useful, helpful.",
  },
  {
    name: "AFFAN FATIN",
    rating: 5,
    yearsAgo: 2,
  },
];
