import { Link } from "react-router-dom";
import { MessageCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BookletGrid from "@/components/BookletGrid";
import { yearWiseBooklets } from "@/data/booklets";
import { getYearWiseBookletWhatsAppLink } from "@/lib/whatsapp";

const buttonClass =
  "inline-flex items-center justify-center gap-2 rounded-lg border-2 px-5 py-3 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FACC15]";

const YearWiseBooklets = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-28 pb-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10 md:mb-14">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-brand mb-4">
              Year-wise{" "}
              <span className="inline-block px-3 py-1 border-2 border-[#FACC15] rounded-lg">
                Booklets
              </span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto text-base md:text-lg">
              Past paper questions collected by exam year.
            </p>
          </div>

          {yearWiseBooklets.length > 0 ? (
            <BookletGrid booklets={yearWiseBooklets} />
          ) : (
            <div className="mx-auto max-w-xl rounded-2xl border-2 border-brand bg-card p-6 text-center sm:p-8">
              <h2 className="font-heading text-xl font-bold text-brand mb-2">Coming soon</h2>
              <p className="text-muted-foreground mb-6">
                Our year-wise booklets are not ready yet. Tell us your subject on WhatsApp, or see the chapter-wise
                booklets.
              </p>
              <div className="flex flex-col justify-center gap-3 sm:flex-row">
                <a
                  href={getYearWiseBookletWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${buttonClass} border-transparent bg-brand-solid text-white hover:bg-brand-solid/90`}
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  Ask on WhatsApp
                </a>
                <Link to="/booklets" className={`${buttonClass} border-brand/40 text-brand hover:border-brand`}>
                  Chapter-wise booklets
                </Link>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default YearWiseBooklets;
