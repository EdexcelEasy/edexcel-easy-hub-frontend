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
import { getCourseWhatsAppLink, getLiveClassWhatsAppLink } from "@/lib/whatsapp";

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

// Every subject here is offered both as a recorded course and as live classes
const levels: { id: string; name: string; note: string; subjects: { name: string; icon: LucideIcon }[] }[] = [
  {
    id: "IGCSE",
    name: "IGCSE",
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
    name: "IAL",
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

interface SubjectPickerProps {
  action: string;
  getLink: (level: string, subject: string) => string;
  getLabel: (level: string, subject: string) => string;
}

/** Every subject as a tile, grouped by level. Tapping one opens WhatsApp with the message already written. */
const SubjectPicker = ({ action, getLink, getLabel }: SubjectPickerProps) => (
  <div className="space-y-8">
    {levels.map((level) => (
      <div key={level.id}>
        <div className="flex flex-wrap items-baseline gap-x-3 mb-4">
          <h4 className="font-heading text-lg font-bold text-brand">{level.name}</h4>
          <span className="text-sm text-muted-foreground">{level.note}</span>
        </div>
        <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          {level.subjects.map((subject) => (
            <li key={subject.name}>
              <a
                href={getLink(level.id, subject.name)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={getLabel(level.id, subject.name)}
                className={`group flex h-full flex-col gap-3 rounded-xl border-2 border-brand/25 bg-card p-4 hover:border-brand transition-colors sm:flex-row sm:items-center ${focusRing}`}
              >
                <subject.icon className="w-5 h-5 text-brand shrink-0" aria-hidden="true" />
                <span className="flex-1 font-medium text-foreground leading-snug">{subject.name}</span>
                <span className="text-sm font-semibold text-brand group-hover:underline underline-offset-4">
                  {action}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    ))}
  </div>
);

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

            <h3 className="font-heading text-xl md:text-2xl font-bold text-brand mt-12 mb-6">
              Recorded courses by subject
            </h3>
            <SubjectPicker
              action="Enrol"
              getLink={(level, subject) => getCourseWhatsAppLink(`recorded ${level} ${subject}`)}
              getLabel={(level, subject) => `Enrol in the recorded ${level} ${subject} course on WhatsApp`}
            />
          </section>
        </div>
      </div>

      {/* Live classes, on a yellow tint so the two ways to learn read as separate choices */}
      <section
        id="live"
        aria-labelledby="live-heading"
        className="scroll-mt-16 mt-16 md:mt-24 py-14 md:py-20 bg-[#FACC15]/15 dark:bg-[#FACC15]/5 border-t-4 border-[#FACC15]"
      >
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 id="live-heading" className="font-heading text-2xl md:text-3xl font-bold text-brand mb-2">
              Live classes
            </h2>
            <p className="text-foreground/80 max-w-2xl mb-8">
              Learn with a teacher in real time. Choose your subject to ask about class times and fees on WhatsApp.
            </p>
            <SubjectPicker
              action="Join"
              getLink={getLiveClassWhatsAppLink}
              getLabel={(level, subject) => `Join ${level} ${subject} live classes on WhatsApp`}
            />
          </div>
        </div>
      </section>
    </main>

    <Footer />
  </div>
);

export default BuyCourses;
