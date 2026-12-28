import { Play } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LiveClassChooser from "@/components/LiveClassChooser";
import RecordedCourses from "@/components/RecordedCourses";

const focusRing = "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FACC15]";

const BuyCourses = () => (
  <div className="min-h-screen bg-background">
    <Navbar />

    {/* Header band, in the same style as the blog */}
    <header className="pt-28 pb-14 md:pb-16 bg-gradient-to-br from-[#1E3A8A] via-[#1E40AF] to-[#2563EB]">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-white leading-tight mb-4">
            IGCSE and IAL{" "}
            <span className="inline-block px-3 py-1 border-2 border-[#FACC15] rounded-lg text-[#FACC15]">
              Courses
            </span>
          </h1>
          <p className="text-white/85 text-base md:text-lg max-w-2xl mb-8">
            Buy a recorded course and watch it at your own pace, or join our live classes. Every subject comes both ways.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="#recorded"
              className={`inline-flex items-center gap-2 rounded-lg bg-[#FACC15] px-5 py-3 text-sm font-semibold text-[#1E3A8A] hover:bg-[#FDE047] transition-colors ${focusRing}`}
            >
              <Play className="w-4 h-4" fill="currentColor" aria-hidden="true" />
              Recorded courses
            </a>
            <a
              href="#live"
              className={`inline-flex items-center rounded-lg border-2 border-white/40 px-5 py-3 text-sm font-semibold text-white hover:border-white transition-colors ${focusRing}`}
            >
              Live classes
            </a>
          </div>
        </div>
      </div>
    </header>

    <main>
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Recorded courses, filtered by subject */}
          <section id="recorded" aria-labelledby="recorded-heading" className="scroll-mt-16 pt-14 md:pt-20">
            <h2 id="recorded-heading" className="font-heading text-2xl md:text-3xl font-bold text-brand mb-2">
              Recorded courses
            </h2>
            <p className="text-muted-foreground max-w-2xl mb-6">
              Video lessons to watch whenever you like. Choose a subject to see its courses and prices.
            </p>
            <RecordedCourses />
          </section>
        </div>
      </div>

      {/* Live classes, on a yellow tint so the two ways to learn read as separate choices */}
      <section
        id="live"
        aria-labelledby="live-heading"
        className="scroll-mt-16 mt-14 md:mt-20 py-12 md:py-16 bg-[#FACC15]/15 dark:bg-[#FACC15]/5 border-t-4 border-[#FACC15]"
      >
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 id="live-heading" className="font-heading text-2xl md:text-3xl font-bold text-brand mb-2">
              Live classes
            </h2>
            <p className="text-foreground/80 max-w-2xl mb-6">
              Learn with a teacher in real time. Choose your subject to ask about class times and fees on WhatsApp.
            </p>
            <LiveClassChooser />
          </div>
        </div>
      </section>
    </main>

    <Footer />
  </div>
);

export default BuyCourses;
