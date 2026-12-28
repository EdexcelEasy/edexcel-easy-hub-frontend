import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ChevronRight, Download } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ialSpecs as subjectSpecs } from "@/data/subjectSpecs";

// Official Pearson specification PDFs (linked straight to qualifications.pearson.com)
const specPdfs: Record<string, string> = {
  physics:
    "https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Physics/2018/Specification%20and%20Sample%20Assessment/9781446957783_IAL_Physics_Iss3.pdf",
  mathematics:
    "https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Mathematics/2018/Specification-and-Sample-Assessment/international-a-level-maths-spec.pdf",
  // Pearson publishes Mathematics, Further Mathematics and Pure Mathematics in one specification
  "further-mathematics":
    "https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Mathematics/2018/Specification-and-Sample-Assessment/international-a-level-maths-spec.pdf",
  chemistry:
    "https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Chemistry/2018/Specification-and-Sample-Assessment/International-A-Level-Chemistry-Spec.pdf",
  biology:
    "https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Biology/2018/Specification-and-Sample-Assessment/International-A-Level-Biology-Spec.pdf",
  "information-technology":
    "https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Information-Technology/2018/specification-and-sample-assessment/International-AL-Information-Technology-Spec.pdf",
  "computer-science":
    "https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/computer-science/2026/specification-and-sample-assessments/ial-computer-science-specification.pdf",
};

const IALSubjectDetail = () => {
  const { subject } = useParams<{ subject: string }>();
  const subjectData = subject ? subjectSpecs[subject] : null;

  if (!subjectData) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="pt-24 pb-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-2xl font-heading font-bold text-brand">Subject not found</h1>
            <Button asChild variant="outline" className="mt-4">
              <Link to="/ial-subjects">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Subjects
              </Link>
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          {/* Back Button */}
          <Button asChild variant="ghost" className="mb-8 text-primary hover:text-primary/80">
            <Link to="/ial-subjects">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to IAL Subjects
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
              IAL {subjectData.name}
            </span>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-brand mb-4">
              {subjectData.name}{" "}
              <span className="inline-block px-3 py-1 border-2 border-[#FACC15] rounded-lg">
                Specification
              </span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto text-base md:text-lg">
              Explore the complete syllabus topics for IAL {subjectData.name}.
            </p>
          </motion.div>

          {/* Resource Cards */}
          <div className="max-w-3xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            <Link
              to={`/resources/ial/${subject}/units`}
              aria-label={`Open IAL ${subjectData.name} resources`}
              className="group block rounded-xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FACC15]"
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="h-full bg-brand-solid rounded-xl p-5 border-2 border-[#FACC15] cursor-pointer shadow-[0_6px_0_#FACC15] group-hover:-translate-y-0.5 group-hover:shadow-[0_8px_0_#FACC15] group-active:translate-y-1 group-active:shadow-[0_2px_0_#FACC15] transition-all flex items-center justify-between gap-4"
              >
                <div>
                  <h4 className="font-heading font-bold text-white text-base md:text-lg">
                    Available Resources
                  </h4>
                  <p className="text-white/80 text-sm mt-1">
                    Notes, videos, worksheets, formula booklet & cheatsheet
                  </p>
                </div>
                <span className="shrink-0 inline-flex items-center gap-1.5 rounded-lg bg-[#FACC15] px-3 py-2 text-sm font-bold text-[#1E3A8A] group-hover:bg-[#FDE047] transition-colors">
                  Open
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </motion.div>
            </Link>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="bg-brand-solid rounded-xl p-5"
            >
              <h4 className="font-heading font-bold text-white text-base md:text-lg">
                Quick Stats
              </h4>
              <p className="text-white/80 text-sm mt-1">
                {subjectData.topics.length} units • {subjectData.topics.reduce((acc, unit) => acc + unit.topics.length, 0)} topics
              </p>
            </motion.div>
          </div>

          {/* Download Specification Card */}
          {specPdfs[subject || ""] && (
            <motion.a
              href={specPdfs[subject || ""]}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="max-w-3xl mx-auto mb-8 block"
            >
              <div className="bg-card rounded-xl border-2 border-[#FACC15] p-4 sm:p-5 flex items-center justify-between gap-4 hover:shadow-[0_8px_30px_rgba(250,204,21,0.3)] hover:border-brand transition-all cursor-pointer group">
                <div>
                  <h4 className="font-heading font-bold text-brand text-base md:text-lg">
                    Download the Official Pearson Specification
                  </h4>
                  <p className="text-muted-foreground text-sm mt-1">
                    Complete IAL {subjectData?.name} syllabus document (PDF)
                  </p>
                </div>
                <div className="w-12 h-12 shrink-0 rounded-lg bg-[#FACC15]/20 flex items-center justify-center group-hover:bg-[#FACC15] transition-colors">
                  <Download className="w-6 h-6 text-brand" />
                </div>
              </div>
            </motion.a>
          )}

          {/* Topics */}
          <div className="max-w-3xl mx-auto space-y-6">
            {subjectData.topics.map((unit, index) => (
              <motion.div
                key={unit.unit}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 + 0.4 }}
                className="bg-card rounded-xl border-2 border-brand overflow-hidden hover:shadow-[0_8px_30px_rgba(250,204,21,0.3)] transition-all"
              >
                <div className="bg-brand/5 px-4 sm:px-6 py-4 border-b border-brand">
                  <h2 className="font-heading font-bold text-lg text-brand">
                    {unit.unit}
                  </h2>
                </div>
                <div className="p-4 sm:p-6">
                  <ul className="space-y-2">
                    {unit.topics.map((topic) => (
                      <li key={topic} className="flex items-start gap-3 text-muted-foreground hover:text-brand transition-colors cursor-pointer">
                        <ChevronRight className="w-4 h-4 mt-1 shrink-0 text-[#FACC15]" />
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default IALSubjectDetail;
