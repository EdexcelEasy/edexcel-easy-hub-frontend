import { motion } from "framer-motion";
import { ArrowLeft, Calculator, Dna, FlaskConical, Atom, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { igcseModularSubjects } from "@/data/modularPastPapers";

const icons = {
  "mathematics-a": Calculator,
  biology: Dna,
  chemistry: FlaskConical,
  physics: Atom,
};

const subjects = igcseModularSubjects.map((subject) => ({ ...subject, icon: icons[subject.slug] }));

const IGCSEModularPastPapers = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          {/* Back Button */}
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
            className="text-center mb-10 md:mb-16"
          >
            <span className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary font-medium text-sm mb-4">
              IGCSE Modular Past Papers
            </span>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-[#1E3A8A] mb-4">
              IGCSE Modular Past{" "}
              <span className="inline-block px-3 py-1 border-2 border-[#FACC15] rounded-lg">
                Papers
              </span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto text-base md:text-lg">
              Past examination papers and mark schemes for IGCSE Modular subjects, on Pearson's official website.
            </p>
          </motion.div>

          {/* Subjects List */}
          <div className="max-w-2xl mx-auto space-y-3">
            {subjects.map((subject, index) => (
              <a
                key={subject.slug}
                href={subject.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
                aria-label={`${subject.name} (Modular) past papers on Pearson (opens in a new tab)`}
              >
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                >
                  <div
                    className="flex items-center gap-4 bg-card rounded-xl p-4 border border-border hover:border-[#1E3A8A] hover:shadow-[0_8px_30px_rgba(250,204,21,0.3)] transition-all cursor-pointer group"
                  >
                    {/* Number */}
                    <span className="text-muted-foreground font-medium text-sm w-6">
                      {index + 1})
                    </span>

                    {/* Icon */}
                    <div className="w-10 h-10 shrink-0 rounded-lg border-2 border-[#1E3A8A]/20 flex items-center justify-center bg-background group-hover:border-[#1E3A8A]/40 transition-colors">
                      <subject.icon className="w-5 h-5 text-[#1E3A8A]" />
                    </div>

                    {/* Subject Name */}
                    <h3 className="font-heading font-semibold text-[#1E3A8A] text-lg flex-1">
                      {subject.name}
                    </h3>

                    <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-[#1E3A8A] transition-colors" />
                  </div>
                </motion.div>
              </a>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default IGCSEModularPastPapers;
