// IGCSE Modular (2024 specifications) past papers.
// Every file link opens Pearson's own free PDF on qualifications.pearson.com; nothing is hosted here.
// Paths copied from Pearson's past paper search on 20 December 2026.
// Series that Pearson keeps locked behind a teacher login (June 2026 onwards) are left out on purpose.

const PEARSON_BASE = "https://qualifications.pearson.com/content/dam/pdf/International-GCSE/";

export type ModularSubjectKey = "mathematics-a" | "biology" | "chemistry" | "physics";

export interface ModularPaper {
  /** e.g. "Unit 1 Higher" */
  name: string;
  /** Pearson paper code, e.g. "4WM1H/01" */
  code: string;
  qp?: string;
  ms?: string;
}

export interface ModularSeries {
  series: string; // e.g. "November 2025"
  papers: ModularPaper[];
}

export interface ModularSubject {
  name: string;
  slug: ModularSubjectKey;
  code: string;
  series: ModularSeries[];
}

const file = (folder: string, name: string) => `${PEARSON_BASE}${folder}/2024/Exam-materials/${name}.pdf`;

const maths = (unit: 1 | 2, tier: "f" | "h", r: boolean, qpDate: string, msDate: string): ModularPaper => {
  const id = `4wm${unit}${tier}-01${r ? "r" : ""}`;
  return {
    name: `Unit ${unit} ${tier === "f" ? "Foundation" : "Higher"}${r ? " (R)" : ""}`,
    code: `4WM${unit}${tier.toUpperCase()}/01${r ? "R" : ""}`,
    qp: file("Mathematics-A", `${id}-que-${qpDate}`),
    ms: file("Mathematics-A", `${id}-rms-${msDate}`),
  };
};

// Sciences: Physics 4WPH, Biology 4WBI, Chemistry 4WCH; units are 1P/2P, 1B/2B, 1C/2C (R = regional paper)
const science = (
  folder: string,
  prefix: string,
  letter: string,
  unit: 1 | 2,
  r: boolean,
  qpDate: string,
  msDate?: string,
): ModularPaper => {
  const id = `${prefix.toLowerCase()}${unit}-1${letter.toLowerCase()}${r ? "r" : ""}`;
  return {
    name: `Unit ${unit}${letter}${r ? "R" : ""}`,
    code: `${prefix}${unit}/1${letter}${r ? "R" : ""}`,
    qp: file(folder, `${id}-que-${qpDate}`),
    ms: msDate ? file(folder, `${id}-rms-${msDate}`) : undefined,
  };
};

export const igcseModularSubjects: ModularSubject[] = [
  {
    name: "Mathematics A",
    slug: "mathematics-a",
    code: "4WM1/4WM2",
    series: [
      {
        series: "November 2025",
        papers: [
          maths(1, "f", false, "20251106", "20260122"),
          maths(1, "h", false, "20251106", "20260122"),
          maths(2, "f", false, "20251108", "20260122"),
          maths(2, "h", false, "20251108", "20260122"),
        ],
      },
      {
        series: "June 2025",
        papers: [
          maths(1, "f", false, "20250516", "20250821"),
          maths(1, "h", false, "20250516", "20250821"),
          maths(1, "f", true, "20250516", "20250821"),
          maths(1, "h", true, "20250516", "20250821"),
          maths(2, "f", false, "20250605", "20250821"),
          maths(2, "h", false, "20250605", "20250821"),
          maths(2, "f", true, "20250605", "20250821"),
          maths(2, "h", true, "20250605", "20250821"),
        ],
      },
    ],
  },
  {
    name: "Biology",
    slug: "biology",
    code: "4WBI1/4WBI2",
    series: [
      {
        series: "November 2025",
        papers: [
          science("Biology", "4WBI", "B", 1, false, "20251104", "20260122"),
          science("Biology", "4WBI", "B", 2, false, "20251115", "20260122"),
        ],
      },
      {
        series: "June 2025",
        papers: [
          science("Biology", "4WBI", "B", 1, false, "20250514", "20250821"),
          science("Biology", "4WBI", "B", 1, true, "20250514", "20250821"),
          science("Biology", "4WBI", "B", 2, false, "20250610", "20250821"),
          science("Biology", "4WBI", "B", 2, true, "20250610", "20250821"),
        ],
      },
    ],
  },
  {
    name: "Chemistry",
    slug: "chemistry",
    code: "4WCH1/4WCH2",
    series: [
      {
        // Pearson has published the question papers only for this series so far
        series: "November 2025",
        papers: [
          science("Chemistry", "4WCH", "C", 1, false, "20251112"),
          science("Chemistry", "4WCH", "C", 2, false, "20251118"),
        ],
      },
    ],
  },
  {
    name: "Physics",
    slug: "physics",
    code: "4WPH1/4WPH2",
    series: [
      {
        series: "November 2025",
        papers: [
          science("Physics", "4WPH", "P", 1, false, "20251114", "20260122"),
          science("Physics", "4WPH", "P", 2, false, "20251120", "20260122"),
        ],
      },
      {
        series: "June 2025",
        papers: [
          science("Physics", "4WPH", "P", 1, false, "20250523", "20250821"),
          science("Physics", "4WPH", "P", 1, true, "20250523", "20250821"),
          science("Physics", "4WPH", "P", 2, false, "20250617", "20250821"),
          science("Physics", "4WPH", "P", 2, true, "20250617", "20250821"),
        ],
      },
    ],
  },
];

export const getModularSubject = (slug?: string) => igcseModularSubjects.find((s) => s.slug === slug);
