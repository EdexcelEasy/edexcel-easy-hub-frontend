import { motion } from "framer-motion";
import { ArrowLeft, ChevronRight, Download } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { igcseSpecs as subjectSpecs } from "@/data/subjectSpecs";

// Official Pearson specification PDFs (linked straight to qualifications.pearson.com)
const specPdfs: Record<string, string> = {
  physics:
    "https://qualifications.pearson.com/content/dam/pdf/International%20GCSE/Physics/2017/specification-and-sample-assessments/international-gcse-physics-2017-specification.pdf",
  chemistry:
    "https://qualifications.pearson.com/content/dam/pdf/International%20GCSE/Chemistry/2017/specification-and-sample-assessments/international-gcse-chemistry-2017-specification.pdf",
  biology:
    "https://qualifications.pearson.com/content/dam/pdf/International%20GCSE/Biology/2017/specification-and-sample-assessments/international-gcse-biology-2017-specification1.pdf",
  "human-biology":
    "https://qualifications.pearson.com/content/dam/pdf/International%20GCSE/Human%20Biology/2017/specification-and-sample-assessment/international-gcse-human-biology-2017-spec.pdf",
  "computer-science":
    "https://qualifications.pearson.com/content/dam/pdf/International%20GCSE/computer-science/2017/specification-and-sample-assessments/international-gcse-in-Computer-Science-Specification.pdf",
  ict:
    "https://qualifications.pearson.com/content/dam/pdf/International%20GCSE/Information%20and%20Communication%20Technology/2017/Specification%20and%20sample%20assessments/international-gcse-in-ict-spec.pdf",
  "mathematics-a":
    "https://qualifications.pearson.com/content/dam/pdf/International%20GCSE/Mathematics%20A/2016/Specification%20and%20sample%20assessments/international-gcse-in-mathematics-spec-a.pdf",
  "mathematics-b":
    "https://qualifications.pearson.com/content/dam/pdf/International%20GCSE/Mathematics%20B/2016/Specification%20and%20sample%20assessments/international-gcse-in-mathematics-spec-b.pdf",
  "further-pure-mathematics":
    "https://qualifications.pearson.com/content/dam/pdf/International%20GCSE/Further%20Pure%20Mathematics/2016/Specification%20and%20sample%20assessments/international-gcse-in-further-pure-mathematics-spec.pdf",
};

const IGCSESubjectDetail = () => {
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
              <Link to="/igcse-subjects">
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
            <Link to="/igcse-subjects">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to IGCSE Subjects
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
              IGCSE {subjectData.name}
            </span>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-brand mb-4">
              {subjectData.name}{" "}
              <span className="inline-block px-3 py-1 border-2 border-[#FACC15] rounded-lg">
                Specification
              </span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto text-base md:text-lg">
              Explore the complete syllabus topics for IGCSE {subjectData.name}.
            </p>
          </motion.div>

          {/* Resource Cards */}
          <div className="max-w-3xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            <Link to={`/resources/igcse/${subject}`}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="bg-brand-solid rounded-xl p-5 cursor-pointer hover:bg-brand-solid/90 transition-colors"
              >
                <h4 className="font-heading font-bold text-white text-base md:text-lg">
                  Available Resources
                </h4>
                <p className="text-white/80 text-sm mt-1">
                  Notes, videos, worksheets, formula booklet & cheatsheet
                </p>
              </motion.div>
            </Link>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="bg-brand-solid rounded-xl p-5 cursor-pointer hover:bg-brand-solid/90 transition-colors"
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
                    Complete IGCSE {subjectData?.name} syllabus document (PDF)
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

export default IGCSESubjectDetail;