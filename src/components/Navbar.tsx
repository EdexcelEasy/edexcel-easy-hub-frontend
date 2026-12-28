import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import logo from "@/assets/logo.webp";
import { igcseModularSubjects } from "@/data/modularPastPapers";
import ThemeToggle from "@/components/ThemeToggle";
import { cn } from "@/lib/utils";

const igcseSubjects = [
  { name: "Chemistry", slug: "chemistry" },
  { name: "Physics", slug: "physics" },
  { name: "ICT", slug: "ict" },
  { name: "Computer Science", slug: "computer-science" },
  { name: "Mathematics A", slug: "mathematics-a" },
  { name: "Mathematics B", slug: "mathematics-b" },
  { name: "Further Pure Mathematics", slug: "further-pure-mathematics" },
  { name: "Biology", slug: "biology" },
  { name: "Human Biology", slug: "human-biology" },
];

const ialSubjects = [
  { name: "Chemistry", slug: "chemistry" },
  { name: "Physics", slug: "physics" },
  { name: "Mathematics", slug: "mathematics" },
  { name: "Further Mathematics", slug: "further-mathematics" },
  { name: "Biology", slug: "biology" },
  { name: "Information Technology", slug: "information-technology" },
  { name: "Computer Science", slug: "computer-science" },
];

// Subjects with past papers available
const igcsePastPaperSubjects = [
  { name: "Physics", slug: "physics" },
  { name: "Chemistry", slug: "chemistry" },
  { name: "Mathematics B", slug: "mathematics-b" },
  { name: "Mathematics A", slug: "mathematics-a" },
  { name: "Further Pure Mathematics", slug: "further-pure-mathematics" },
  { name: "Biology", slug: "biology" },
  { name: "Human Biology", slug: "human-biology" },
  { name: "ICT", slug: "ict" },
  { name: "Computer Science", slug: "computer-science" },
];

const ialPastPaperSubjects = [
  { name: "Physics", slug: "physics" },
  { name: "Mathematics", slug: "mathematics" },
  { name: "Biology", slug: "biology" },
  { name: "Information Technology", slug: "information-technology" },
  { name: "Computer Science", slug: "computer-science" },
];

// Grouped under "Study Resources"
const studyResources = [
  { name: "Booklets", to: "/booklets" },
  { name: "Worksheets", to: "/worksheets" },
  { name: "Recorded courses", to: "/recorded-courses" },
  { name: "Live courses", to: "/live-courses" },
  { name: "Predicted papers", to: "/predicted-papers" },
  { name: "Cheat sheets and formulas", to: "/cheatsheets" },
];

type MenuSection = "home" | "subjects" | "papers" | "study" | "instructors" | "blog";

/** Which menu item the current page belongs to, so the menu can show where the visitor is */
const getActiveSection = (pathname: string): MenuSection | null => {
  const [first, ...rest] = pathname.split("/").filter(Boolean);
  if (!first) return "home";
  if (first.endsWith("-past-papers")) return "papers";
  // /igcse/physics is a subject; /igcse/physics/Paper 1/2024 is one of its past papers
  if (first === "igcse" || first === "ial") return rest.length === 3 ? "papers" : "subjects";
  if (first === "igcse-subjects" || first === "ial-subjects" || first === "resources") return "subjects";
  if (studyResources.some((item) => item.to === `/${first}`)) return "study";
  if (first === "instructors") return "instructors";
  if (first === "blog") return "blog";
  return null;
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const location = useLocation();
  const navigate = useNavigate();
  const activeSection = getActiveSection(location.pathname);

  const desktopItemClass = (section?: MenuSection) =>
    cn(
      "text-sm font-medium border-b-2 py-1 transition-colors",
      section && section === activeSection
        ? "text-primary border-[#FACC15]"
        : "text-foreground/80 border-transparent hover:text-primary hover:border-[#FACC15]/60",
    );

  const mobileItemClass = (section?: MenuSection) =>
    cn(
      "text-sm font-medium border-l-4 -ml-4 pl-3 py-2 transition-colors",
      section && section === activeSection
        ? "text-primary border-[#FACC15] bg-[#FACC15]/10"
        : "text-foreground/80 border-transparent hover:text-primary",
    );

  // Also true for pages below it, such as a single worksheet
  const isCurrentStudyPage = (to: string) => location.pathname === to || location.pathname.startsWith(`${to}/`);

  const currentPage = (section: MenuSection) => (section === activeSection ? ("page" as const) : undefined);

  // Close an open dropdown once the visitor has moved to another page
  useEffect(() => setActiveDropdown(null), [location.pathname]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleSectionClick = (sectionId: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setIsOpen(false);
    if (location.pathname === "/") {
      // The open mobile menu locks page scrolling, so wait until it has been released
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 50);
    } else {
      navigate(`/#${sectionId}`);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-card/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-4 min-w-0">
            <Link to="/" className="flex items-center gap-2 shrink-0">
              <img src={logo} alt="Edexcel Easy" width={48} height={48} className="w-12 h-12 object-contain" />
              <span className="font-heading text-lg sm:text-xl font-bold text-brand whitespace-nowrap">
                Edexcel Easy
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-8 whitespace-nowrap">
            {/* Home */}
            <Link
              to="/"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className={desktopItemClass("home")}
              aria-current={currentPage("home")}
            >
              Home
            </Link>

            {/* Subjects Dropdown */}
            <div
              className="relative pb-2 -mb-2"
              onMouseEnter={() => setActiveDropdown("subjects")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                type="button"
                onClick={() => setActiveDropdown("subjects")}
                aria-expanded={activeDropdown === "subjects"}
                className={cn("flex items-center gap-1", desktopItemClass("subjects"))}
              >
                Subjects
                <ChevronDown className="w-4 h-4" />
              </button>

              <AnimatePresence>
                {activeDropdown === "subjects" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-0 w-72 bg-card border border-border rounded-xl shadow-lg z-50 overflow-hidden"
                  >
                    <div className="p-4">
                      {/* IGCSE Section */}
                      <div className="mb-4">
                        <Link
                          to="/igcse-subjects"
                          className="block font-heading font-bold text-brand mb-2 hover:text-primary"
                        >
                          IGCSE
                        </Link>
                        <div className="pl-3 space-y-1">
                          {igcseSubjects.map((subject) => (
                            <Link
                              key={subject.slug}
                              to={`/igcse/${subject.slug}`}
                              className="block text-sm text-muted-foreground hover:text-brand hover:underline transition-all py-1"
                            >
                              {subject.name}
                            </Link>
                          ))}
                        </div>
                      </div>

                      {/* Divider */}
                      <div className="border-t border-border my-3" />

                      {/* IAL Section */}
                      <div>
                        <Link
                          to="/ial-subjects"
                          className="block font-heading font-bold text-brand mb-2 hover:text-primary"
                        >
                          IAL
                        </Link>
                        <div className="pl-3 space-y-1">
                          {ialSubjects.map((subject) => (
                            <Link
                              key={subject.slug}
                              to={`/ial/${subject.slug}`}
                              className="block text-sm text-muted-foreground hover:text-brand hover:underline transition-all py-1"
                            >
                              {subject.name}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Past Papers Dropdown */}
            <div
              className="relative pb-2 -mb-2"
              onMouseEnter={() => setActiveDropdown("papers")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                type="button"
                onClick={() => setActiveDropdown("papers")}
                aria-expanded={activeDropdown === "papers"}
                className={cn("flex items-center gap-1", desktopItemClass("papers"))}
              >
                Past Papers
                <ChevronDown className="w-4 h-4" />
              </button>

              <AnimatePresence>
                {activeDropdown === "papers" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-0 w-72 max-h-[70vh] bg-card border border-border rounded-xl shadow-lg z-50 overflow-y-auto"
                  >
                    <div className="p-4">
                      {/* IGCSE Section */}
                      <div className="mb-4">
                        <Link
                          to="/igcse-past-papers"
                          className="block font-heading font-bold text-brand mb-2 hover:text-primary"
                        >
                          IGCSE
                        </Link>
                        <div className="pl-3 space-y-1">
                          {igcsePastPaperSubjects.map((subject) => (
                            <Link
                              key={subject.slug}
                              to={`/igcse-past-papers/${subject.slug}`}
                              className="block text-sm text-muted-foreground hover:text-brand hover:underline transition-all py-1"
                            >
                              {subject.name}
                            </Link>
                          ))}
                        </div>
                      </div>

                      {/* Divider */}
                      <div className="border-t border-border my-3" />

                      {/* IAL Section */}
                      <div>
                        <Link
                          to="/ial-past-papers"
                          className="block font-heading font-bold text-brand mb-2 hover:text-primary"
                        >
                          IAL
                        </Link>
                        <div className="pl-3 space-y-1">
                          {ialPastPaperSubjects.map((subject) => (
                            <Link
                              key={subject.slug}
                              to={`/ial-past-papers/${subject.slug}`}
                              className="block text-sm text-muted-foreground hover:text-brand hover:underline transition-all py-1"
                            >
                              {subject.name}
                            </Link>
                          ))}
                        </div>
                      </div>

                      {/* Divider */}
                      <div className="border-t border-border my-3" />

                      {/* IGCSE Modular Section */}
                      <div>
                        <Link
                          to="/igcse-modular-past-papers"
                          className="block font-heading font-bold text-brand mb-2 hover:text-primary"
                        >
                          IGCSE Modular
                        </Link>
                        <div className="pl-3 space-y-1">
                          {igcseModularSubjects.map((subject) => (
                            <Link
                              key={subject.slug}
                              to={`/igcse-modular-past-papers/${subject.slug}`}
                              className="block text-sm text-muted-foreground hover:text-brand hover:underline transition-all py-1"
                            >
                              {subject.name}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Study Resources Dropdown */}
            <div
              className="relative pb-2 -mb-2"
              onMouseEnter={() => setActiveDropdown("study")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                type="button"
                onClick={() => setActiveDropdown("study")}
                aria-expanded={activeDropdown === "study"}
                className={cn("flex items-center gap-1", desktopItemClass("study"))}
              >
                Study Resources
                <ChevronDown className="w-4 h-4" />
              </button>

              <AnimatePresence>
                {activeDropdown === "study" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-0 w-64 bg-card border border-border rounded-xl shadow-lg z-50 overflow-hidden"
                  >
                    <div className="p-2">
                      {studyResources.map((item) => (
                        <Link
                          key={item.to}
                          to={item.to}
                          aria-current={isCurrentStudyPage(item.to) ? "page" : undefined}
                          className={cn(
                            "block rounded-lg px-3 py-2.5 font-heading font-bold text-brand transition-colors hover:bg-[#FACC15]/10",
                            isCurrentStudyPage(item.to) && "bg-[#FACC15]/20",
                          )}
                        >
                          {item.name}
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Instructors */}
            <Link
              to="/instructors"
              className={desktopItemClass("instructors")}
              aria-current={currentPage("instructors")}
            >
              Instructors
            </Link>

            {/* Blog */}
            <Link
              to="/blog"
              className={desktopItemClass("blog")}
              aria-current={currentPage("blog")}
            >
              Blog
            </Link>

            {/* Contact */}
            <a
              href="/#contact"
              onClick={handleSectionClick("contact")}
              className={desktopItemClass()}
            >
              Contact
            </a>
          </div>

          <div className="flex items-center gap-1 lg:gap-0">
          <ThemeToggle className="lg:ml-6 xl:ml-8 shrink-0" />

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2.5 -mr-2.5 rounded-lg"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            {isOpen ? (
              <X className="w-6 h-6 text-foreground" />
            ) : (
              <Menu className="w-6 h-6 text-foreground" />
            )}
          </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-card border-b border-border max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain"
          >
            <div className="container mx-auto px-4 py-4 flex flex-col gap-3">
              <Link
                to="/"
                className={mobileItemClass("home")}
                aria-current={currentPage("home")}
                onClick={() => setIsOpen(false)}
              >
                Home
              </Link>
              
              {/* Mobile Subjects */}
              <div className="py-2">
                <span className={cn("block", mobileItemClass("subjects"))}>Subjects</span>
                <div className="pl-4 mt-1 space-y-1">
                  <Link
                    to="/igcse-subjects"
                    className="block py-1.5 text-sm font-bold text-brand"
                    onClick={() => setIsOpen(false)}
                  >
                    IGCSE
                  </Link>
                  <Link
                    to="/ial-subjects"
                    className="block py-1.5 text-sm font-bold text-brand"
                    onClick={() => setIsOpen(false)}
                  >
                    IAL
                  </Link>
                </div>
              </div>

              {/* Mobile Study Resources */}
              <div className="py-2">
                <span className={cn("block", mobileItemClass("study"))}>Study Resources</span>
                <div className="pl-4 mt-1 space-y-1">
                  {studyResources.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setIsOpen(false)}
                      aria-current={isCurrentStudyPage(item.to) ? "page" : undefined}
                      className={cn(
                        "block py-1.5 text-sm font-bold text-brand",
                        isCurrentStudyPage(item.to) && "underline decoration-[#FACC15] decoration-2 underline-offset-4",
                      )}
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              </div>

              <Link
                to="/instructors"
                onClick={() => setIsOpen(false)}
                className={mobileItemClass("instructors")}
                aria-current={currentPage("instructors")}
              >
                Instructors
              </Link>

              <Link
                to="/blog"
                onClick={() => setIsOpen(false)}
                className={mobileItemClass("blog")}
                aria-current={currentPage("blog")}
              >
                Blog
              </Link>

              {/* Mobile Past Papers */}
              <div className="py-2">
                <span className={cn("block", mobileItemClass("papers"))}>Past Papers</span>
                <div className="pl-4 mt-1 space-y-1">
                  <Link to="/igcse-past-papers" onClick={() => setIsOpen(false)} className="block py-1.5 text-sm font-bold text-brand">IGCSE</Link>
                  <div className="pl-3">
                    {igcsePastPaperSubjects.map((subject) => (
                      <Link
                        key={subject.slug}
                        to={`/igcse-past-papers/${subject.slug}`}
                        onClick={() => setIsOpen(false)}
                        className="block py-1.5 text-sm text-muted-foreground hover:text-brand"
                      >
                        {subject.name}
                      </Link>
                    ))}
                  </div>
                  <Link to="/ial-past-papers" onClick={() => setIsOpen(false)} className="block py-1.5 text-sm font-bold text-brand">IAL</Link>
                  <div className="pl-3">
                    {ialPastPaperSubjects.map((subject) => (
                      <Link
                        key={subject.slug}
                        to={`/ial-past-papers/${subject.slug}`}
                        onClick={() => setIsOpen(false)}
                        className="block py-1.5 text-sm text-muted-foreground hover:text-brand"
                      >
                        {subject.name}
                      </Link>
                    ))}
                  </div>
                  <Link to="/igcse-modular-past-papers" onClick={() => setIsOpen(false)} className="block py-1.5 text-sm font-bold text-brand mt-2">IGCSE Modular</Link>
                  <div className="pl-3">
                    {igcseModularSubjects.map((subject) => (
                      <Link
                        key={subject.slug}
                        to={`/igcse-modular-past-papers/${subject.slug}`}
                        onClick={() => setIsOpen(false)}
                        className="block py-1.5 text-sm text-muted-foreground hover:text-brand"
                      >
                        {subject.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              <a
                href="/#contact"
                className={mobileItemClass()}
                onClick={handleSectionClick("contact")}
              >
                Contact
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;