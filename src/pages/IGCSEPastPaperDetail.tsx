import { motion } from "framer-motion";
import { ArrowLeft, FileText } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getIgcsePaperYears, IGCSE_CODES, igcseSubjectNames as subjectNames, paperPath } from "@/data/pastPaperSeries";

const IGCSEPastPaperDetail = () => {
  const { subject } = useParams<{ subject: string }>();
  const subjectName = subjectNames[subject || ""] || subject;

  const paperYears = getIgcsePaperYears(subject);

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
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-brand mb-4">
              {subjectName} Past <span className="inline-block px-3 py-1 border-2 border-[#FACC15] rounded-lg">Papers</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto text-base md:text-lg">
              Edexcel International GCSE {subjectName}
              {subject && IGCSE_CODES[subject] ? ` (${IGCSE_CODES[subject]})` : ""} past papers and mark schemes
              {subject === "ict" ? ", with the Paper 2 data files" : ""}
              {subject === "computer-science" ? ", with examiner reports" : ""}. Every file opens on Pearson's official website.
            </p>
            {subject && subjectNames[subject] && (
              <p className="mt-3 text-sm">
                <Link to={`/igcse/${subject}`} className="text-primary underline underline-offset-4 hover:text-primary/80">
                  See the IGCSE {subjectName} specification and topics
                </Link>
              </p>
            )}
          </motion.div>

          {/* Papers Grid */}
          <div className="grid md:grid-cols-2 gap-6 md:gap-8 max-w-4xl mx-auto">
            {/* Paper 1 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="bg-card rounded-xl p-4 sm:p-6 border-2 border-brand"
            >
              <h2 className="font-heading font-bold text-xl sm:text-2xl text-brand mb-4 sm:mb-6 flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-brand/10 flex items-center justify-center">
                  <FileText className="w-5 h-5 text-brand" />
                </div>
                Paper 1
              </h2>
              <div className="space-y-2">
                {paperYears.map((year, index) => (
                  <Link key={`paper1-${index}`} to={paperPath("igcse", subject || "", "Paper 1", year)}>
                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.03 }}
                      className="flex items-center gap-3 p-3 rounded-lg border border-border hover:border-brand hover:bg-muted/30 transition-all cursor-pointer group"
                    >
                      <span className="text-muted-foreground text-sm w-6">{index + 1}.</span>
                      <span className="font-medium text-foreground group-hover:text-brand transition-colors">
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
              className="bg-card rounded-xl p-4 sm:p-6 border-2 border-brand"
            >
              <h2 className="font-heading font-bold text-xl sm:text-2xl text-brand mb-4 sm:mb-6 flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-brand/10 flex items-center justify-center">
                  <FileText className="w-5 h-5 text-brand" />
                </div>
                Paper 2
              </h2>
              <div className="space-y-2">
                {paperYears.map((year, index) => (
                  <Link key={`paper2-${index}`} to={paperPath("igcse", subject || "", "Paper 2", year)}>
                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.03 }}
                      className="flex items-center gap-3 p-3 rounded-lg border border-border hover:border-brand hover:bg-muted/30 transition-all cursor-pointer group"
                    >
                      <span className="text-muted-foreground text-sm w-6">{index + 1}.</span>
                      <span className="font-medium text-foreground group-hover:text-brand transition-colors">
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
