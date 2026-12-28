import {
  Atom,
  Calculator,
  Code,
  Dna,
  FlaskConical,
  MessageCircle,
  Monitor,
  Pi,
  Play,
  type LucideIcon,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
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

const levels: { id: string; name: string; note: string; subjects: { name: string; icon: LucideIcon }[] }[] = [
  {
    id: "IGCSE",
    name: "IGCSE courses",
    note: "For students aged 14 to 16",
    subjects: [
      { name: "Physics", icon: Atom },
      { name: "Chemistry", icon: FlaskConical },
      { name: "Maths B", icon: Calculator },
      { name: "Maths A", icon: Calculator },
      { name: "Further Pure Maths", icon: Pi },
      { name: "ICT", icon: Monitor },
      { name: "Computer Science", icon: Code },
    ],
  },
  {
    id: "IAL",
    name: "IAL courses",
    note: "International A Level",
    subjects: [
      { name: "Physics", icon: Atom },
      { name: "Maths", icon: Calculator },
      { name: "Chemistry", icon: FlaskConical },
      { name: "IT", icon: Monitor },
      { name: "Biology", icon: Dna },
    ],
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
            Watch recorded IT and ICT lessons at your own pace, or pick your subject and message us on WhatsApp to
            enrol.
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
              Courses by subject
            </a>
          </div>
        </div>
      </div>
    </header>

    <main className="container mx-auto px-4">
      <div className="max-w-6xl mx-auto">
        {/* Recorded courses, each shown as a paused video */}
        <section id="recorded" aria-labelledby="recorded-heading" className="scroll-mt-16 pt-14 md:pt-20">
          <h2 id="recorded-heading" className="font-heading text-2xl md:text-3xl font-bold text-brand mb-2">
            Recorded IT and ICT courses
          </h2>
          <p className="text-muted-foreground max-w-2xl mb-8">
            Video lessons covering the IGCSE and IAL IT and ICT curricula.
          </p>

          <div className="grid gap-x-6 gap-y-10 md:grid-cols-3">
            {recordedCourses.map((course) => {
              const name = `${course.level} ${course.title}`;
              return (
                <article key={name} className="flex flex-col">
                  <div className="relative aspect-video md:aspect-[4/3] lg:aspect-video rounded-xl overflow-hidden bg-[#172E6E] text-white p-5 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-heading font-bold text-xl md:text-lg lg:text-2xl leading-tight">
                        <span className="block text-[#FACC15]">{course.level}</span>
                        {course.title}
                      </h3>
                      <Play className="shrink-0 w-7 h-7 text-[#FACC15]" fill="currentColor" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white/90 mb-2">{course.videos} videos</p>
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
                    Enrol on WhatsApp
                  </a>
                </article>
              );
            })}
          </div>
        </section>

        {/* Every subject, one tap from a WhatsApp enquiry */}
        <section id="subjects" aria-labelledby="subjects-heading" className="scroll-mt-16 pt-16 md:pt-24 pb-20 md:pb-24">
          <h2 id="subjects-heading" className="font-heading text-2xl md:text-3xl font-bold text-brand mb-2">
            Courses by subject
          </h2>
          <p className="text-muted-foreground max-w-2xl mb-8">
            Choose your subject to open WhatsApp and ask about enrolment and pricing.
          </p>

          <div className="grid gap-x-12 gap-y-12 md:grid-cols-2">
            {levels.map((level) => (
              <div key={level.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 border-b-2 border-brand pb-3">
                  <h3 className="font-heading text-xl font-bold text-brand">{level.name}</h3>
                  <span className="text-sm text-muted-foreground">{level.note}</span>
                </div>
                <ul>
                  {level.subjects.map((subject) => (
                    <li key={subject.name} className="border-b border-border">
                      <a
                        href={getCourseWhatsAppLink(`${level.id} - ${subject.name}`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Enrol in ${level.id} ${subject.name} on WhatsApp`}
                        className={`group flex items-center gap-4 px-2 py-3.5 rounded-md hover:bg-[#FACC15]/10 transition-colors ${focusRing}`}
                      >
                        <subject.icon className="w-5 h-5 text-brand shrink-0" aria-hidden="true" />
                        <span className="flex-1 font-medium text-foreground">{subject.name}</span>
                        <span className="text-sm font-semibold text-brand group-hover:underline underline-offset-4">
                          Enrol
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>

    <Footer />
  </div>
);

export default BuyCourses;
