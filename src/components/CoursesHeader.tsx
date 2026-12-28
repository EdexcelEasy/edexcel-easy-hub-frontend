import { Link } from "react-router-dom";

interface CoursesHeaderProps {
  /** Shown before the highlighted word, e.g. "Recorded" */
  title: string;
  description: string;
  /** The other courses page, so visitors can switch between recorded and live */
  otherPage: { name: string; to: string };
}

/** Header band of the recorded and live courses pages, in the same style as the blog */
const CoursesHeader = ({ title, description, otherPage }: CoursesHeaderProps) => (
  <header className="pt-28 pb-14 md:pb-16 bg-gradient-to-br from-[#1E3A8A] via-[#1E40AF] to-[#2563EB]">
    <div className="container mx-auto px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="font-heading text-4xl md:text-5xl font-bold text-white leading-tight mb-4">
          {title}{" "}
          <span className="inline-block px-3 py-1 border-2 border-[#FACC15] rounded-lg text-[#FACC15]">courses</span>
        </h1>
        <p className="text-white/85 text-base md:text-lg max-w-2xl mb-8">{description}</p>
        <Link
          to={otherPage.to}
          className="inline-flex items-center rounded-lg border-2 border-white/40 px-5 py-3 text-sm font-semibold text-white hover:border-white transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FACC15]"
        >
          {otherPage.name}
        </Link>
      </div>
    </div>
  </header>
);

export default CoursesHeader;
