import { Link } from "react-router-dom";
import type { Booklet } from "@/data/booklets";

/** Booklet covers, each opening the pricing page */
const BookletGrid = ({ booklets }: { booklets: Booklet[] }) => (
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
);

export default BookletGrid;
