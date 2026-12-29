import { motion } from "framer-motion";
import { ArrowLeft, FileText, CheckSquare, ClipboardList, Download, FolderArchive } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getPearsonPaperLinks } from "@/data/pearsonPapers";
import { formatSeries, getPaperPrefix, getYearFolder, ialSubjectNames, igcseSubjectNames, resolvePaper } from "@/data/pastPaperSeries";

// External URLs for papers (when not stored locally)
// Check if a paper has available PDFs
const getPaperPaths = (
  curriculum: string,
  subject: string,
  paper: string,
  year: string,
): { qp: string | null; ms: string | null; data: string | null; examinerReport: string | null; extras: { label: string; url: string }[] } => {
  const yearFolder = getYearFolder(year);
  const paperPrefix = getPaperPrefix(paper, curriculum);

  if (!yearFolder || !paperPrefix) {
    return { qp: null, ms: null, data: null, examinerReport: null, extras: [] };
  }

  const key = `${curriculum}/${subject}/${yearFolder}/${paperPrefix}`;

  // Every paper links to Pearson's own free files; nothing is hosted on this site
  const pearson = getPearsonPaperLinks(key);
  if (pearson) {
    return { qp: pearson.qp || null, ms: pearson.ms || null, data: pearson.data || null, examinerReport: pearson.examinerReport || null, extras: pearson.extras || [] };
  }

  return { qp: null, ms: null, data: null, examinerReport: null, extras: [] };
};

// Each type of file has its own color, so students can tell them apart at a glance.
// Class names are written out in full because Tailwind only keeps the ones it can find in the source.
const fileStyles = {
  questionPaper: {
    card: "border-brand hover:shadow-[0_8px_30px_rgba(30,58,138,0.25)]",
    iconBox: "bg-brand/10 group-hover:bg-brand/20",
    text: "text-brand",
  },
  markScheme: {
    card: "border-green-600 dark:border-green-400 hover:shadow-[0_8px_30px_rgba(22,163,74,0.25)]",
    iconBox: "bg-green-600/10 group-hover:bg-green-600/20 dark:bg-green-400/10 dark:group-hover:bg-green-400/20",
    text: "text-green-700 dark:text-green-400",
  },
  dataFiles: {
    card: "border-orange-500 dark:border-orange-400 hover:shadow-[0_8px_30px_rgba(249,115,22,0.25)]",
    iconBox: "bg-orange-500/10 group-hover:bg-orange-500/20 dark:bg-orange-400/10 dark:group-hover:bg-orange-400/20",
    text: "text-orange-700 dark:text-orange-400",
  },
  examinerReport: {
    card: "border-purple-600 dark:border-purple-400 hover:shadow-[0_8px_30px_rgba(147,51,234,0.25)]",
    iconBox: "bg-purple-600/10 group-hover:bg-purple-600/20 dark:bg-purple-400/10 dark:group-hover:bg-purple-400/20",
    text: "text-purple-700 dark:text-purple-400",
  },
};

const PaperOptions = () => {
  const { curriculum, subject, paper, year } = useParams<{
    curriculum: string;
    subject: string;
    paper: string;
    year: string;
  }>();

  const subjectNames = curriculum === "igcse" ? igcseSubjectNames : ialSubjectNames;
  const subjectName = subjectNames[subject || ""] || subject;
  const { paper: decodedPaper, series: decodedYear } = resolvePaper(
    curriculum || "",
    subject || "",
    decodeURIComponent(paper || ""),
    decodeURIComponent(year || ""),
  );
  const backPath = curriculum === "igcse" ? `/igcse-past-papers/${subject}` : `/ial-past-papers/${subject}`;
  const curriculumLabel = curriculum === "igcse" ? "IGCSE" : "IAL";

  const paths = getPaperPaths(curriculum || "", subject || "", decodedPaper, decodedYear);

  const options = [
    {
      title: "Question Paper",
      description: paths.qp ? "Click to open the examination question paper" : "Question paper not yet available",
      icon: FileText,
      type: "qp",
      style: fileStyles.questionPaper,
      href: paths.qp,
    },
    {
      title: "Mark Scheme",
      description: paths.ms ? "Click to open the official mark scheme" : "Mark scheme not yet available",
      icon: CheckSquare,
      type: "ms",
      style: fileStyles.markScheme,
      href: paths.ms,
    },
    // Other files Pearson gives for this paper, e.g. the 2B and 2C mark schemes for Computer Science Paper 2
    ...paths.extras.map((extra, i) => ({
      title: extra.label,
      description: "Click to open this file on Pearson's website",
      icon: CheckSquare,
      type: `extra-${i}`,
      // Every extra file is a mark scheme for another version of the paper
      style: fileStyles.markScheme,
      href: extra.url,
    })),
    // Data files are only shown where Pearson provides them (ICT Paper 2, IAL IT Units 2 and 4, Computer Science Paper 2)
    ...(paths.data
      ? [
          {
            title: "Data Files",
            description: "Click to download the data files for this paper (Zip)",
            icon: FolderArchive,
            type: "data",
            style: fileStyles.dataFiles,
            href: paths.data,
          },
        ]
      : []),
    // Examiner reports are only shown where Pearson has a public one
    ...(paths.examinerReport
      ? [
          {
            title: "Examiner Report",
            description: "Click to open the examiner's feedback on this paper",
            icon: ClipboardList,
            type: "examiner-report",
            style: fileStyles.examinerReport,
            href: paths.examinerReport,
          },
        ]
      : []),
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          {/* Back Button */}
          <Link to={backPath}>
            <Button variant="ghost" className="mb-8 text-primary hover:text-primary/80">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to {subjectName} Papers
            </Button>
          </Link>

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10 md:mb-16"
          >
            <span className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary font-medium text-sm mb-4">
              {curriculumLabel} {subjectName}
            </span>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-brand mb-4">
              {decodedPaper}{" "}
              <span className="inline-block px-3 py-1 border-2 border-[#FACC15] rounded-lg">{decodedYear}</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto text-base md:text-lg">
              Edexcel {curriculumLabel} {subjectName} {decodedPaper}, {formatSeries(decodedYear)}: question paper and mark scheme.
              Choose the document you want to download.
            </p>
            {(paths.qp || paths.ms) && (paths.qp || paths.ms || "").startsWith("https://qualifications.pearson.com") && (
              <p className="text-muted-foreground text-sm mt-2">Files open on Pearson's official website.</p>
            )}
          </motion.div>

          {/* Options Grid */}
          <div className={`grid gap-6 mx-auto ${options.length >= 3 ? "md:grid-cols-3 max-w-4xl" : "md:grid-cols-2 max-w-2xl"}`}>
            {options.map((option, index) =>
              option.href ? (
                <motion.a
                  key={option.type}
                  href={option.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`bg-card rounded-xl border-2 p-5 sm:p-6 transition-all cursor-pointer group ${option.style.card}`}
                >
                  <div className="flex flex-col items-center text-center">
                    <div className={`w-16 h-16 rounded-xl flex items-center justify-center mb-4 transition-colors ${option.style.iconBox}`}>
                      <option.icon className={`w-8 h-8 ${option.style.text}`} />
                    </div>
                    <h3 className={`font-heading font-bold text-xl mb-2 ${option.style.text}`}>{option.title}</h3>
                    <p className="text-muted-foreground text-sm mb-3">{option.description}</p>
                    <div className={`flex items-center gap-2 text-sm font-medium ${option.style.text}`}>
                      <Download className="w-4 h-4" />
                      <span>{option.href.toLowerCase().endsWith(".zip") ? "Download Zip" : "Open PDF"}</span>
                    </div>
                  </div>
                </motion.a>
              ) : (
                <motion.div
                  key={option.type}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-card rounded-xl border-2 border-border p-5 sm:p-6 opacity-60"
                >
                  <div className="flex flex-col items-center text-center">
                    <div className="w-16 h-16 rounded-xl bg-muted flex items-center justify-center mb-4">
                      <option.icon className="w-8 h-8 text-muted-foreground" />
                    </div>
                    <h3 className="font-heading font-bold text-xl text-muted-foreground mb-2">{option.title}</h3>
                    <p className="text-muted-foreground text-sm">{option.description}</p>
                  </div>
                </motion.div>
              ),
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default PaperOptions;
