// Exam series and papers listed on the past paper pages. Kept in one place so the pages,
// the per-paper titles and the sitemap all use the same lists. No React imports here: vite.config.ts uses it too.

// ---------- IGCSE ----------

export const igcseSubjectNames: Record<string, string> = {
  physics: "Physics",
  chemistry: "Chemistry",
  "mathematics-b": "Mathematics B",
  "mathematics-a": "Mathematics A",
  "further-pure-mathematics": "Further Pure Mathematics",
  biology: "Biology",
  "human-biology": "Human Biology",
  ict: "ICT",
  "computer-science": "Computer Science",
};

const defaultPaperYears = [
  "2025 - Nov",
  "2025 - June",
  "2024 - Nov",
  "2024 - June",
  "2023 - Nov",
  "2023 - June",
  "2023 - Jan",
  "2022 - Jun",
  "2022 - Jan",
  "2021 - Nov",
  "2021 - Jun",
  "2021 - Jan",
  "2020 - Nov",
  "2020 - Jan",
  "2019 - Jun",
  "2019 - Jun R",
];

// Physics has R-papers integrated into the list
const physicsPaperYears = [
  "2025 - Nov",
  "2025 - June",
  "2025 - Jun R",
  "2024 - Nov",
  "2024 - June",
  "2024 - June R",
  "2023 - Nov",
  "2023 - June",
  "2023 - Jun R",
  "2023 - Jan",
  "2023 - Jan R",
  "2022 - Jun",
  "2022 - Jun R",
  "2022 - Jan",
  "2022 - Jan R",
  "2021 - Nov",
  "2021 - Jun",
  "2021 - Jan",
  "2021 - Jan R",
  "2020 - Nov",
  "2020 - Nov R",
  "2020 - Jan",
  "2020 - Jan R",
  "2019 - Jun",
  "2019 - Jun R",
];

// Mathematics B has R-papers integrated into the list
const mathematicsBPaperYears = [
  "2025 - Nov",
  "2025 - June",
  "2025 - Jun R",
  "2024 - Nov",
  "2024 - June",
  "2024 - June R",
  "2023 - Nov",
  "2023 - June",
  "2023 - Jun R",
  "2023 - Jan",
  "2023 - Jan R",
  "2022 - Jun",
  "2022 - Jun R",
  "2022 - Jan",
  "2022 - Jan R",
  "2021 - Nov",
  "2021 - Jun",
  "2021 - Jan",
  "2021 - Jan R",
  "2020 - Nov",
  "2020 - Nov R",
  "2019 - Jun",
  "2019 - Jun R",
];

// Mathematics A has R-papers integrated into the list
const mathematicsAPaperYears = [
  "2025 - Nov",
  "2025 - June",
  "2025 - Jun R",
  "2024 - Nov",
  "2024 - June",
  "2024 - June R",
  "2023 - Nov",
  "2023 - June",
  "2023 - Jun R",
  "2023 - Jan",
  "2023 - Jan R",
  "2022 - Jun",
  "2022 - Jun R",
  "2022 - Jan",
  "2022 - Jan R",
  "2021 - Nov",
  "2021 - Jun",
  "2021 - Jan",
  "2021 - Jan R",
  "2020 - Nov",
  "2020 - Nov R",
  "2020 - Jan",
  "2020 - Jan R",
  "2019 - Jun",
  "2019 - Jun R",
  "2019 - Jan",
  "2019 - Jan R",
];

// Further Pure Mathematics has R-papers integrated into the list
const furtherPureMathematicsPaperYears = [
  "2025 - Nov",
  "2025 - June",
  "2025 - Jun R",
  "2024 - Nov",
  "2024 - June",
  "2024 - June R",
  "2023 - Nov",
  "2023 - June",
  "2023 - Jun R",
  "2023 - Jan",
  "2023 - Jan R",
  "2022 - Jun",
  "2022 - Jun R",
  "2022 - Jan",
  "2022 - Jan R",
  "2021 - Nov",
  "2021 - Jun",
  "2020 - Nov",
  "2020 - Nov R",
  "2020 - Jan",
  "2020 - Jan R",
  "2019 - Jun",
  "2019 - Jun R",
];

const ictPaperYears = [
  "2025 - Nov",
  "2025 - June",
  "2024 - Jun",
  "2024 - Nov",
  "2023 - Nov",
  "2023 - Jun",
  "2022 - Jun",
  "2021 - Nov",
  "2021 - Jun",
  "2020 - Nov",
  "2019 - Jun",
];

const computerSciencePaperYears = [
  "2025 - June",
  "2024 - Jun",
  "2023 - Jun",
  "2022 - Jun",
  "2021 - Nov",
  "2021 - Jun",
  "2020 - Nov",
  "2019 - Jun",
];

const humanBiologyPaperYears = [
  "2025 - Nov",
  "2025 - June",
  "2025 - Jun R",
  "2024 - Nov",
  "2024 - June",
  "2024 - June R",
  "2023 - Nov",
  "2023 - June",
  "2023 - Jun R",
  "2023 - Jan",
  "2022 - Jun",
  "2022 - Jun R",
  "2022 - Jan",
  "2021 - Nov",
  "2021 - Jun",
  "2020 - Nov",
  "2020 - Nov R",
  "2020 - Jan",
  "2019 - Jun",
  "2019 - Jun R",
];

// Pearson codes shown in past paper titles, since students often search by code
export const IGCSE_CODES: Record<string, string> = {
  physics: "4PH1",
  chemistry: "4CH1",
  biology: "4BI1",
  "human-biology": "4HB1",
  ict: "4IT1",
  "computer-science": "4CP0",
  "mathematics-a": "4MA1",
  "mathematics-b": "4MB1",
  "further-pure-mathematics": "4PM1",
};

export const igcsePapers = ["Paper 1", "Paper 2"];

export const getIgcsePaperYears = (subject: string | undefined) => {
  // Chemistry and Biology have the same series as Physics, R papers included
  if (subject === "physics" || subject === "chemistry" || subject === "biology") return physicsPaperYears;
  if (subject === "mathematics-b") return mathematicsBPaperYears;
  if (subject === "mathematics-a") return mathematicsAPaperYears;
  if (subject === "further-pure-mathematics") return furtherPureMathematicsPaperYears;
  if (subject === "ict") return ictPaperYears;
  if (subject === "computer-science") return computerSciencePaperYears;
  if (subject === "human-biology") return humanBiologyPaperYears;
  return defaultPaperYears;
};

// ---------- IAL ----------

export const ialSubjectNames: Record<string, string> = {
  "physics": "Physics",
  "mathematics": "Mathematics",
  "biology": "Biology",
  "information-technology": "Information Technology",
  "computer-science": "Computer Science",
};

const ialDefaultYears = [
  "2025 - Nov",
  "2025 - June",
  "2024 - Nov",
  "2024 - June",
  "2023 - Nov",
  "2023 - June",
  "2022 - Jun",
  "2021 - Nov",
  "2021 - Jun",
  "2020 - Nov",
  "2019 - Jun",
];

const ialPhysicsYears = [
  "October 2025",
  "June 2025",
  "January 2025",
  "October 2024",
  "June 2024",
  "January 2024",
  "October 2023",
  "June 2023",
  "January 2023",
  "October 2022",
  "June 2022",
  "January 2022",
  "October 2021",
  "June 2021",
  "January 2021",
  "October 2020",
  "January 2020",
  "October 2019",
  "June 2019",
  "January 2019",
];

const ialMathsYears = [
  "October 2025",
  "June 2025",
  "January 2025",
  "October 2024",
  "June 2024",
  "January 2024",
  "October 2023",
  "June 2023",
  "January 2023",
  "October 2022",
  "June 2022",
  "January 2022",
  "October 2021",
  "June 2021",
  "January 2021",
  "October 2020",
  "January 2020",
  "October 2019",
  "June 2019",
  "January 2019",
];

const ialBiologyYears = [
  "October 2025",
  "June 2025",
  "January 2025",
  "October 2024",
  "June 2024",
  "January 2024",
  "October 2023",
  "June 2023",
  "January 2023",
  "October 2022",
  "June 2022",
  "January 2022",
  "October 2021",
  "June 2021",
  "January 2021",
  "October 2020",
  "January 2020",
  "October 2019",
  "June 2019",
  "January 2019",
];

const ialItYears = [
  "June 2025",
  "June 2024",
  "June 2023",
  "June 2022",
  "October 2021",
  "June 2021",
  "October 2020",
  "June 2019",
];

// Pearson's official sample paper, for subjects whose first exams haven't happened yet
export const SAMPLE_SERIES = "Sample Paper";

// IAL Computer Science is new: first exams are in June 2027 (Units 1 and 2) and June 2028 (Units 3 and 4).
// Add each exam series here once Pearson publishes it.
const ialComputerScienceYears = [SAMPLE_SERIES];

export const getIalYears = (subject: string) => {
  if (subject === "physics") {
    return ialPhysicsYears;
  }
  if (subject === "mathematics") {
    return ialMathsYears;
  }
  if (subject === "biology") {
    return ialBiologyYears;
  }
  if (subject === "information-technology") {
    return ialItYears;
  }
  if (subject === "computer-science") {
    return ialComputerScienceYears;
  }
  return ialDefaultYears;
};

export const getIalUnits = (subject: string) => {
  if (subject === "physics" || subject === "biology") {
    return [
      { name: "Unit 1", id: "unit-1" },
      { name: "Unit 2", id: "unit-2" },
      { name: "Unit 3", id: "unit-3" },
      { name: "Unit 4", id: "unit-4" },
      { name: "Unit 5", id: "unit-5" },
      { name: "Unit 6", id: "unit-6" },
    ];
  }
  if (subject === "mathematics") {
    return [
      { name: "P1", id: "p1" },
      { name: "P2", id: "p2" },
      { name: "P3", id: "p3" },
      { name: "P4", id: "p4" },
      { name: "M1", id: "m1" },
      { name: "S1", id: "s1" },
    ];
  }
  if (subject === "information-technology" || subject === "computer-science") {
    return [
      { name: "Unit 1", id: "unit-1" },
      { name: "Unit 2", id: "unit-2" },
      { name: "Unit 3", id: "unit-3" },
      { name: "Unit 4", id: "unit-4" },
    ];
  }
  return [];
};

// ---------- Paper keys ----------

// Map year strings to folder names, e.g. "2024 - June R" -> "2024-jun-r", "2025 - Nov" -> "2025-nov", "October 2025" -> "2025-oct"
export const getYearFolder = (year: string): string | undefined => {
  const normalized = year.toLowerCase().trim();
  if (normalized === SAMPLE_SERIES.toLowerCase()) return "sample";
  const yearMatch = normalized.match(/\b(20\d{2})\b/);
  const monthMatch = normalized.match(/\b(jan|jun|oct|nov)/);
  if (!yearMatch || !monthMatch) return undefined;
  const isRPaper = /\br$/.test(normalized);
  return `${yearMatch[1]}-${monthMatch[1]}${isRPaper ? "-r" : ""}`;
};

// Map paper names to file prefixes
export const getPaperPrefix = (paper: string, curriculum = ""): string => {
  const normalized = paper.toLowerCase().trim();
  if (curriculum === "ial") {
    // IAL units: "Unit 1" -> unit1, Maths "P1" -> p1, "M1" -> m1, "S1" -> s1
    const unit = normalized.match(/^unit\s*(\d)$/);
    if (unit) return `unit${unit[1]}`;
    if (/^[pms]\d$/.test(normalized)) return normalized;
    return "";
  }
  if (normalized.includes("paper 1") || normalized.includes("p1") || normalized === "unit 1") {
    return "paper1";
  }
  if (normalized.includes("paper 2") || normalized.includes("p2") || normalized === "unit 2") {
    return "paper2";
  }
  // Add more mappings for other papers/units
  return "";
};


/** "2025 - Nov" -> "November 2025", "2024 - June R" -> "June 2024 (R paper)", "October 2025" stays */
export const formatSeries = (series: string): string => {
  const s = series.trim();
  const year = s.match(/\b(20\d{2})\b/)?.[1] || "";
  const monthKey = s.toLowerCase().match(/\b(jan|jun|oct|nov)/)?.[1];
  const months: Record<string, string> = { jan: "January", jun: "June", oct: "October", nov: "November" };
  const isR = /\sr$/i.test(s);
  if (!year || !monthKey) return s;
  return `${months[monthKey]} ${year}${isR ? " (R paper)" : ""}`;
};

/** A past paper page's address. All lowercase, because Netlify redirects any other spelling to it. */
export const paperPath = (curriculum: string, subject: string, paper: string, series: string) =>
  `/${curriculum}/${subject}/${encodeURIComponent(paper.toLowerCase())}/${encodeURIComponent(series.toLowerCase())}`;

/** The proper names for the paper and series in an address: "paper 1", "2025 - nov" -> "Paper 1", "2025 - Nov" */
export const resolvePaper = (curriculum: string, subject: string, paper: string, series: string) => {
  const find = (names: string[], value: string) =>
    names.find((name) => name.toLowerCase() === value.trim().toLowerCase()) || value;
  const isIgcse = curriculum === "igcse";
  return {
    paper: find(isIgcse ? igcsePapers : getIalUnits(subject).map((unit) => unit.name), paper),
    series: find(isIgcse ? getIgcsePaperYears(subject) : getIalYears(subject), series),
  };
};
