import { motion } from "framer-motion";
import { ArrowLeft, Asterisk } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import NotFound from "./NotFound";
import { getPaidWorksheet, whatsappBuyUrl } from "@/data/paidWorksheets";

const PaidWorksheetDetail = () => {
  const { curriculum, subject, unit, slug } = useParams<{
    curriculum: string;
    subject: string;
    unit: string;
    slug: string;
  }>();

  const ws = getPaidWorksheet(curriculum, subject, unit, slug);
  if (!ws) return <NotFound />;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20">
        {/* Hero */}
        <section className="bg-[#1E3A8A] text-white">
          <div className="container mx-auto px-4 pt-6 pb-14 md:pb-20">
            <Button
              asChild
              variant="ghost"
              className="mb-6 md:mb-10 -ml-3 text-white/80 hover:text-white hover:bg-white/10"
            >
              <Link to={`/worksheets/${curriculum}/${subject}/unit/${unit}`}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Unit {unit} worksheets
              </Link>
            </Button>

            <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-10 lg:gap-16 items-center max-w-5xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <p className="text-xs md:text-sm font-semibold tracking-[0.2em] uppercase text-white/80 mb-4">
                  {ws.eyebrow}
                </p>
                <h1 className="font-heading font-extrabold leading-[1.05] text-4xl sm:text-5xl lg:text-6xl mb-6">
                  {ws.headingLine1}
                  <br />
                  <span className="text-[#BFDBFE]">{ws.headingHighlight}</span> {ws.headingRest}
                </h1>
                <p className="text-white/90 text-base md:text-lg leading-relaxed max-w-xl mb-8">
                  {ws.intro}
                </p>
                <a
                  href={whatsappBuyUrl(ws.buyMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-xl bg-[#FACC15] px-10 py-4 font-heading font-bold text-lg text-[#1E293B] shadow-[0_10px_30px_rgba(0,0,0,0.25)] hover:bg-[#FDE047] hover:-translate-y-0.5 transition-all"
                >
                  Click to buy
                </a>
                <p className="mt-3 text-white/90 text-sm md:text-base">· one-time payment</p>
              </motion.div>

              {/* Cover card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="mx-auto w-full max-w-[320px] aspect-[3/4] rounded-2xl border border-white/30 bg-gradient-to-br from-[#2F4FB0] via-[#3F68C8] to-[#5B8DE0] p-7 flex flex-col shadow-[0_20px_50px_rgba(0,0,0,0.35)]"
                aria-hidden="true"
              >
                <p className="font-heading font-extrabold text-2xl leading-tight">
                  {ws.headingLine1}
                  <br />
                  <span className="text-[#BFDBFE]">{ws.headingHighlight}</span>
                  <br />
                  {ws.headingRest}
                </p>
                <Asterisk className="w-16 h-16 mt-10 text-[#DBEAFE]" strokeWidth={3} />
                <p className="mt-auto text-sm font-semibold">{ws.coverFacts}</p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* What you get */}
        <section className="container mx-auto px-4 py-14 md:py-20">
          <div className="max-w-2xl mx-auto">
            <h2 className="font-heading font-extrabold text-3xl text-[#1E3A8A] mb-8">What you get</h2>
            <ol className="space-y-5">
              {ws.whatYouGet.map((item, i) => (
                <li key={item} className="flex items-baseline gap-4 text-base md:text-lg text-foreground">
                  <span className="font-heading font-extrabold text-xl text-[#1E3A8A] w-5 shrink-0">
                    {i + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default PaidWorksheetDetail;
