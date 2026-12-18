import { motion } from "framer-motion";
import { ArrowLeft, FileText, CheckSquare, Download, FolderArchive } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getPearsonPaperLinks } from "@/data/pearsonPapers";

const igcseSubjectNames: Record<string, string> = {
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

const ialSubjectNames: Record<string, string> = {
  physics: "Physics",
  mathematics: "Mathematics",
  biology: "Biology",
  "information-technology": "Information Technology",
};

// Map year strings to folder names, e.g. "2024 - June R" -> "2024-jun-r", "2025 - Nov" -> "2025-nov"
const getYearFolder = (year: string): string | undefined => {
  const normalized = year.toLowerCase().trim();
  const yearMatch = normalized.match(/\b(20\d{2})\b/);
  const monthMatch = normalized.match(/\b(jan|jun|nov)/);
  if (!yearMatch || !monthMatch) return undefined;
  const isRPaper = /\br$/.test(normalized);
  return `${yearMatch[1]}-${monthMatch[1]}${isRPaper ? "-r" : ""}`;
};

// Map paper names to file prefixes
const getPaperPrefix = (paper: string): string => {
  const normalized = paper.toLowerCase();
  if (normalized.includes("paper 1") || normalized.includes("p1") || normalized === "unit 1") {
    return "paper1";
  }
  if (normalized.includes("paper 2") || normalized.includes("p2") || normalized === "unit 2") {
    return "paper2";
  }
  // Add more mappings for other papers/units
  return "";
};

// External URLs for papers (when not stored locally)
const externalPaperUrls: Record<string, { qp?: string; ms?: string }> = {
  //IGCSE Maths B Link
  //IGCSE Maths B 2024 Jun Paper 1 
  "igcse/mathematics-b/2024-jun/paper1": {
    qp: "https://url-shortener.me/MZVZ",
    ms: "https://url-shortener.me/MZW0",
  },

  //IGCSE Maths B 2024 Jun Paper 1R
  "igcse/mathematics-b/2024-jun-r/paper1": {
    qp: "https://url-shortener.me/MZW4",
    ms: "https://url-shortener.me/MZWE",
  },
  //IGCSE Maths B 2024 Jun Paper 2
  "igcse/mathematics-b/2024-jun/paper2": {
    qp: "https://url-shortener.me/MZWF",
    ms: "https://url-shortener.me/MZWG",
  },
  //IGCSE Maths B 2024 Jun Paper 2R
  "igcse/mathematics-b/2024-jun-r/paper2": {
    qp: "https://url-shortener.me/MZWH",
    ms: "https://url-shortener.me/MZWJ",
  },

  //IGCSE Maths B 2024 Nov Paper 1 
  "igcse/mathematics-b/2024-nov/paper1": {
    qp: "https://url-shortener.me/MZWK",
    ms: "https://url-shortener.me/MZWL",
  },
  //IGCSE Maths B 2024 Nov Paper 2
  "igcse/mathematics-b/2024-nov/paper2": {
    qp: "https://url-shortener.me/MZWO",
    ms: "https://url-shortener.me/MZWP",
  },
  //IGCSE Maths B 2023 Nov Paper 1
  "igcse/mathematics-b/2023-nov/paper1": {
    qp: "https://url-shortener.me/MZWR",
    ms: "https://url-shortener.me/MZWT",
  },
  //IGCSE Maths B 2023 Nov Paper 2
  "igcse/mathematics-b/2023-nov/paper2": {
    qp: "https://url-shortener.me/MZWU",
    ms: "https://url-shortener.me/MZWV",
  },
  //IGCSE Maths B 2023 Jun Paper 1
  "igcse/mathematics-b/2023-jun/paper1": {
    qp: "https://url-shortener.me/MZWW",
    ms: "https://url-shortener.me/MZWX",
  },

  //IGCSE Maths B 2023 Jun Paper 1R
  "igcse/mathematics-b/2023-jun-r/paper1": {
    qp: "https://url-shortener.me/MZWY",
    ms: "https://url-shortener.me/MZWZ",
  },

  //IGCSE Maths B 2023 Jun Paper 2
  "igcse/mathematics-b/2023-jun/paper2": {
    qp: "https://url-shortener.me/MZX0",
    ms: "https://url-shortener.me/MZX1",
  },

  //IGCSE Maths B 2023 Jun Paper 2R
  "igcse/mathematics-b/2023-jun-R/paper2": {
    qp: "https://url-shortener.me/MZX4",
    ms: "https://url-shortener.me/MZX5",
  },

  //IGCSE Maths B 2023 Jan Paper 1
  "igcse/mathematics-b/2023-jan/paper1": {
    qp: "https://url-shortener.me/MZX6",
    ms: "https://url-shortener.me/MZX7",
  },

  //IGCSE Maths B 2023 Jan Paper 1R
  "igcse/mathematics-b/2023-jan-r/paper1": {
    qp: "https://url-shortener.me/MZX8",
    ms: "https://url-shortener.me/MZXA",
  },

  //IGCSE Maths B 2023 Jan Paper 2
  "igcse/mathematics-b/2023-jan/paper2": {
    qp: "https://url-shortener.me/MZXC",
    ms: "https://url-shortener.me/MZXD",
  },

  //IGCSE Maths B 2023 Jan Paper 2R
  "igcse/mathematics-b/2023-jan-R/paper2": {
    qp: "https://url-shortener.me/MZXE",
    ms: "https://url-shortener.me/MZXF",
  },


  //IGCSE Maths B 2022 Jun Paper 1
  "igcse/mathematics-b/2022-jun/paper1": {
    qp: "https://url-shortener.me/MZXI",
    ms: "https://url-shortener.me/MZXJ",
  },

  //IGCSE Maths B 2022 Jun Paper 1R
  "igcse/mathematics-b/2022-jun-r/paper1": {
    qp: "https://url-shortener.me/MZXK",
    ms: "https://url-shortener.me/MZXL",
  },

  //IGCSE Maths B 2022 Jun Paper 2
  "igcse/mathematics-b/2022-jun/paper2": {
    qp: "https://url-shortener.me/MZXM",
    ms: "https://url-shortener.me/MZXN",
  },

  //IGCSE Maths B 2022 Jun Paper 2R
  "igcse/mathematics-b/2022-jun-r/paper2": {
    qp: "https://url-shortener.me/MZXO",
    ms: "https://url-shortener.me/MZXP",
  },

  //IGCSE Maths B 2022 Jan Paper 1
  "igcse/mathematics-b/2022-jan/paper1": {
    qp: "https://url-shortener.me/MZXQ",
    ms: "https://url-shortener.me/MZXR",
  },

  //IGCSE Maths B 2022 Jan Paper 1R
  "igcse/mathematics-b/2022-jan-r/paper1": {
    qp: "https://url-shortener.me/MZXS",
    ms: "https://url-shortener.me/MZXT",
  },

  //IGCSE Maths B 2022 Jan Paper 2
  "igcse/mathematics-b/2022-jan/paper2": {
    qp: "https://url-shortener.me/MZXU",
    ms: "https://url-shortener.me/MZXV",
  },

  //IGCSE Maths B 2022 Jan Paper 2R
  "igcse/mathematics-b/2022-jan-r/paper2": {
    qp: "https://url-shortener.me/MZXW",
    ms: "https://url-shortener.me/MZXX",
  },

  //IGCSE Maths B 2021 Nov Paper 1
  "igcse/mathematics-b/2021-nov/paper1": {
    qp: "https://url-shortener.me/MZXY",
    ms: "https://url-shortener.me/MZXZ",
  },
  //IGCSE Maths B 2021 Nov Paper 2
  "igcse/mathematics-b/2021-nov/paper2": {
    qp: "https://url-shortener.me/MZY0",
    ms: "https://url-shortener.me/MZY2",
  },
  //IGCSE Maths B 2021 Jun Paper 1
  "igcse/mathematics-b/2021-jun/paper1": {
    qp: "https://url-shortener.me/MZY3",
    ms: "https://url-shortener.me/MZY4",
  },


  //IGCSE Maths B 2021 Jun Paper 2
  "igcse/mathematics-b/2021-jun/paper2": {
    qp: "https://url-shortener.me/MZY5",
    ms: "https://url-shortener.me/MZY7",
  },



  //IGCSE Maths B 2021 Jan Paper 1
  "igcse/mathematics-b/2021-jan/paper1": {
    qp: "https://url-shortener.me/MZY8",
    ms: "https://url-shortener.me/MZY9",
  },

  //IGCSE Maths B 2021 Jan Paper 1R
  "igcse/mathematics-b/2021-jan-r/paper1": {
    qp: "https://url-shortener.me/MZYA",
    ms: "https://url-shortener.me/MZYB",
  },

  //IGCSE Maths B 2021 Jan Paper 2
  "igcse/mathematics-b/2021-jan/paper2": {
    qp: "https://url-shortener.me/MZYD",
    ms: "https://url-shortener.me/MZYE",
  },

  //IGCSE Maths B 2021 Jan Paper 2R
  "igcse/mathematics-b/2021-jan-r/paper2": {
    qp: "https://url-shortener.me/MZYF",
    ms: "https://url-shortener.me/MZYG",
  },

  //IGCSE Maths B 2020 Nov Paper 1
  "igcse/mathematics-b/2020-nov/paper1": {
    qp: "https://url-shortener.me/MZYH",
    ms: "https://url-shortener.me/MZYI",
  },

  //IGCSE Maths B 2020 Nov Paper 1R
  "igcse/mathematics-b/2020-nov-r/paper1": {
    qp: "https://url-shortener.me/MZYJ",
    ms: "https://url-shortener.me/MZYK",
  },

  //IGCSE Maths B 2020 Nov Paper 2
  "igcse/mathematics-b/2020-nov/paper2": {
    qp: "https://url-shortener.me/MZYL",
    ms: "https://url-shortener.me/MZYM",
  },

  //IGCSE Maths B 2020 Nov Paper 2R
  "igcse/mathematics-b/2020-nov-r/paper2": {
    qp: "https://url-shortener.me/MZYN",
    ms: "https://url-shortener.me/MZYO",
  },

  //IGCSE Maths B 2020 Jan Paper 1
  "igcse/mathematics-b/2020-jan/paper1": {
    qp: "",
    ms: "",
  },
  //IGCSE Maths B 2020 Jan Paper 2
  "igcse/mathematics-b/2020-jan/paper2": {
    qp: "",
    ms: "",
  },

  //IGCSE Maths B 2019 Jun Paper 1
  "igcse/mathematics-b/2019-jun/paper1": {
    qp: "https://url-shortener.me/MZYS",
    ms: "https://url-shortener.me/MZYT",
  },

  //IGCSE Maths B 2019 Jun Paper 1R
  "igcse/mathematics-b/2019-jun-r/paper1": {
    qp: "https://url-shortener.me/MZYV",
    ms: "https://url-shortener.me/MZYW",
  },

  //IGCSE Maths B 2019 Jun Paper 2
  "igcse/mathematics-b/2019-jun/paper2": {
    qp: "https://url-shortener.me/MZYY",
    ms: "https://url-shortener.me/MZYZ",
  },

  //IGCSE Maths B 2019 Jun Paper 2R
  "igcse/mathematics-b/2019-jun-r/paper2": {
    qp: "https://url-shortener.me/MZZ0",
    ms: "https://url-shortener.me/MZZ1",
  },


  //IGCSE Maths A Link
  //IGCSE Maths A 2024 Nov Paper 1 
  "igcse/mathematics-a/2024-nov/paper1": {
    qp: "",
    ms: "",
  },

  //IGCSE Maths A 2024 Nov Paper 2 
  "igcse/mathematics-a/2024-nov/paper2": {
    qp: "",
    ms: "",
  },

  //IGCSE Maths A 2024 Jun Paper 1 
  "igcse/mathematics-a/2024-jun/paper1": {
    qp: "",
    ms: "",
  },

  //IGCSE Maths A 2024 Jun Paper 1R
  "igcse/mathematics-a/2024-jun-r/paper1": {
    qp: "",
    ms: "",
  },

  //IGCSE Maths A 2024 Jun Paper 2
  "igcse/mathematics-a/2024-jun/paper2": {
    qp: "",
    ms: "",
  },

  //IGCSE Maths A 2024 Jun Paper 2R
  "igcse/mathematics-a/2024-jun-r/paper2": {
    qp: "",
    ms: "",
  },


  //IGCSE Maths A 2024 Jan Paper 1 
  "igcse/mathematics-a/2024-jan/paper1": {
    qp: "",
    ms: "",
  },

  //IGCSE Maths A 2024 Jan Paper 1R
  "igcse/mathematics-a/2024-jan-r/paper1": {
    qp: "",
    ms: "",
  },

  //IGCSE Maths A 2024 Jan Paper 2
  "igcse/mathematics-a/2024-jan/paper2": {
    qp: "",
    ms: "",
  },

  //IGCSE Maths A 2024 Jan Paper 2R
  "igcse/mathematics-a/2024-jan-r/paper2": {
    qp: "",
    ms: "",
  },

  //IGCSE Maths A 2023 Nov Paper 1 
  "igcse/mathematics-a/2023-nov/paper1": {
    qp: "",
    ms: "",
  },

  //IGCSE Maths A 2023 Nov Paper 2 
  "igcse/mathematics-a/2022-nov/paper2": {
    qp: "",
    ms: "",
  },

  //IGCSE Maths A 2023 Jun Paper 1 
  "igcse/mathematics-a/2023-jun/paper1": {
    qp: "",
    ms: "",
  },

  //IGCSE Maths A 2023 Jun Paper 1R
  "igcse/mathematics-a/2023-jun-r/paper1": {
    qp: "",
    ms: "",
  },

  //IGCSE Maths A 2023 Jun Paper 2
  "igcse/mathematics-a/2023-jun/paper2": {
    qp: "",
    ms: "",
  },

  //IGCSE Maths A 2023 Jun Paper 2R
  "igcse/mathematics-a/2023-jun-r/paper2": {
    qp: "",
    ms: "",
  },

  //IGCSE Maths A 2023 Jan Paper 1 
  "igcse/mathematics-a/2023-jan/paper1": {
    qp: "",
    ms: "",
  },

  //IGCSE Maths A 2023 Jan Paper 1R
  "igcse/mathematics-a/2023-jan-r/paper1": {
    qp: "",
    ms: "",
  },

  //IGCSE Maths A 2023 Jan Paper 2
  "igcse/mathematics-a/2023-jan/paper2": {
    qp: "",
    ms: "",
  },

  //IGCSE Maths A 2023 Jan Paper 2R
  "igcse/mathematics-a/2023-jan-r/paper2": {
    qp: "",
    ms: "",
  },

  //IGCSE Maths A 2022 Jun Paper 1 
  "igcse/mathematics-a/2022-jun/paper1": {
    qp: "",
    ms: "",
  },

  //IGCSE Maths A 2022 Jun Paper 1R
  "igcse/mathematics-a/2022-jun-r/paper1": {
    qp: "",
    ms: "",
  },

  //IGCSE Maths A 2022 Jun Paper 2
  "igcse/mathematics-a/2022-jun/paper2": {
    qp: "",
    ms: "",
  },

  //IGCSE Maths A 2022 Jun Paper 2R
  "igcse/mathematics-a/2022-jun-r/paper2": {
    qp: "",
    ms: "",
  },

  //IGCSE Maths A 2022 Jan Paper 1 
  "igcse/mathematics-a/2022-jan/paper1": {
    qp: "",
    ms: "",
  },

  //IGCSE Maths A 2022 Jan Paper 1R
  "igcse/mathematics-a/2022-jan-r/paper1": {
    qp: "",
    ms: "",
  },

  //IGCSE Maths A 2022 Jan Paper 2
  "igcse/mathematics-a/2022-jan/paper2": {
    qp: "",
    ms: "",
  },

  //IGCSE Maths A 2022 Jan Paper 2R
  "igcse/mathematics-a/2022-jan-r/paper2": {
    qp: "",
    ms: "",
  },


  //IGCSE Further Pure Maths Link
  //IGCSE ICT Link
  //IGCSE Biology Link
  //IGCSE Chemistry Link 


};

// Check if a paper has available PDFs
const getPaperPaths = (
  curriculum: string,
  subject: string,
  paper: string,
  year: string,
): { qp: string | null; ms: string | null; data: string | null } => {
  const yearFolder = getYearFolder(year);
  const paperPrefix = getPaperPrefix(paper);

  if (!yearFolder || !paperPrefix) {
    return { qp: null, ms: null, data: null };
  }

  const key = `${curriculum}/${subject}/${yearFolder}/${paperPrefix}`;

  // Pearson's own files come first (Physics and ICT so far)
  const pearson = getPearsonPaperLinks(key);
  if (pearson) {
    return { qp: pearson.qp || null, ms: pearson.ms || null, data: pearson.data || null };
  }

  // Check for external URLs first
  if (externalPaperUrls[key]) {
    return {
      qp: externalPaperUrls[key].qp || null,
      ms: externalPaperUrls[key].ms || null,
      data: null,
    };
  }

  return { qp: null, ms: null, data: null };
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
  const decodedYear = decodeURIComponent(year || "");
  const decodedPaper = decodeURIComponent(paper || "");
  const backPath = curriculum === "igcse" ? `/igcse-past-papers/${subject}` : `/ial-past-papers/${subject}`;
  const curriculumLabel = curriculum === "igcse" ? "IGCSE" : "IAL";

  const paths = getPaperPaths(curriculum || "", subject || "", decodedPaper, decodedYear);

  const options = [
    {
      title: "Question Paper",
      description: paths.qp ? "Click to open the examination question paper" : "Question paper not yet available",
      icon: FileText,
      type: "qp",
      href: paths.qp,
    },
    {
      title: "Mark Scheme",
      description: paths.ms ? "Click to open the official mark scheme" : "Mark scheme not yet available",
      icon: CheckSquare,
      type: "ms",
      href: paths.ms,
    },
    // Data files are only shown where Pearson provides them (ICT Paper 2)
    ...(paths.data
      ? [
          {
            title: "Data Files",
            description: "Click to download the data files for this paper (Zip)",
            icon: FolderArchive,
            type: "data",
            href: paths.data,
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
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary font-medium text-sm mb-4">
              {curriculumLabel} {subjectName}
            </span>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-[#1E3A8A] mb-4">
              {decodedPaper}{" "}
              <span className="inline-block px-3 py-1 border-2 border-[#FACC15] rounded-lg">{decodedYear}</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">Choose the document you want to download.</p>
            {(paths.qp || paths.ms) && (paths.qp || paths.ms || "").startsWith("https://qualifications.pearson.com") && (
              <p className="text-muted-foreground text-sm mt-2">Files open on Pearson's official website.</p>
            )}
          </motion.div>

          {/* Options Grid */}
          <div className={`grid gap-6 mx-auto ${options.length === 3 ? "md:grid-cols-3 max-w-4xl" : "md:grid-cols-2 max-w-2xl"}`}>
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
                  className="bg-card rounded-xl border-2 border-[#1E3A8A] p-6 hover:shadow-[0_8px_30px_rgba(250,204,21,0.3)] hover:border-[#FACC15] transition-all cursor-pointer group"
                >
                  <div className="flex flex-col items-center text-center">
                    <div className="w-16 h-16 rounded-xl bg-[#1E3A8A]/10 flex items-center justify-center mb-4 group-hover:bg-[#FACC15]/20 transition-colors">
                      <option.icon className="w-8 h-8 text-[#1E3A8A]" />
                    </div>
                    <h3 className="font-heading font-bold text-xl text-[#1E3A8A] mb-2">{option.title}</h3>
                    <p className="text-muted-foreground text-sm mb-3">{option.description}</p>
                    <div className="flex items-center gap-2 text-[#1E3A8A] text-sm font-medium">
                      <Download className="w-4 h-4" />
                      <span>{option.type === "data" ? "Download Zip" : "Open PDF"}</span>
                    </div>
                  </div>
                </motion.a>
              ) : (
                <motion.div
                  key={option.type}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-card rounded-xl border-2 border-border p-6 opacity-60"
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
