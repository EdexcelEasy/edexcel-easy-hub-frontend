// IGCSE Modular (2024 specs) past papers live on Pearson's own past-papers search.
// We only link to Pearson; no Pearson files are copied or hosted here.
const PEARSON_PAST_PAPERS = "https://qualifications.pearson.com/en/support/support-topics/exams/past-papers.html";

const pearsonModularUrl = (subject: string, specCode: string) =>
  `${PEARSON_PAST_PAPERS}?Qualification-Family=International-GCSE&Qualification-Subject=${encodeURIComponent(subject)}&Status=Pearson-UK:Status%2FLive&Specification-Code=Pearson-UK:Specification-Code%2F${specCode}`;

export type ModularSubjectKey = "mathematics-a" | "biology" | "chemistry" | "physics";

export const igcseModularSubjects: { name: string; slug: ModularSubjectKey; url: string }[] = [
  { name: "Mathematics A", slug: "mathematics-a", url: pearsonModularUrl("Mathematics A (2024) Modular", "igcse24-maths-a-mod") },
  { name: "Biology", slug: "biology", url: pearsonModularUrl("Biology (Modular)", "igcse24-biology-mod") },
  { name: "Chemistry", slug: "chemistry", url: pearsonModularUrl("Chemistry (Modular)", "igcse24-chemistry-mod") },
  { name: "Physics", slug: "physics", url: pearsonModularUrl("Physics (Modular)", "igcse24-physics-mod") },
];
