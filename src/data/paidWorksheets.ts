// Paid worksheets sold by Edexcel Easy (the site's own products, not Pearson files).
// Key format: "curriculum/subject/unit". Each one is shown in its own section on its unit's
// worksheet page (book-cover card), or on the Predicted papers page if it is a predicted paper,
// and has its own page at /worksheets/<curriculum>/<subject>/unit/<unit>/<slug>.

export interface PaidWorksheet {
  slug: string;
  /** List it on the Predicted papers page instead of the Worksheets pages */
  isPredictedPaper?: boolean;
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
  /**
   * Draw the cover as a white exam-paper front page (in the Edexcel paper style, with the
   * Edexcel Easy name, never Pearson's logo) instead of the blue asterisk cover.
   */
  examCover?: {
    /** e.g. "International Advanced Level" */
    level: string;
    /** e.g. "Information Technology" */
    subject: string;
    /** e.g. "Unit 1" */
    unit: string;
    /** Paper code it is modelled on, e.g. "WIT11" */
    paperRef: string;
  };
  whatYouGet: string[];
  /** Price shown on the card badge and beside "Click to buy", e.g. "$10 USD". Leave out to show none. */
  price?: string;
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
  // Added 21 Dec 2026. Cover drawn in code (user: "create a cover image following edexcel brand style"). Price $10 USD (user, 21 Dec). Contents still to confirm.
  "ial/information-technology/1": [
    {
      slug: "predicted-paper",
      isPredictedPaper: true,
      seoTitle: "IAL IT Unit 1 Predicted Paper (WIT11)",
      ogImage: "/og/ial-it-unit-1-predicted-paper.png",
      eyebrow: "Pearson Edexcel IAL · Information Technology · WIT11",
      headingLine1: "Unit 1",
      headingHighlight: "Predicted",
      headingRest: "Paper",
      intro:
        "A full predicted paper for IAL Information Technology Unit 1, written in the style of the real exam so you can practise under exam conditions before the day.",
      coverFacts: "Full predicted paper · Edexcel Easy",
      examCover: {
        level: "International Advanced Level",
        subject: "Information Technology",
        unit: "Unit 1",
        paperRef: "WIT11",
      },
      whatYouGet: [
        "A full predicted Unit 1 paper in the style of the real exam",
        "Questions across hardware, networks, IT systems and data",
      ],
      price: "$10 USD",
      buyMessage: "Hi, I want to buy the IAL IT Unit 1 Predicted Paper.",
    },
  ],
};

export const getPaidWorksheets = (curriculum?: string, subject?: string, unit?: string) =>
  paidWorksheets[`${curriculum}/${subject}/${unit}`] || [];

/** The unit's worksheets without predicted papers, for its worksheet page */
export const getUnitWorksheets = (curriculum?: string, subject?: string, unit?: string) =>
  getPaidWorksheets(curriculum, subject, unit).filter((ws) => !ws.isPredictedPaper);

export const getPaidWorksheet = (
  curriculum?: string,
  subject?: string,
  unit?: string,
  slug?: string,
) => getPaidWorksheets(curriculum, subject, unit).find((w) => w.slug === slug);

/** Course level names, shown on the Worksheets page */
export const CURRICULUM_LABELS: Record<string, string> = { igcse: "IGCSE", ial: "IAL" };

/** Subject names, shown on the Worksheets page. Add one here when a worksheet for a new subject is added. */
export const SUBJECT_LABELS: Record<string, string> = {
  physics: "Physics",
  chemistry: "Chemistry",
  biology: "Biology",
  "human-biology": "Human Biology",
  mathematics: "Mathematics",
  "mathematics-a": "Mathematics A",
  "mathematics-b": "Mathematics B",
  "further-mathematics": "Further Mathematics",
  "further-pure-mathematics": "Further Pure Mathematics",
  ict: "ICT",
  "information-technology": "Information Technology",
  "computer-science": "Computer Science",
};

const titleCase = (slug: string) => slug.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");

export interface PaidWorksheetEntry {
  curriculum: string;
  subject: string;
  unit: string;
  /** Its own page, e.g. /worksheets/ial/physics/unit/1/asterisk-questions */
  path: string;
  /** Full name, e.g. "Unit 1 Asterisk Questions" */
  name: string;
  ws: PaidWorksheet;
}

/** Every paid worksheet and predicted paper, in the order of the list above. */
export const getAllPaidWorksheets = (): PaidWorksheetEntry[] =>
  Object.entries(paidWorksheets).flatMap(([key, list]) => {
    const [curriculum, subject, unit] = key.split("/");
    return list.map((ws) => ({
      curriculum,
      subject,
      unit,
      path: `/worksheets/${curriculum}/${subject}/unit/${unit}/${ws.slug}`,
      name: `${ws.headingLine1} ${ws.headingHighlight} ${ws.headingRest}`,
      ws,
    }));
  });

/** Level and subject of a worksheet, e.g. "IAL Information Technology" */
export const subjectLabelOf = ({ curriculum, subject }: PaidWorksheetEntry) =>
  `${CURRICULUM_LABELS[curriculum] || curriculum.toUpperCase()} ${SUBJECT_LABELS[subject] || titleCase(subject)}`;

export const getPredictedPapers = (): PaidWorksheetEntry[] =>
  getAllPaidWorksheets().filter((entry) => entry.ws.isPredictedPaper);

/** Every paid worksheet except the predicted papers, for the Worksheets page */
export const getListedWorksheets = (): PaidWorksheetEntry[] =>
  getAllPaidWorksheets().filter((entry) => !entry.ws.isPredictedPaper);

export interface PaidWorksheetGroup {
  /** Anchor id on the Worksheets page, e.g. "ial-physics" */
  id: string;
  curriculum: string;
  subject: string;
  /** e.g. "IAL" */
  levelLabel: string;
  /** e.g. "Physics" */
  subjectLabel: string;
  worksheets: PaidWorksheetEntry[];
}

/** Worksheets grouped by level and subject (IAL Physics, IGCSE Chemistry...). Subjects with none are left out. */
export const getPaidWorksheetGroups = (): PaidWorksheetGroup[] => {
  const groups: PaidWorksheetGroup[] = [];
  for (const entry of getListedWorksheets()) {
    const id = `${entry.curriculum}-${entry.subject}`;
    let group = groups.find((g) => g.id === id);
    if (!group) {
      group = {
        id,
        curriculum: entry.curriculum,
        subject: entry.subject,
        levelLabel: CURRICULUM_LABELS[entry.curriculum] || entry.curriculum.toUpperCase(),
        subjectLabel: SUBJECT_LABELS[entry.subject] || titleCase(entry.subject),
        worksheets: [],
      };
      groups.push(group);
    }
    group.worksheets.push(entry);
  }
  return groups;
};

/** Paths of every paid worksheet page, for the build step (own HTML file + sitemap). */
export const getPaidWorksheetPaths = (): string[] => getAllPaidWorksheets().map((e) => e.path);
