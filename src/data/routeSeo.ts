// Page titles, descriptions and structured data for every route on the site.
// Used in the browser (components/RouteSeo.tsx) and at build time (vite.config.ts writes each page's
// HTML head and the sitemap from it), so search engines see the right details without running JavaScript.
// Relative imports only, because vite.config.ts loads this file outside the app.

import { breadcrumbJsonLd, SITE_NAME, SITE_URL, type Crumb, type SeoOptions } from "../lib/seo-config";
import { getSubjectSeo, subjectSlugs } from "./subjectSeo";
import { blogPosts } from "./blogPosts";
import { getPearsonPaperLinks } from "./pearsonPapers";
import { FREE_LESSONS, getCoursePath, getRecordedCourse, recordedCourses } from "./recordedCourses";
import { getListedWorksheets, getPaidWorksheet, getPaidWorksheetPaths, groupBySubject } from "./paidWorksheets";
import { getModularSubject, igcseModularSubjects } from "./modularPastPapers";
import {
  getIalUnits,
  getIalYears,
  getIgcsePaperYears,
  getPaperPrefix,
  getYearFolder,
  ialSubjectNames,
  igcsePapers,
  formatSeries,
  IGCSE_CODES,
  igcseSubjectNames,
} from "./pastPaperSeries";

type Curriculum = "igcse" | "ial";

const LABEL: Record<Curriculum, string> = { igcse: "IGCSE", ial: "IAL" };
const FULL_NAME: Record<Curriculum, string> = {
  igcse: "Pearson Edexcel International GCSE (9–1)",
  ial: "Pearson Edexcel International Advanced Level",
};

const IAL_UNIT_CODES: Record<string, string> = {
  physics: "WPH11–WPH16",
  biology: "WBI11–WBI16",
  mathematics: "WMA11–WMA14, WME01, WST01",
  "information-technology": "WIT11–WIT14",
  "computer-science": "WCP01–WCP04",
};

// Extra words for the subjects students search for most (IT, Computer Science, ICT, Physics and Maths)
const IGCSE_PAPER_EXTRAS: Record<string, { files: string; keywords: string[] }> = {
  ict: {
    files: "question papers, mark schemes and Paper 2 practical data files",
    keywords: ["IGCSE ICT past papers", "4IT1 past papers", "IGCSE ICT data files", "IGCSE ICT Paper 2 data files", "IGCSE ICT mark schemes"],
  },
  "computer-science": {
    files: "question papers, mark schemes and examiner reports, including the Paper 2 programming mark schemes",
    keywords: ["IGCSE Computer Science past papers", "4CP0 past papers", "IGCSE Computer Science mark schemes", "IGCSE Computer Science examiner reports", "IGCSE CS Paper 2"],
  },
  physics: {
    files: "question papers and mark schemes for Paper 1 and Paper 2, including the R papers",
    keywords: ["IGCSE Physics past papers", "4PH1 past papers", "Edexcel IGCSE Physics mark schemes", "IGCSE Physics Paper 2"],
  },
  "mathematics-a": {
    files: "Higher tier question papers and mark schemes for Paper 1 and Paper 2",
    keywords: ["IGCSE Maths A past papers", "4MA1 past papers", "Edexcel IGCSE Maths past papers", "IGCSE Maths A mark schemes"],
  },
  "mathematics-b": {
    files: "question papers and mark schemes for Paper 1 and Paper 2",
    keywords: ["IGCSE Maths B past papers", "4MB1 past papers", "IGCSE Mathematics B mark schemes"],
  },
  "further-pure-mathematics": {
    files: "question papers and mark schemes for Paper 1 and Paper 2",
    keywords: ["IGCSE Further Pure Maths past papers", "4PM1 past papers", "IGCSE FPM past papers"],
  },
};

const IAL_PAPER_EXTRAS: Record<string, { files: string; keywords: string[] }> = {
  "information-technology": {
    files: "question papers, mark schemes and the Unit 2 and Unit 4 data files",
    keywords: ["IAL IT past papers", "Edexcel IAL Information Technology past papers", "WIT11 past papers", "IAL IT Unit 2 data files", "IAL IT mark schemes"],
  },
  physics: {
    files: "question papers and mark schemes for Units 1 to 6",
    keywords: ["IAL Physics past papers", "Edexcel IAL Physics past papers", "WPH11 past papers", "IAL Physics mark schemes"],
  },
  "computer-science": {
    files: "Pearson's official sample papers and mark schemes for Units 1 to 4, with the Unit 2 and Unit 4 data files",
    keywords: ["IAL Computer Science sample papers", "WCP01 sample paper", "IAL Computer Science data files", "IAL Computer Science mark schemes"],
  },
  mathematics: {
    files: "question papers and mark schemes for Pure P1 to P4, Mechanics M1 and Statistics S1",
    keywords: ["IAL Maths past papers", "Edexcel IAL Maths past papers", "IAL P1 past papers", "IAL M1 past papers", "IAL S1 past papers"],
  },
};

const home: Crumb = { name: "Home", path: "/" };

const page = (options: SeoOptions, crumbs?: Crumb[]): SeoOptions => ({
  ...options,
  keywords: options.keywords ? [...new Set(options.keywords)] : undefined,
  jsonLd: [...(options.jsonLd || []), ...(crumbs ? [breadcrumbJsonLd(crumbs)] : [])],
});

const itemList = (name: string, items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "ItemList",
  name,
  itemListElement: items.map((item, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: item.name,
    url: `${SITE_URL}${item.path}`,
  })),
});

const notFound = (path: string): SeoOptions => ({
  title: `Page not found | ${SITE_NAME}`,
  description: "This page doesn't exist on Edexcel Easy. Find Edexcel IGCSE and IAL past papers, specifications and courses from the home page.",
  path,
  noindex: true,
});

const seriesRange = (series: string[]) => {
  const years = series.map((s) => Number(s.match(/\b(20\d{2})\b/)?.[1])).filter(Boolean);
  if (!years.length) return "";
  return `${Math.min(...years)} to ${Math.max(...years)}`;
};

export const paperPath = (curriculum: string, subject: string, paper: string, series: string) =>
  `/${curriculum}/${subject}/${encodeURIComponent(paper)}/${encodeURIComponent(series)}`;

const paperLinks = (curriculum: string, subject: string, paper: string, series: string) => {
  const folder = getYearFolder(series);
  const prefix = getPaperPrefix(paper, curriculum);
  if (!folder || !prefix) return null;
  return getPearsonPaperLinks(`${curriculum}/${subject}/${folder}/${prefix}`);
};

const hasPearsonFiles = (curriculum: string, subject: string, paper: string, series: string) => {
  const links = paperLinks(curriculum, subject, paper, series);
  return Boolean(links && (links.qp || links.ms));
};

/** Pearson unit code for an IAL unit, e.g. Physics "Unit 1" -> WPH11, Maths "P1" -> WMA11 */
const ialUnitCode = (subject: string, unit: string): string | undefined => {
  const n = unit.match(/^Unit\s*(\d)$/i)?.[1];
  if (n && subject === "physics") return `WPH1${n}`;
  if (n && subject === "biology") return `WBI1${n}`;
  if (n && subject === "information-technology") return `WIT1${n}`;
  if (n && subject === "computer-science") return `WCP0${n}`;
  if (subject === "mathematics") {
    const maths: Record<string, string> = { P1: "WMA11", P2: "WMA12", P3: "WMA13", P4: "WMA14", M1: "WME01", S1: "WST01" };
    return maths[unit.toUpperCase()];
  }
  return undefined;
};

// ---------- Pages ----------

const homeSeo = (): SeoOptions => ({
  title: `Edexcel IGCSE & IAL Past Papers, Mark Schemes and Specifications | ${SITE_NAME}`,
  description:
    "Free Edexcel International GCSE and International A Level past papers, mark schemes and specification guides for Physics, Maths, ICT, Computer Science, IT, Chemistry and Biology, plus online classes and revision booklets.",
  path: "/",
  keywords: [
    "Edexcel past papers",
    "IGCSE past papers",
    "IAL past papers",
    "Edexcel IGCSE",
    "Edexcel International A Level",
    "IGCSE ICT past papers",
    "IAL IT past papers",
    "IGCSE Physics past papers",
    "IGCSE Maths past papers",
  ],
});

const subjectListSeo = (curriculum: Curriculum): SeoOptions => {
  const label = LABEL[curriculum];
  const slugs = subjectSlugs[curriculum];
  const names = slugs.map((slug) => getSubjectSeo(curriculum, slug)?.jsonLd?.[0]?.about as string);
  const path = `/${curriculum}-subjects`;
  return page(
    {
      title: `Edexcel ${label} Subjects: Specifications & Topics | ${SITE_NAME}`,
      description: `Every Edexcel ${label} subject on ${SITE_NAME}: ${names.join(", ")}. See each specification broken down by topic and download the official Pearson specification.`,
      path,
      keywords: [`Edexcel ${label} subjects`, `${label} specification`, `Edexcel ${label}`],
      jsonLd: [itemList(`Edexcel ${label} subjects`, slugs.map((slug, i) => ({ name: names[i], path: `/${curriculum}/${slug}` })))],
    },
    [home, { name: `${label} Subjects`, path }],
  );
};

const subjectPageSeo = (curriculum: Curriculum, slug: string): SeoOptions | null => getSubjectSeo(curriculum, slug);

const pastPaperListSeo = (curriculum: Curriculum): SeoOptions => {
  const label = LABEL[curriculum];
  const names = curriculum === "igcse" ? igcseSubjectNames : ialSubjectNames;
  const path = `/${curriculum}-past-papers`;
  const subjects = Object.entries(names).map(([slug, name]) => ({ name: `${label} ${name} past papers`, path: `${path}/${slug}` }));
  const title =
    curriculum === "igcse"
      ? `Edexcel IGCSE Past Papers & Mark Schemes: Physics, Maths, ICT, Computer Science | ${SITE_NAME}`
      : `Edexcel IAL Past Papers & Mark Schemes: IT, Physics, Maths, Biology, Computer Science | ${SITE_NAME}`;
  const description =
    curriculum === "igcse"
      ? "Free Edexcel International GCSE past papers and mark schemes for Physics, Maths A, Maths B, Further Pure Maths, ICT, Computer Science, Chemistry and Biology. Every file opens on Pearson's official website."
      : "Free Edexcel International A Level past papers and mark schemes for Information Technology, Physics, Mathematics and Biology, unit by unit, plus Computer Science sample papers. Every file opens on Pearson's official website.";
  return page(
    {
      title,
      description,
      path,
      keywords: [`Edexcel ${label} past papers`, `${label} past papers`, `${label} mark schemes`, ...Object.values(names).map((n) => `${label} ${n} past papers`)],
      jsonLd: [itemList(`Edexcel ${label} past papers`, subjects)],
    },
    [home, { name: `${label} Past Papers`, path }],
  );
};

const pastPaperSubjectSeo = (curriculum: Curriculum, slug: string): SeoOptions | null => {
  const names = curriculum === "igcse" ? igcseSubjectNames : ialSubjectNames;
  const name = names[slug];
  if (!name) return null;
  const label = LABEL[curriculum];
  const listPath = `/${curriculum}-past-papers`;
  const path = `${listPath}/${slug}`;
  const code = curriculum === "igcse" ? IGCSE_CODES[slug] : IAL_UNIT_CODES[slug];
  const codePart = code ? ` (${code})` : "";
  const series = curriculum === "igcse" ? getIgcsePaperYears(slug) : getIalYears(slug);
  const range = seriesRange(series);
  const extras = (curriculum === "igcse" ? IGCSE_PAPER_EXTRAS : IAL_PAPER_EXTRAS)[slug];
  const files = extras?.files || "question papers and mark schemes";
  const shortTitle =
    slug === "information-technology"
      ? `Edexcel IAL IT (Information Technology) Past Papers, Mark Schemes & Data Files`
      : slug === "ict"
        ? `Edexcel ${label} ${name}${codePart} Past Papers, Mark Schemes & Data Files`
        : `Edexcel ${label} ${name}${codePart} Past Papers & Mark Schemes`;
  const description = `Free Edexcel ${label} ${name}${codePart} past papers${range ? ` from ${range}` : ""}: ${files}. Every file opens on Pearson's official website.`;
  return page(
    {
      title: `${shortTitle} | ${SITE_NAME}`,
      description,
      path,
      keywords: [
        ...(extras?.keywords || []),
        `${label} ${name} past papers`,
        `Edexcel ${label} ${name} past papers`,
        `${label} ${name} mark schemes`,
      ],
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: `Edexcel ${label} ${name} past papers`,
          description,
          url: `${SITE_URL}${path}`,
          inLanguage: "en",
          about: {
            "@type": "Course",
            name: `Edexcel ${label} ${name}`,
            ...(curriculum === "igcse" && code ? { courseCode: code } : {}),
            educationalLevel: FULL_NAME[curriculum],
            provider: { "@type": "Organization", name: "Pearson Edexcel" },
          },
          isPartOf: { "@type": "WebSite", name: SITE_NAME, url: SITE_URL },
        },
      ],
    },
    [home, { name: `${label} Past Papers`, path: listPath }, { name: `${name}`, path }],
  );
};

const paperSeo = (curriculum: Curriculum, slug: string, paper: string, series: string): SeoOptions | null => {
  const names = curriculum === "igcse" ? igcseSubjectNames : ialSubjectNames;
  const name = names[slug];
  if (!name) return null;
  const label = LABEL[curriculum];
  const path = paperPath(curriculum, slug, paper, series);
  const when = formatSeries(series);
  const code = curriculum === "igcse" ? IGCSE_CODES[slug] : ialUnitCode(slug, paper);
  const links = paperLinks(curriculum, slug, paper, series);
  const files = Boolean(links && (links.qp || links.ms));
  const hasData = Boolean(links?.data);
  const shortName = slug === "information-technology" ? "IT" : name;
  // IGCSE: "Physics 4PH1 Paper 1"; IAL: "Physics Unit 1 (WPH11)"
  const paperName = curriculum === "igcse" ? `${shortName}${code ? ` ${code}` : ""} ${paper}` : `${shortName} ${paper}${code ? ` (${code})` : ""}`;
  const dataPart = hasData ? ", Mark Scheme & Data Files" : " & Mark Scheme";
  const listPath = `/${curriculum}-past-papers`;
  const subjectPath = `${listPath}/${slug}`;
  const description = files
    ? `Edexcel ${label} ${paperName}, ${when}: question paper and mark scheme${hasData ? " with data files" : ""}. Free links to Pearson's official files.`
    : `Edexcel ${label} ${paperName}, ${when}. Pearson hasn't published the files for this paper yet.`;
  return page(
    {
      title: `Edexcel ${label} ${paperName} ${when} Question Paper${dataPart} | ${SITE_NAME}`,
      description,
      path,
      // Pages with no public Pearson file have nothing to offer a searcher
      noindex: !files,
      keywords: [
        `${label} ${shortName} ${paper} ${when}`,
        `${label} ${shortName} ${when} mark scheme`,
        ...(code ? [`${code} ${when}`, `${code} ${when} mark scheme`] : []),
      ],
      jsonLd: files
        ? [
            {
              "@context": "https://schema.org",
              "@type": "LearningResource",
              name: `Edexcel ${label} ${paperName} ${when}`,
              description,
              url: `${SITE_URL}${path}`,
              learningResourceType: ["Past paper", "Mark scheme"],
              educationalLevel: FULL_NAME[curriculum],
              inLanguage: "en",
              isAccessibleForFree: true,
              publisher: { "@type": "Organization", name: "Pearson Edexcel" },
              isPartOf: {
                "@type": "Course",
                name: `Edexcel ${label} ${name}`,
                ...(code ? { courseCode: code } : {}),
              },
            },
          ]
        : [],
    },
    [
      home,
      { name: `${label} Past Papers`, path: listPath },
      { name, path: subjectPath },
      { name: `${paper} ${when}`, path },
    ],
  );
};

const blogListSeo = (): SeoOptions =>
  page(
    {
      title: `Edexcel IGCSE & IAL Study Blog: Notes and Exam Tips | ${SITE_NAME}`,
      description: "Clear notes and exam tips for Edexcel IGCSE and International A Level students, written by Edexcel Easy teachers.",
      path: "/blog",
      jsonLd: [itemList("Edexcel Easy blog", blogPosts.map((p) => ({ name: p.title, path: `/blog/${p.slug}` })))],
    },
    [home, { name: "Blog", path: "/blog" }],
  );

const blogPostSeo = (slug: string): SeoOptions | null => {
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return null;
  const path = `/blog/${post.slug}`;
  const image = post.coverImage && post.coverImage.startsWith("http") ? post.coverImage : undefined;
  return page(
    {
      title: `${post.title} | ${SITE_NAME}`,
      description: post.excerpt,
      path,
      type: "article",
      image,
      keywords: [post.category, `${post.category} notes`],
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.excerpt,
          datePublished: post.date,
          articleSection: post.category,
          inLanguage: "en",
          url: `${SITE_URL}${path}`,
          mainEntityOfPage: `${SITE_URL}${path}`,
          ...(image ? { image } : {}),
          author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
          publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL, logo: { "@type": "ImageObject", url: `${SITE_URL}/logo.png` } },
        },
      ],
    },
    [home, { name: "Blog", path: "/blog" }, { name: post.title, path }],
  );
};

const worksheetListSeo = (): SeoOptions => {
  const subjects = groupBySubject(getListedWorksheets()).map((g) => `${g.levelLabel} ${g.subjectLabel}`);
  return page(
    {
      title: `Edexcel IGCSE & IAL Worksheets by Subject | ${SITE_NAME}`,
      description: `Exam-style worksheets for Edexcel IGCSE and International A Level students, sorted by subject${
        subjects.length ? `: ${subjects.join(", ")}` : ""
      }. Past paper questions with space to answer and mark scheme points.`,
      path: "/worksheets",
      keywords: ["Edexcel worksheets", "IGCSE worksheets", "IAL worksheets", ...subjects.map((s) => `${s} worksheets`)],
      jsonLd: [
        itemList(
          "Edexcel Easy worksheets",
          getListedWorksheets().map((e) => ({ name: e.ws.seoTitle, path: e.path })),
        ),
      ],
    },
    [home, { name: "Worksheets", path: "/worksheets" }],
  );
};

const simple = (path: string, title: string, description: string, crumbName: string): SeoOptions =>
  page({ title: `${title} | ${SITE_NAME}`, description, path }, [home, { name: crumbName, path }]);

const decode = (segment: string) => {
  try {
    return decodeURIComponent(segment);
  } catch {
    return segment;
  }
};

const subjectName = (curriculum: string, slug: string) =>
  (curriculum === "igcse" ? igcseSubjectNames : curriculum === "ial" ? ialSubjectNames : {})[slug] ||
  (getSubjectSeo(curriculum === "ial" ? "ial" : "igcse", slug)?.jsonLd?.[0]?.about as string | undefined);

/** Title, description and structured data for a path on this site. Unknown paths get a "not found" page with noindex. */
export const getRouteSeo = (rawPath: string): SeoOptions => {
  const path = rawPath.length > 1 ? rawPath.replace(/\/+$/, "") : rawPath;
  const parts = path.split("/").filter(Boolean).map(decode);
  const isCurriculum = (c: string): c is Curriculum => c === "igcse" || c === "ial";
  const [a, b, c, d, e] = parts;

  if (parts.length === 0) return homeSeo();

  if (parts.length === 1) {
    switch (a) {
      case "igcse-subjects":
        return subjectListSeo("igcse");
      case "ial-subjects":
        return subjectListSeo("ial");
      case "igcse-past-papers":
        return pastPaperListSeo("igcse");
      case "ial-past-papers":
        return pastPaperListSeo("ial");
      case "blog":
        return blogListSeo();
      case "pricing":
        return simple("/pricing", "Pricing: Revision Booklets & Cheatsheets", "Plans and prices for Edexcel Easy revision booklets and cheatsheets for Edexcel IGCSE and IAL subjects.", "Pricing");
      case "year-wise-booklets":
        // Kept out of search until the first booklet is added; then drop noindex and list it in getPrerenderPaths
        return {
          ...simple("/year-wise-booklets", "Year-wise Booklets", "Year-wise booklets for Edexcel IGCSE and International A Level subjects.", "Year-wise booklets"),
          noindex: true,
        };
      case "booklets":
        return simple("/booklets", "Chapter-wise IAL Maths Booklets: P1, P2, P3 & P4", "Chapter-wise worksheet booklets for Edexcel IAL Pure Mathematics 1, 2, 3 and 4. Choose a booklet to see pricing.", "Chapter-wise booklets");
      case "recorded-courses":
        return simple("/recorded-courses", "Edexcel IGCSE & IAL Recorded Courses", "Recorded video courses for Edexcel IGCSE and International A Level subjects. Choose your subject to see each course and its price.", "Recorded courses");
      case "predicted-papers":
        return simple("/predicted-papers", "Edexcel IGCSE & IAL Predicted Papers", "Predicted papers for Edexcel IGCSE and International A Level subjects, written in the style of the real exam so you can practise before the day.", "Predicted papers");
      case "live-courses":
        return simple("/live-courses", "Edexcel IGCSE & IAL Live Online Courses", "Live online classes for Edexcel IGCSE and International A Level subjects. Choose your subject and ask about class times and fees on WhatsApp.", "Live courses");
      case "contact":
        return simple("/contact", "Contact Us", "Send Edexcel Easy a message about IGCSE and IAL IT, ICT, Computer Science, Chemistry, Physics, Biology or Maths, or chat with us on WhatsApp.", "Contact");
      case "instructors":
        return simple("/instructors", "Meet Our Instructors", "Meet the Edexcel Easy teachers for IGCSE and IAL Physics, Maths, Biology, Chemistry, ICT, IT and Computer Science, see their teaching experience and follow them online.", "Instructors");
      case "cheatsheets":
        return simple("/cheatsheets", "IGCSE & IAL Cheat Sheets and Formulas", "Quick-reference cheat sheets and formulas to help you revise key concepts for Edexcel IGCSE and IAL efficiently.", "Cheat sheets and formulas");
      case "privacy-policy":
        return simple("/privacy-policy", "Privacy Policy", "How Edexcel Easy handles information, cookies and advertising.", "Privacy Policy");
      case "terms-and-conditions":
        return simple("/terms-and-conditions", "Terms and Conditions", "The terms for using Edexcel Easy, its revision resources and links to Pearson past papers.", "Terms and Conditions");
      case "worksheets":
        return worksheetListSeo();
      case "igcse-modular-past-papers":
        return simple("/igcse-modular-past-papers", "Edexcel IGCSE Modular Past Papers", "Past examination papers and mark schemes for Edexcel IGCSE modular subjects.", "IGCSE Modular Past Papers");
    }
  }

  if (parts.length === 2) {
    if (isCurriculum(a)) return subjectPageSeo(a, b) || notFound(path);
    if (a === "igcse-past-papers") return pastPaperSubjectSeo("igcse", b) || notFound(path);
    if (a === "ial-past-papers") return pastPaperSubjectSeo("ial", b) || notFound(path);
    if (a === "igcse-modular-past-papers") {
      const m = getModularSubject(b);
      if (!m) return notFound(path);
      return page(
        {
          title: `Edexcel IGCSE ${m.name} Modular Past Papers (${m.code}) | ${SITE_NAME}`,
          description: `Edexcel International GCSE ${m.name} Modular (${m.code}) question papers and mark schemes by exam series, linked to Pearson's official files.`,
          path,
        },
        [home, { name: "IGCSE Modular Past Papers", path: "/igcse-modular-past-papers" }, { name: `${m.name} (Modular)`, path }],
      );
    }
    if (a === "recorded-courses") {
      const course = getRecordedCourse(b);
      if (!course) return notFound(path);
      const name = `${course.level} ${course.title}`;
      return page(
        {
          title: `${name} Recorded Course | ${SITE_NAME}`,
          description: `Recorded video course for Edexcel ${name}. ${course.description} ${
            course.isAvailable ? `Watch the first ${FREE_LESSONS} videos free.` : "Coming soon."
          }`,
          path,
        },
        [home, { name: "Recorded courses", path: "/recorded-courses" }, { name, path }],
      );
    }
    if (a === "blog") return blogPostSeo(b) || notFound(path);
    if (a === "cheatsheets") {
      return simple(path, "IGCSE Edexcel Cheatsheets by Subject", "Quick-reference cheatsheets for Edexcel IGCSE subjects.", "Cheatsheets");
    }
  }

  // Paid worksheet product pages, e.g. /worksheets/ial/physics/unit/1/asterisk-questions
  if (a === "worksheets" && parts.length === 6 && parts[3] === "unit") {
    const ws = getPaidWorksheet(b, c, e, parts[5]);
    if (!ws) return notFound(path);
    return {
      title: `${ws.seoTitle} | ${SITE_NAME}`,
      description: ws.intro,
      path,
      image: `${SITE_URL}${ws.ogImage}`,
    };
  }

  // Study resources and worksheets: titles only, these pages are not in the sitemap
  if ((a === "resources" || a === "worksheets") && isCurriculum(b) && c) {
    const name = subjectName(b, c);
    if (!name) return notFound(path);
    const label = LABEL[b];
    const unit = parts[3] === "unit" && e ? ` Unit ${e}` : "";
    const kind = a === "resources" ? "Study Resources" : "Worksheets";
    return {
      title: `${label} ${name}${unit} ${kind} | ${SITE_NAME}`,
      description: `${kind} for Edexcel ${label} ${name}${unit} from ${SITE_NAME}.`,
      path,
    };
  }

  if (parts.length === 4 && isCurriculum(a)) {
    return paperSeo(a, b, c, d) || notFound(path);
  }

  return notFound(path);
};

// ---------- Lists for the build step ----------

/** Paths that get their own HTML file at build time, so crawlers see each page's own title and description. */
export const getPrerenderPaths = (): string[] => [
  "/",
  "/igcse-subjects",
  "/ial-subjects",
  ...subjectSlugs.igcse.map((s) => `/igcse/${s}`),
  ...subjectSlugs.ial.map((s) => `/ial/${s}`),
  "/igcse-past-papers",
  "/ial-past-papers",
  "/igcse-modular-past-papers",
  ...igcseModularSubjects.map((s) => `/igcse-modular-past-papers/${s.slug}`),
  ...Object.keys(igcseSubjectNames).map((s) => `/igcse-past-papers/${s}`),
  ...Object.keys(ialSubjectNames).map((s) => `/ial-past-papers/${s}`),
  "/booklets",
  "/blog",
  ...blogPosts.map((p) => `/blog/${p.slug}`),
  "/recorded-courses",
  ...recordedCourses.map(getCoursePath),
  "/live-courses",
  "/predicted-papers",
  "/cheatsheets",
  "/instructors",
  "/contact",
  "/pricing",
  "/privacy-policy",
  "/terms-and-conditions",
  "/worksheets",
  ...getPaidWorksheetPaths(),
];

/** Every past paper page that has at least one public Pearson file. */
export const getPaperPaths = (): string[] => {
  const out: string[] = [];
  for (const slug of Object.keys(igcseSubjectNames)) {
    for (const series of getIgcsePaperYears(slug)) {
      for (const paper of igcsePapers) {
        if (hasPearsonFiles("igcse", slug, paper, series)) out.push(paperPath("igcse", slug, paper, series));
      }
    }
  }
  for (const slug of Object.keys(ialSubjectNames)) {
    for (const series of getIalYears(slug)) {
      for (const unit of getIalUnits(slug)) {
        if (hasPearsonFiles("ial", slug, unit.name, series)) out.push(paperPath("ial", slug, unit.name, series));
      }
    }
  }
  return out;
};

/** Sitemap entries: the pages above plus every past paper page with a public file. */
export const getSitemapEntries = (): { path: string; lastmod?: string }[] => [
  ...getPrerenderPaths().map((path) => {
    const post = blogPosts.find((p) => `/blog/${p.slug}` === path);
    return { path, lastmod: post?.date };
  }),
  ...getPaperPaths().map((path) => ({ path })),
];
