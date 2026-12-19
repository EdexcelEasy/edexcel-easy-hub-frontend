// Paid worksheets sold by Edexcel Easy (the site's own products, not Pearson files).
// Key format: "curriculum/subject/unit". Each one is shown in its own section on its unit's
// worksheet page (book-cover card) and has its own page at
// /worksheets/<curriculum>/<subject>/unit/<unit>/<slug>.

export interface PaidWorksheet {
  slug: string;
  /** Standard numbered worksheet cards (1, 2, 3) to hide on this unit's page while this one is shown */
  hidesWorksheets?: number[];
  /** Browser tab and search title (site name is added after it) */
  seoTitle: string;
  /** Link preview image (Facebook, WhatsApp), a file in public/ */
  ogImage: string;
  /** Small label above the heading, e.g. "Pearson Edexcel IAL · Physics · WPH11" */
  eyebrow: string;
  /** Heading, shown on two lines: first line, then highlight word + rest */
  headingLine1: string;
  headingHighlight: string;
  headingRest: string;
  intro: string;
  /** Short line at the bottom of the cover card */
  coverFacts: string;
  whatYouGet: string[];
  /** Ready message that opens in WhatsApp when "Click to buy" is pressed */
  buyMessage: string;
}

/** The site's WhatsApp number (same as the chat button, Buy Courses and Pricing pages), international format without + */
export const WHATSAPP_NUMBER = "8801842900265";

/** WhatsApp link that opens a chat with the site's number and a ready message. */
export const whatsappBuyUrl = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const paidWorksheets: Record<string, PaidWorksheet[]> = {
  "ial/physics/1": [
    {
      slug: "asterisk-questions",
      // Worksheets 1-3 are off this unit's page for now (user, 19 Dec 2026); remove numbers here to bring them back
      hidesWorksheets: [1, 2, 3],
      seoTitle: "IAL Physics Unit 1 Asterisk Questions (WPH11)",
      ogImage: "/og/ial-physics-unit-1-asterisk-questions.png",
      eyebrow: "Pearson Edexcel IAL · Physics · WPH11",
      headingLine1: "Unit 1",
      headingHighlight: "Asterisk",
      headingRest: "Questions",
      intro:
        "Every 6-mark extended-response question from the Mechanics and Materials past papers, with space to write your answer and the mark scheme points underneath each one.",
      coverFacts: "24 questions · 2019–2026 · 6 marks each",
      whatYouGet: [
        "All 24 asterisk questions, 2019 to 2026",
        "Space to write your answer under each question",
        "Mark scheme points underneath each one",
        "Full video for all 24 question solutions",
      ],
      buyMessage: "Hi, I want to buy the IAL Physics Unit 1 Asterisk Questions worksheet.",
    },
  ],
};

export const getPaidWorksheets = (curriculum?: string, subject?: string, unit?: string) =>
  paidWorksheets[`${curriculum}/${subject}/${unit}`] || [];

export const getPaidWorksheet = (
  curriculum?: string,
  subject?: string,
  unit?: string,
  slug?: string,
) => getPaidWorksheets(curriculum, subject, unit).find((w) => w.slug === slug);

/** Paths of every paid worksheet page, for the build step (own HTML file + sitemap). */
export const getPaidWorksheetPaths = (): string[] =>
  Object.entries(paidWorksheets).flatMap(([key, list]) => {
    const [curriculum, subject, unit] = key.split("/");
    return list.map((w) => `/worksheets/${curriculum}/${subject}/unit/${unit}/${w.slug}`);
  });
