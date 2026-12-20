import { motion } from "framer-motion";
import { ArrowLeft, FileText, CheckSquare } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import NotFound from "@/pages/NotFound";
import { getModularSubject } from "@/data/modularPastPapers";

const FileLink = ({ href, label, icon: Icon, title }: { href?: string; label: string; icon: typeof FileText; title: string }) =>
  href ? (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${title} ${label} (opens Pearson's PDF in a new tab)`}
      className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border-2 border-brand text-brand text-sm font-medium hover:bg-[#FACC15]/20 hover:border-[#FACC15] transition-colors"
    >
      <Icon className="w-4 h-4" />
      {label}
    </a>
  ) : (
    <span className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-border text-muted-foreground text-sm opacity-60">
      <Icon className="w-4 h-4" />
      {label} not yet available
    </span>
  );

const IGCSEModularPastPaperDetail = () => {
  const { subject } = useParams<{ subject: string }>();
  const data = getModularSubject(subject);
  if (!data) return <NotFound />;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          <Button asChild variant="ghost" className="mb-8 text-primary hover:text-primary/80">
            <Link to="/igcse-modular-past-papers">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to IGCSE Modular Past Papers
            </Link>
          </Button>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10 md:mb-16"
          >
            <span className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary font-medium text-sm mb-4">
              IGCSE Modular Past Papers
            </span>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-brand mb-4">
              {data.name} (Modular) Past{" "}
              <span className="inline-block px-3 py-1 border-2 border-[#FACC15] rounded-lg">Papers</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto text-base md:text-lg">
              Edexcel International GCSE {data.name} Modular ({data.code}) question papers and mark schemes. Every file
              opens on Pearson's official website. Papers from the last few months stay locked by Pearson for teachers, so
              they appear here once Pearson makes them public.
            </p>
          </motion.div>

          <div className="max-w-3xl mx-auto space-y-8">
            {data.series.map((series, si) => (
              <motion.section
                key={series.series}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: si * 0.1 }}
                className="bg-card rounded-xl p-4 sm:p-6 border-2 border-brand"
              >
                <h2 className="font-heading font-bold text-xl sm:text-2xl text-brand mb-4 flex items-center gap-3">
                  <span className="w-10 h-10 rounded-lg bg-brand/10 flex items-center justify-center">
                    <FileText className="w-5 h-5 text-brand" />
                  </span>
                  {series.series}
                </h2>
                <ul className="space-y-3">
                  {series.papers.map((paper) => {
                    const title = `${data.name} ${paper.name} (${paper.code}), ${series.series}`;
                    return (
                      <li
                        key={paper.code}
                        className="flex flex-col sm:flex-row sm:items-center gap-3 p-3 rounded-lg border border-border"
                      >
                        <div className="flex-1">
                          <p className="font-medium text-foreground">{paper.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {paper.code} · {series.series}
                          </p>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          <FileLink href={paper.qp} label="Question Paper" icon={FileText} title={title} />
                          <FileLink href={paper.ms} label="Mark Scheme" icon={CheckSquare} title={title} />
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </motion.section>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default IGCSEModularPastPaperDetail;
