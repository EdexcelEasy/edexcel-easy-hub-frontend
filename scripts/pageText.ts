// The plain text and links each page carries in its HTML, inside <noscript>. Search engines and AI tools that don't
// run JavaScript read this instead of an empty page. It comes from the same data as the pages, so the two always say
// the same thing. Browsers with JavaScript never show it.

import { blogPosts } from "../src/data/blogPosts";
import { teacherContacts } from "../src/data/contacts";
import { instructors } from "../src/data/instructors";
import { liveClassLevels } from "../src/data/liveClasses";
import { getModularSubject, igcseModularSubjects } from "../src/data/modularPastPapers";
import { getAllPaidWorksheets, getListedWorksheets, getPredictedPapers } from "../src/data/paidWorksheets";
import {
  formatSeries,
  getPaperPrefix,
  getYearFolder,
  ialSubjectNames,
  igcseSubjectNames,
  resolvePaper,
} from "../src/data/pastPaperSeries";
import { getPearsonPaperLinks } from "../src/data/pearsonPapers";
import { getCoursePath, recordedCourses } from "../src/data/recordedCourses";
import { getPaperPaths, getRouteSeo } from "../src/data/routeSeo";
import { ialSpecs, igcseSpecs } from "../src/data/subjectSpecs";
import { SITE_NAME, type SeoOptions } from "../src/lib/seo-config";

export const escapeHtml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

type Link = [href: string, text: string];

const link = ([href, text]: Link) => `<a href="${escapeHtml(href)}">${escapeHtml(text)}</a>`;
const list = (items: string[]) => (items.length ? `<ul>${items.map((i) => `<li>${i}</li>`).join("")}</ul>` : "");
const links = (items: Link[]) => list(items.map(link));
const h2 = (text: string) => `<h2>${escapeHtml(text)}</h2>`;
const p = (text: string) => `<p>${escapeHtml(text)}</p>`;

const papersBySubject = new Map<string, string[]>();
for (const path of getPaperPaths()) {
  const key = path.split("/").slice(1, 3).join("/");
  papersBySubject.set(key, [...(papersBySubject.get(key) || []), path]);
}

const pageLink = (path: string): Link => [path, getRouteSeo(path).title.replace(` | ${SITE_NAME}`, "")];

const subjectNames = (curriculum: string) => (curriculum === "igcse" ? igcseSubjectNames : ialSubjectNames);
const label = (curriculum: string) => (curriculum === "igcse" ? "IGCSE" : "IAL");
const pastPaperLinks = (curriculum: string): Link[] =>
  Object.entries(subjectNames(curriculum)).map(([slug, name]) => [
    `/${curriculum}-past-papers/${slug}`,
    `Edexcel ${label(curriculum)} ${name} past papers`,
  ]);
const specs = (curriculum: string) => (curriculum === "igcse" ? igcseSpecs : ialSpecs);
const specLinks = (curriculum: string): Link[] =>
  Object.entries(specs(curriculum)).map(([slug, spec]) => [
    `/${curriculum}/${slug}`,
    `Edexcel ${label(curriculum)} ${spec.name} specification`,
  ]);

const contactText = () =>
  list(teacherContacts.map((t) => escapeHtml(`${t.subjects}: ${t.name}, WhatsApp ${t.displayNumber}, ${t.email}`)));

const paperText = (curriculum: string, subject: string, paper: string, series: string) => {
  const files = getPearsonPaperLinks(
    `${curriculum}/${subject}/${getYearFolder(series)}/${getPaperPrefix(paper, curriculum)}`,
  );
  if (!files) return "";
  const items: Link[] = [];
  if (files.qp) items.push([files.qp, "Question paper (PDF, Pearson)"]);
  if (files.ms) items.push([files.ms, "Mark scheme (PDF, Pearson)"]);
  for (const extra of files.extras || []) items.push([extra.url, `${extra.label} (Pearson)`]);
  if (files.data) items.push([files.data, "Data files (Zip, Pearson)"]);
  if (files.examinerReport) items.push([files.examinerReport, "Examiner report (PDF, Pearson)"]);
  const name = subjectNames(curriculum)[subject];
  return (
    links(items) +
    links([[`/${curriculum}-past-papers/${subject}`, `All Edexcel ${label(curriculum)} ${name} past papers`]])
  );
};

/** The small part of Markdown the blog uses: headings, lists, tables, bold, italic and code */
const markdownText = (content: string) => {
  const inline = (text: string) =>
    escapeHtml(text)
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/\*(.+?)\*/g, "<em>$1</em>")
      .replace(/`(.+?)`/g, "<code>$1</code>");
  return content
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line && !/^[|\s:-]+$/.test(line))
    .map((line) => {
      const heading = line.match(/^(#{1,4})\s+(.*)$/);
      // The post's title is the page's only h1
      if (heading) return `<h${Math.max(2, heading[1].length)}>${inline(heading[2])}</h${Math.max(2, heading[1].length)}>`;
      if (line.startsWith("|")) return `<p>${inline(line.split("|").map((c) => c.trim()).filter(Boolean).join(" | "))}</p>`;
      return `<p>${inline(line)}</p>`;
    })
    .join("");
};

const bodyFor = (path: string): string => {
  const [a, b, c, d] = path.split("/").filter(Boolean).map(decodeURIComponent);

  if (!a) {
    return (
      h2("IGCSE past papers") + links(pastPaperLinks("igcse")) +
      h2("International A Level past papers") + links(pastPaperLinks("ial")) +
      h2("Specifications") + links([...specLinks("igcse"), ...specLinks("ial")]) +
      h2("Contact") + contactText()
    );
  }
  if (a === "igcse-subjects") return links(specLinks("igcse"));
  if (a === "ial-subjects") return links(specLinks("ial"));

  if (a === "igcse-past-papers" || a === "ial-past-papers") {
    const curriculum = a.replace("-past-papers", "");
    if (!b) return links(pastPaperLinks(curriculum));
    return links(
      (papersBySubject.get(`${curriculum}/${b}`) || []).map((path) => {
        const [, , ...inUrl] = path.split("/").filter(Boolean).map(decodeURIComponent);
        const { paper, series } = resolvePaper(curriculum, b, inUrl[0], inUrl[1]);
        return [path, `${subjectNames(curriculum)[b]} ${paper} ${formatSeries(series)}`];
      }),
    );
  }

  if (a === "igcse-modular-past-papers") {
    if (!b) return links(igcseModularSubjects.map((s) => [`/igcse-modular-past-papers/${s.slug}`, `${s.name} (Modular) ${s.code}`]));
    return (getModularSubject(b)?.series || [])
      .map((s) =>
        h2(s.series) +
        links(
          s.papers.flatMap((paper) => {
            const items: Link[] = [];
            if (paper.qp) items.push([paper.qp, `${paper.name} (${paper.code}) question paper`]);
            if (paper.ms) items.push([paper.ms, `${paper.name} (${paper.code}) mark scheme`]);
            return items;
          }),
        ))
      .join("");
  }

  if (a === "igcse" || a === "ial") {
    if (d) return paperText(a, b, c, d);
    const spec = specs(a)[b];
    const papers: Link[] = subjectNames(a)[b] ? [[`/${a}-past-papers/${b}`, `Edexcel ${label(a)} ${spec.name} past papers`]] : [];
    return spec.topics.map((t) => h2(t.unit) + list(t.topics.map(escapeHtml))).join("") + links(papers);
  }

  if (a === "blog") {
    if (!b) return links(blogPosts.map((post) => [`/blog/${post.slug}`, post.title]));
    return markdownText(blogPosts.find((post) => post.slug === b)?.content || "");
  }

  if (a === "recorded-courses" && !b) {
    return list(
      recordedCourses.map(
        (course) =>
          `${link([getCoursePath(course), `${course.level} ${course.title}`])}: ${escapeHtml(course.description)} ${
            course.isAvailable ? escapeHtml(course.price) : "Coming soon."
          }`,
      ),
    );
  }
  if (a === "live-courses") {
    return (
      liveClassLevels
        .map((level) => h2(`${level.name} live classes`) + list(level.subjects.map((s) => escapeHtml(s.subject))))
        .join("") + h2("Join a class") + contactText()
    );
  }
  if (a === "contact") return contactText();
  if (a === "instructors") {
    return instructors
      .map(
        (t) =>
          h2(t.name) +
          p(`${t.role}. ${t.experience.map((e) => `${e.years} years ${e.label.replace(/^experience$/, "of experience")}`).join(", ")}.`) +
          (t.subjects ? p(`Subjects: ${t.subjects.join(", ")}`) : "") +
          (t.bio ? p(t.bio) : ""),
      )
      .join("");
  }
  if (a === "worksheets" && !b) return links(getListedWorksheets().map((e) => pageLink(e.path)));
  if (a === "predicted-papers") return links(getPredictedPapers().map((e) => pageLink(e.path)));
  if (a === "worksheets") {
    const entry = getAllPaidWorksheets().find((e) => e.path === path);
    return entry ? list(entry.ws.whatYouGet.map(escapeHtml)) : "";
  }
  return "";
};

const SITE_LINKS: Link[] = [
  ["/", "Home"],
  ["/igcse-past-papers", "IGCSE past papers"],
  ["/ial-past-papers", "IAL past papers"],
  ["/igcse-subjects", "IGCSE subjects"],
  ["/ial-subjects", "IAL subjects"],
  ["/worksheets", "Worksheets"],
  ["/live-courses", "Live courses"],
  ["/instructors", "Instructors"],
  ["/blog", "Blog"],
  ["/contact", "Contact"],
];

export const noscriptFor = (seo: SeoOptions) =>
  `<noscript><main><h1>${escapeHtml(seo.title.replace(` | ${SITE_NAME}`, ""))}</h1><p>${escapeHtml(
    seo.description,
  )}</p>${bodyFor(seo.path)}</main><nav>${SITE_LINKS.map(link).join(" | ")}</nav></noscript>`;
