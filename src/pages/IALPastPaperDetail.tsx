import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ChevronDown, FileText } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getIalUnits, getIalYears, ialSubjectNames as subjectNames, paperPath } from "@/data/pastPaperSeries";

const IALPastPaperDetail = () => {
  const { subject } = useParams<{ subject: string }>();
  const subjectName = subjectNames[subject || ""] || subject;
  const units = getIalUnits(subject || "");
  const years = getIalYears(subject || "");
  const [expandedUnit, setExpandedUnit] = useState<string | null>(null);

  const toggleUnit = (unitId: string) => {
    setExpandedUnit(expandedUnit === unitId ? null : unitId);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          {/* Back Button */}
          <Button asChild variant="ghost" className="mb-8 text-primary hover:text-primary/80">
            <Link to="/ial-past-papers">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to IAL Past Papers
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
              IAL Past Papers
            </span>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-brand mb-4">
              {subjectName} Past{" "}
              <span className="inline-block px-3 py-1 border-2 border-[#FACC15] rounded-lg">
                Papers
              </span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto text-base md:text-lg">
              Edexcel International A Level {subjectName} past papers and mark schemes, unit by unit. Select a unit to view
              available past papers for {subjectName}.
            </p>
            {subject === "computer-science" && (
              <p className="text-muted-foreground max-w-2xl mx-auto text-sm mt-3">
                This is a new subject, and its first exams are in June 2027. Until then, practise with Pearson's official sample papers.
              </p>
            )}
            {subject && subjectNames[subject] && (
              <p className="mt-3 text-sm">
                <Link to={`/ial/${subject}`} className="text-primary underline underline-offset-4 hover:text-primary/80">
                  See the IAL {subjectName} specification and units
                </Link>
              </p>
            )}
          </motion.div>

          {/* Units Grid */}
          <div className="max-w-3xl mx-auto space-y-4">
            {units.map((unit, index) => (
              <motion.div
                key={unit.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <div
                  onClick={() => toggleUnit(unit.id)}
                  className={`bg-card rounded-xl border-2 overflow-hidden transition-all cursor-pointer ${
                    expandedUnit === unit.id
                      ? "border-brand shadow-[0_8px_30px_rgba(250,204,21,0.3)]"
                      : "border-border hover:border-brand"
                  }`}
                >
                  {/* Unit Header */}
                  <div className="flex items-center gap-3 sm:gap-4 p-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 rounded-lg bg-brand/10 flex items-center justify-center">
                      <FileText className="w-6 h-6 text-brand" />
                    </div>
                    <h3 className="font-heading font-bold text-lg sm:text-xl text-brand flex-1 min-w-0">
                      {unit.name}
                    </h3>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 text-brand transition-transform ${
                        expandedUnit === unit.id ? "rotate-180" : ""
                      }`}
                    />
                  </div>

                  {/* Expanded Years List */}
                  <AnimatePresence>
                    {expandedUnit === unit.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="px-4 pb-4 space-y-2">
                          {years.map((year, yearIndex) => (
                            <Link
                              key={`${unit.id}-${yearIndex}`}
                              to={paperPath("ial", subject || "", unit.name, year)}
                            >
                              <div className="flex items-center gap-3 p-3 rounded-lg border border-border hover:border-brand hover:bg-muted/30 transition-all cursor-pointer group">
                                <span className="text-muted-foreground text-sm w-6">
                                  {yearIndex + 1}.
                                </span>
                                <span className="font-medium text-foreground group-hover:text-brand transition-colors">
                                  {year}
                                </span>
                              </div>
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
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

export default IALPastPaperDetail;
