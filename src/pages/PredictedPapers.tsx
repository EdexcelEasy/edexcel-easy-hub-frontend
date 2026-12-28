import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import WorksheetCover from "@/components/WorksheetCover";
import { getPredictedPapers, subjectLabelOf } from "@/data/paidWorksheets";

// Papers come from src/data/paidWorksheets.ts: any paid worksheet marked isPredictedPaper shows up here.
const PredictedPapers = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <header className="pt-28 pb-14 md:pb-16 bg-gradient-to-br from-[#1E3A8A] via-[#1E40AF] to-[#2563EB]">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-white leading-tight mb-4">
            Predicted{" "}
            <span className="inline-block px-3 py-1 border-2 border-[#FACC15] rounded-lg text-[#FACC15]">papers</span>
          </h1>
          <p className="text-white/85 text-base md:text-lg max-w-2xl">
            Full papers written by Edexcel Easy in the style of the real exam, to practise with before the day.
          </p>
        </div>
      </div>
    </header>

    <main className="container mx-auto px-4 py-12 md:py-16">
      <ul className="max-w-6xl mx-auto grid gap-6 xl:grid-cols-2">
        {getPredictedPapers().map((entry) => {
          const subject = subjectLabelOf(entry);
          return (
            <li key={entry.path}>
              <Link
                to={entry.path}
                className="group flex h-full flex-col gap-6 rounded-2xl border-2 border-brand bg-card p-5 sm:flex-row sm:items-center focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FACC15]"
              >
                <WorksheetCover ws={entry.ws} size="sm" className="mx-auto max-w-[15rem] shrink-0 sm:mx-0 sm:w-60" />
                <div>
                  <h2 className="font-heading text-xl font-bold text-brand">
                    {subject} {entry.name}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{entry.ws.intro}</p>
                  {entry.ws.price && (
                    <p className="mt-4 font-heading text-2xl font-bold text-brand">{entry.ws.price}</p>
                  )}
                  <p className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand group-hover:underline underline-offset-4">
                    View paper <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </p>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </main>
    <Footer />
  </div>
);

export default PredictedPapers;
