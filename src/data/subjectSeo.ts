import { SITE_NAME, SITE_URL, type SeoOptions } from "../lib/seo-config";

type Curriculum = "igcse" | "ial";

interface SubjectSeoInfo {
  name: string;
  /** Pearson specification code, where known */
  code?: string;
  summary: string;
  keywords: string[];
}

const igcseSubjects: Record<string, SubjectSeoInfo> = {
  physics: {
    name: "Physics",
    code: "4PH1",
    summary: "forces and motion, electricity, waves, energy resources and transfers, solids, liquids and gases, magnetism and electromagnetism, radioactivity and particles, and astrophysics",
    keywords: ["IGCSE Physics", "Edexcel IGCSE Physics 4PH1", "IGCSE Physics specification", "IGCSE Physics past papers"],
  },
  chemistry: {
    name: "Chemistry",
    code: "4CH1",
    summary: "principles of chemistry, inorganic chemistry, physical chemistry and organic chemistry",
    keywords: ["IGCSE Chemistry", "Edexcel IGCSE Chemistry 4CH1", "IGCSE Chemistry specification", "IGCSE Chemistry past papers"],
  },
  biology: {
    name: "Biology",
    code: "4BI1",
    summary: "the variety of living organisms, structure and functions, reproduction and inheritance, ecology and the environment, and use of biological resources",
    keywords: ["IGCSE Biology", "Edexcel IGCSE Biology 4BI1", "IGCSE Biology specification", "IGCSE Biology past papers"],
  },
  "human-biology": {
    name: "Human Biology",
    code: "4HB1",
    summary: "cells and tissues, biological molecules, bones, muscles and joints, coordination, nutrition, respiration, gas exchange, internal transport, homeostasis, reproduction and disease",
    keywords: ["IGCSE Human Biology", "Edexcel IGCSE Human Biology 4HB1", "IGCSE Human Biology specification"],
  },
  ict: {
    name: "ICT",
    code: "4IT1",
    summary: "digital devices, connectivity, operating online, online goods and services, applying ICT and software skills",
    keywords: ["IGCSE ICT", "Edexcel IGCSE ICT 4IT1", "IGCSE ICT specification", "IGCSE ICT past papers", "IGCSE ICT data files"],
  },
  "computer-science": {
    name: "Computer Science",
    code: "4CP0",
    summary: "problem solving, programming, data, computers, communication and the internet, and the bigger picture",
    keywords: ["IGCSE Computer Science", "Edexcel IGCSE Computer Science 4CP0", "IGCSE Computer Science specification"],
  },
  "mathematics-a": {
    name: "Mathematics A",
    code: "4MA1",
    summary: "numbers, equations, formulae and identities, sequences, functions and graphs, geometry and trigonometry, vectors, and statistics and probability",
    keywords: ["IGCSE Maths A", "Edexcel IGCSE Mathematics A 4MA1", "IGCSE Maths A specification", "IGCSE Maths past papers"],
  },
  "mathematics-b": {
    name: "Mathematics B",
    code: "4MB1",
    summary: "number, sets, algebra, functions, matrices, geometry, mensuration, vectors, trigonometry and statistics",
    keywords: ["IGCSE Maths B", "Edexcel IGCSE Mathematics B 4MB1", "IGCSE Maths B specification"],
  },
  "further-pure-mathematics": {
    name: "Further Pure Mathematics",
    code: "4PM1",
    summary: "logarithms and indices, quadratic functions, identities and inequalities, graphs, series, the binomial series, vectors, coordinates, calculus and trigonometry",
    keywords: ["IGCSE Further Pure Maths", "Edexcel IGCSE Further Pure Mathematics 4PM1", "IGCSE FPM specification"],
  },
};

const ialSubjects: Record<string, SubjectSeoInfo> = {
  physics: {
    name: "Physics",
    summary: "mechanics and materials, waves and electricity, further mechanics, fields and particles, thermodynamics, radiation, oscillations and cosmology, and practical skills",
    keywords: ["IAL Physics", "Edexcel International A Level Physics", "IAL Physics specification", "IAL Physics units"],
  },
  chemistry: {
    name: "Chemistry",
    summary: "structure and bonding, energetics, group chemistry, rates, equilibria, organic chemistry, transition metals and practical skills",
    keywords: ["IAL Chemistry", "Edexcel International A Level Chemistry", "IAL Chemistry specification", "IAL Chemistry units"],
  },
  biology: {
    name: "Biology",
    summary: "molecules, diet, transport and health, cells and biodiversity, energy, microbiology and immunity, respiration, coordination, gene technology and practical skills",
    keywords: ["IAL Biology", "Edexcel International A Level Biology", "IAL Biology specification", "IAL Biology units"],
  },
  mathematics: {
    name: "Mathematics",
    summary: "Pure Mathematics P1 to P4, Statistics and Mechanics units",
    keywords: ["IAL Maths", "Edexcel International A Level Mathematics", "IAL Maths specification", "IAL Pure Mathematics"],
  },
  "further-mathematics": {
    name: "Further Mathematics",
    summary: "further pure mathematics with optional mechanics, statistics and decision mathematics units",
    keywords: ["IAL Further Maths", "Edexcel International A Level Further Mathematics", "IAL Further Maths specification"],
  },
  "information-technology": {
    name: "Information Technology",
    summary: "four units (WIT11 to WIT14), with two written exams and two practical exams on a computer",
    keywords: ["IAL IT", "IAL Information Technology", "Edexcel International A Level Information Technology", "IAL IT specification"],
  },
  "computer-science": {
    name: "Computer Science",
    summary: "principles of computer science and practical programming and problem solving, across four units",
    keywords: ["IAL Computer Science", "Edexcel International A Level Computer Science", "IAL Computer Science specification"],
  },
};

const curriculumLabel: Record<Curriculum, string> = {
  igcse: "IGCSE",
  ial: "IAL",
};

const curriculumFullName: Record<Curriculum, string> = {
  igcse: "Pearson Edexcel International GCSE (9–1)",
  ial: "Pearson Edexcel International Advanced Level",
};

const listPath: Record<Curriculum, string> = {
  igcse: "/igcse-subjects",
  ial: "/ial-subjects",
};

export const getSubjectSeo = (curriculum: Curriculum, slug: string | undefined): SeoOptions | null => {
  if (!slug) return null;
  const info = (curriculum === "igcse" ? igcseSubjects : ialSubjects)[slug];
  if (!info) return null;

  const label = curriculumLabel[curriculum];
  const path = `/${curriculum}/${slug}`;
  const codePart = info.code ? ` (${info.code})` : "";
  const title = `Edexcel ${label} ${info.name}${codePart} Specification & Topics | ${SITE_NAME}`;
  const description = `Full Edexcel ${label} ${info.name}${codePart} specification broken down by topic: ${info.summary}. Download the official Pearson specification for free.`;

  return {
    title,
    description,
    path,
    keywords: [...info.keywords, "Edexcel", "Pearson Edexcel", SITE_NAME],
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Course",
        name: `Edexcel ${label} ${info.name}`,
        description,
        url: `${SITE_URL}${path}`,
        ...(info.code ? { courseCode: info.code } : {}),
        educationalLevel: curriculumFullName[curriculum],
        about: info.name,
        inLanguage: "en",
        provider: {
          "@type": "Organization",
          name: SITE_NAME,
          url: SITE_URL,
        },
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: `${label} Subjects`, item: `${SITE_URL}${listPath[curriculum]}` },
          { "@type": "ListItem", position: 3, name: info.name, item: `${SITE_URL}${path}` },
        ],
      },
    ],
  };
};

export const subjectSlugs = {
  igcse: Object.keys(igcseSubjects),
  ial: Object.keys(ialSubjects),
};
