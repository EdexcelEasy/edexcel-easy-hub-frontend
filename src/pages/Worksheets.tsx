import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WorksheetCover from "@/components/WorksheetCover";
import { getPaidWorksheetGroups } from "@/data/paidWorksheets";

// Every worksheet on sale, one section per level and subject (IAL Physics, IGCSE Chemistry...).
// Sections come from src/data/paidWorksheets.ts: add a worksheet there and it shows up here,
// with a new section if it is the first one for its subject.

const Worksheets = () => {
  const groups = getPaidWorksheetGroups();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          <Button asChild variant="ghost" className="mb-8 text-primary hover:text-primary/80">
            <Link to="/">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Link>
          </Button>

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10 md:mb-14"
          >
            <span className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary font-medium text-sm mb-4">
              IGCSE &amp; IAL
            </span>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-brand mb-4">
              Our{" "}
              <span className="inline-block px-3 py-1 border-2 border-[#FACC15] rounded-lg">Worksheets</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto text-base md:text-lg">
              Every Edexcel Easy worksheet in one place, sorted by subject. Open a worksheet to see what's inside
              and buy it.
            </p>
          </motion.div>

          {/* Jump to a subject, once there is more than one */}
          {groups.length > 1 && (
            <nav aria-label="Subjects" className="flex flex-wrap justify-center gap-2 mb-10 md:mb-14">
              {groups.map((group) => (
                <a
                  key={group.id}
                  href={`#${group.id}`}
                  className="rounded-full border border-brand/20 bg-card px-4 py-1.5 text-sm font-medium text-brand hover:border-[#FACC15] hover:bg-[#FACC15]/10 transition-colors"
                >
                  {group.levelLabel} {group.subjectLabel}
                </a>
              ))}
            </nav>
          )}

          <div className="max-w-5xl mx-auto space-y-10 md:space-y-14">
            {groups.map((group, gi) => (
              <motion.section
                key={group.id}
                id={group.id}
                aria-labelledby={`${group.id}-heading`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 + gi * 0.1 }}
                className="scroll-mt-24 rounded-2xl bg-card border border-brand/15 shadow-sm p-6 sm:p-8"
              >
                <div className="flex flex-wrap items-end justify-between gap-3 mb-6 sm:mb-8 border-b border-border pb-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground mb-1">
                      {group.levelLabel}
                    </p>
                    <h2 id={`${group.id}-heading`} className="font-heading font-bold text-2xl md:text-3xl text-brand">
                      {group.levelLabel} {group.subjectLabel}
                    </h2>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {group.worksheets.length} {group.worksheets.length === 1 ? "worksheet" : "worksheets"}
                  </span>
                </div>

                <div className="grid grid-cols-1 min-[420px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8 justify-items-center">
                  {group.worksheets.map((entry) => (
                    <Link
                      key={entry.path}
                      to={entry.path}
                      className="group block w-full max-w-[240px] rounded-2xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FACC15]"
                    >
                      <WorksheetCover
                        ws={entry.ws}
                        size="sm"
                        showPaid
                        className="transition-transform group-hover:-translate-y-1"
                      />
                      <div className="mt-4 text-center">
                        <h3 className="font-heading font-semibold text-base text-brand">{entry.name}</h3>
                        <p className="mt-1 inline-flex items-center gap-1 text-sm text-muted-foreground group-hover:text-primary transition-colors">
                          View worksheet <ArrowRight className="w-3.5 h-3.5" />
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </motion.section>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Worksheets;
