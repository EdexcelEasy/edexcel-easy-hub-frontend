import { MessageCircle, Play } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SubjectChooser from "@/components/SubjectChooser";
import { getCourseWhatsAppLink } from "@/lib/whatsapp";

const recordedCourses = [
  {
    level: "IGCSE",
    title: "IT Fundamentals",
    description:
      "Master the foundations of IT, from hardware basics to software concepts and data representation.",
    videos: 24,
  },
  {
    level: "IGCSE",
    title: "ICT Essentials",
    description:
      "Comprehensive coverage of information systems, networking, and digital communication principles.",
    videos: 28,
  },
  {
    level: "IAL",
    title: "IT Advanced Topics",
    description: "Deep dive into programming, databases, cybersecurity, and emerging technologies.",
    videos: 32,
  },
];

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
              href="#subjects"
              className={`inline-flex items-center rounded-lg border-2 border-white/40 px-5 py-3 text-sm font-semibold text-white hover:border-white transition-colors ${focusRing}`}
            >
              Choose your subject
            </a>
          </div>
        </div>
      </div>
    </header>

    <main>
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Recorded courses, each shown as a paused video */}
          <section id="recorded" aria-labelledby="recorded-heading" className="scroll-mt-16 pt-14 md:pt-20">
            <h2 id="recorded-heading" className="font-heading text-2xl md:text-3xl font-bold text-brand mb-2">
              Recorded courses
            </h2>
            <p className="text-muted-foreground max-w-2xl mb-8">
              Video lessons to watch whenever you like. Start with one of these, or choose your subject below.
            </p>

            <div className="grid gap-6 md:grid-cols-3">
              {recordedCourses.map((course) => {
                const name = `${course.level} ${course.title}`;
                return (
                  <article key={name} className="flex flex-col rounded-2xl border-2 border-brand bg-card p-4">
                    <div className="relative aspect-video md:aspect-square lg:aspect-video rounded-xl overflow-hidden bg-[#172E6E] text-white p-5 flex flex-col justify-between">
                      <h3 className="font-heading font-bold text-xl md:text-lg lg:text-2xl leading-tight">
                        <span className="block text-[#FACC15]">{course.level}</span>
                        {course.title}
                      </h3>
                      <div>
                        <p className="flex items-center gap-2 text-sm font-medium text-white/90 mb-3">
                          <Play className="w-4 h-4 text-[#FACC15]" fill="currentColor" aria-hidden="true" />
                          {course.videos} videos
                        </p>
                        <div aria-hidden="true" className="relative h-1 rounded-full bg-white/25">
                          <span className="absolute -top-1 left-0 w-3 h-3 rounded-full bg-[#FACC15]" />
                        </div>
                      </div>
                    </div>

                    <p className="text-muted-foreground text-sm leading-relaxed mt-4 mb-5 flex-1">
                      {course.description}
                    </p>
                    <a
                      href={getCourseWhatsAppLink(`recorded ${name}`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Enrol in ${name} on WhatsApp`}
                      className={`inline-flex items-center justify-center gap-2 rounded-lg bg-brand-solid px-5 py-3 text-sm font-semibold text-white hover:bg-brand-solid/90 transition-colors ${focusRing}`}
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      Enrol
                    </a>
                  </article>
                );
              })}
            </div>
          </section>
        </div>
      </div>

      {/* Every subject, as a recorded course or as live classes */}
      <section
        id="subjects"
        aria-labelledby="subjects-heading"
        className="scroll-mt-16 mt-14 md:mt-20 py-12 md:py-16 bg-[#FACC15]/15 dark:bg-[#FACC15]/5 border-t-4 border-[#FACC15]"
      >
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 id="subjects-heading" className="font-heading text-2xl md:text-3xl font-bold text-brand mb-2">
              Find your subject
            </h2>
            <p className="text-foreground/80 max-w-2xl mb-6">
              Choose a subject, then buy the recorded course or join the live classes.
            </p>
            <SubjectChooser />
          </div>
        </div>
      </section>
    </main>

    <Footer />
  </div>
);

export default BuyCourses;
