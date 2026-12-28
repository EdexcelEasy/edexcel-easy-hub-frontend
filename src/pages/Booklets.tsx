import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import p1 from "@/assets/booklets/p1.webp";
import p2 from "@/assets/booklets/p2.webp";
import p3 from "@/assets/booklets/p3.webp";
import p4 from "@/assets/booklets/p4.webp";

const booklets = [
  { title: "Pure Mathematics 1 [P1]", img: p1 },
  { title: "Pure Mathematics 2 [P2]", img: p2 },
  { title: "Pure Mathematics 3 [P3]", img: p3 },
  { title: "Pure Mathematics 4 [P4]", img: p4 },
];

const Booklets = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-28 pb-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10 md:mb-14">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-brand mb-4">
              Chapterwise{" "}
              <span className="inline-block px-3 py-1 border-2 border-[#FACC15] rounded-lg">
                Booklets
              </span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto text-base md:text-lg">
              Browse our chapterwise worksheet booklets. Click any booklet to view pricing.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 max-w-5xl mx-auto">
            {booklets.map((b) => (
              <Link
                key={b.title}
                to="/pricing"
                className="group rounded-xl border-2 border-brand overflow-hidden bg-card hover:shadow-[0_8px_30px_rgba(250,204,21,0.4)] transition-all"
                aria-label={`${b.title} – view pricing`}
              >
                <div className="aspect-[3/4] overflow-hidden bg-muted">
                  <img
                    src={b.img}
                    alt={`${b.title} booklet cover`}
                    decoding="async"
                    width={256}
                    height={362}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-3 text-center">
                  <h2 className="font-heading font-semibold text-sm text-brand">{b.title}</h2>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Booklets;
