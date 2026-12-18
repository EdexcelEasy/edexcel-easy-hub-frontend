import { motion } from "framer-motion";
import { ArrowLeft, FileText } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const subjectNames: Record<string, string> = {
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

const IGCSEPastPaperDetail = () => {
  const { subject } = useParams<{ subject: string }>();
  const subjectName = subjectNames[subject || ""] || subject;

  const getPaperYears = () => {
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

  const paperYears = getPaperYears();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          {/* Back Button */}
          <Button asChild variant="ghost" className="mb-8 text-primary hover:text-primary/80">
            <Link to="/igcse-past-papers">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to IGCSE Past Papers
            </Link>
          </Button>

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10 md:mb-16"
          >
            <span className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary font-medium text-sm mb-4">
              IGCSE Past Papers
            </span>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-[#1E3A8A] mb-4">
              {subjectName} <span className="inline-block px-3 py-1 border-2 border-[#FACC15] rounded-lg">Papers</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto text-base md:text-lg">
              Access past examination papers for {subjectName}.
            </p>
          </motion.div>

          {/* Papers Grid */}
          <div className="grid md:grid-cols-2 gap-6 md:gap-8 max-w-4xl mx-auto">
            {/* Paper 1 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="bg-card rounded-xl p-4 sm:p-6 border-2 border-[#1E3A8A]"
            >
              <h2 className="font-heading font-bold text-xl sm:text-2xl text-[#1E3A8A] mb-4 sm:mb-6 flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#1E3A8A]/10 flex items-center justify-center">
                  <FileText className="w-5 h-5 text-[#1E3A8A]" />
                </div>
                Paper 1
              </h2>
              <div className="space-y-2">
                {paperYears.map((year, index) => (
                  <Link key={`paper1-${index}`} to={`/igcse/${subject}/Paper 1/${encodeURIComponent(year)}`}>
                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.03 }}
                      className="flex items-center gap-3 p-3 rounded-lg border border-border hover:border-[#1E3A8A] hover:bg-muted/30 transition-all cursor-pointer group"
                    >
                      <span className="text-muted-foreground text-sm w-6">{index + 1}.</span>
                      <span className="font-medium text-foreground group-hover:text-[#1E3A8A] transition-colors">
                        {year}
                      </span>
                    </motion.div>
                  </Link>
                ))}
              </div>
            </motion.div>

            {/* Paper 2 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-card rounded-xl p-4 sm:p-6 border-2 border-[#1E3A8A]"
            >
              <h2 className="font-heading font-bold text-xl sm:text-2xl text-[#1E3A8A] mb-4 sm:mb-6 flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#1E3A8A]/10 flex items-center justify-center">
                  <FileText className="w-5 h-5 text-[#1E3A8A]" />
                </div>
                Paper 2
              </h2>
              <div className="space-y-2">
                {paperYears.map((year, index) => (
                  <Link key={`paper2-${index}`} to={`/igcse/${subject}/Paper 2/${encodeURIComponent(year)}`}>
                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.03 }}
                      className="flex items-center gap-3 p-3 rounded-lg border border-border hover:border-[#1E3A8A] hover:bg-muted/30 transition-all cursor-pointer group"
                    >
                      <span className="text-muted-foreground text-sm w-6">{index + 1}.</span>
                      <span className="font-medium text-foreground group-hover:text-[#1E3A8A] transition-colors">
                        {year}
                      </span>
                    </motion.div>
                  </Link>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default IGCSEPastPaperDetail;
