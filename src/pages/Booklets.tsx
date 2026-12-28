import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BookletGrid from "@/components/BookletGrid";
import { chapterWiseBooklets } from "@/data/booklets";

const Booklets = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-28 pb-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10 md:mb-14">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-brand mb-4">
              Chapter-wise{" "}
              <span className="inline-block px-3 py-1 border-2 border-[#FACC15] rounded-lg">
                Booklets
              </span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto text-base md:text-lg">
              Browse our chapter-wise worksheet booklets. Click any booklet to view pricing.
            </p>
          </div>

          <BookletGrid booklets={chapterWiseBooklets} />
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Booklets;
