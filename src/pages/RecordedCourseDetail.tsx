import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ChevronRight, Clock, Lock, MessageCircle, Play } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import NotFound from "./NotFound";
import { FREE_LESSONS, getRecordedCourse, type RecordedCourse } from "@/data/recordedCourses";
import { getCourseSections, type Lesson } from "@/lib/courseLessons";
import { getComingSoonWhatsAppLink, getCourseWhatsAppLink } from "@/lib/whatsapp";

const focusRing = "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FACC15]";

const EnrolButton = ({ name }: { name: string }) => (
  <a
    href={getCourseWhatsAppLink(`recorded ${name}`)}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={`Enrol in the recorded ${name} course on WhatsApp`}
    className={`flex items-center justify-center gap-2 rounded-lg bg-brand-solid px-5 py-3.5 text-base font-semibold text-white hover:bg-brand-solid/90 transition-colors ${focusRing}`}
  >
    <MessageCircle className="w-5 h-5" aria-hidden="true" />
    Enrol
  </a>
);

const LessonRow = ({ lesson, onPlay }: { lesson: Lesson; onPlay: () => void }) =>
  lesson.isFree ? (
    <button
      type="button"
      onClick={onPlay}
      className={`group flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left hover:bg-[#FACC15]/15 transition-colors ${focusRing}`}
    >
      <Play className="w-4 h-4 shrink-0 text-brand" fill="currentColor" aria-hidden="true" />
      <span className="flex-1 text-sm font-medium text-brand group-hover:underline underline-offset-4">
        {lesson.title}
      </span>
      <span className="shrink-0 rounded-md bg-[#FACC15] px-2 py-0.5 text-xs font-semibold text-[#1E3A8A]">Free</span>
    </button>
  ) : (
    <div className="flex items-center gap-3 px-3 py-3">
      <Play className="w-4 h-4 shrink-0 text-muted-foreground/50" aria-hidden="true" />
      <span className="flex-1 text-sm text-muted-foreground">{lesson.title}</span>
      <Lock className="w-4 h-4 shrink-0 text-muted-foreground" aria-hidden="true" />
      <span className="sr-only">Locked until you enrol</span>
    </div>
  );

const CourseBreadcrumb = ({ name }: { name: string }) => (
  <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-sm text-white/80">
    <Link to="/recorded-courses" className={`rounded hover:text-white hover:underline underline-offset-4 ${focusRing}`}>
      Recorded courses
    </Link>
    <ChevronRight className="w-4 h-4" aria-hidden="true" />
    <span aria-current="page">{name}</span>
  </nav>
);

/** Shown in place of the video list and Enrol button until the course's videos are ready */
const ComingSoonCourse = ({ course }: { course: RecordedCourse }) => {
  const name = `${course.level} ${course.title}`;
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <header className="pt-24 pb-10 md:pb-14 bg-gradient-to-br from-[#1E3A8A] via-[#1E40AF] to-[#2563EB]">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <CourseBreadcrumb name={name} />
            <h1 className="font-heading text-3xl md:text-5xl font-bold text-white leading-tight mb-4">
              <span className="block text-[#FACC15]">{course.level}</span>
              {course.title}
            </h1>
            <p className="text-white/85 text-base md:text-lg max-w-2xl">{course.description}</p>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12 md:py-16">
        <div className="mx-auto max-w-xl rounded-2xl border-2 border-brand bg-card p-6 text-center sm:p-10">
          <Clock className="mx-auto mb-4 h-12 w-12 rounded-full bg-[#FACC15] p-3 text-[#1E3A8A]" aria-hidden="true" />
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-brand mb-3">Coming soon</h2>
          <p className="text-muted-foreground mb-6">
            The videos for this course are not ready yet. It will cost {course.price}. Message us on WhatsApp and we
            will tell you when it is out.
          </p>
          <div className="flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href={getComingSoonWhatsAppLink(name)}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center justify-center gap-2 rounded-lg border-2 border-transparent bg-brand-solid px-5 py-3 text-sm font-semibold text-white hover:bg-brand-solid/90 transition-colors ${focusRing}`}
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              Tell me when it's ready
            </a>
            <Link
              to="/live-courses"
              className={`inline-flex items-center justify-center rounded-lg border-2 border-brand/40 px-5 py-3 text-sm font-semibold text-brand hover:border-brand transition-colors ${focusRing}`}
            >
              See live courses
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

const CourseDetail = ({ course }: { course: RecordedCourse }) => {
  const [playing, setPlaying] = useState<Lesson | null>(null);
  const name = `${course.level} ${course.title}`;
  const sections = getCourseSections(course);
  const lessons = sections.flatMap((section) => section.lessons);
  const summary = course.videos
    ? `${course.videos} videos`
    : `${sections.length} sections, ${lessons.length} topics`;
  // Start with the free lessons and at least one locked section in view
  const openSections = sections
    .filter((section, i) => i < 2 || section.lessons.some((lesson) => lesson.isFree))
    .map((section) => section.title);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <header className="pt-24 pb-10 md:pb-14 lg:pb-16 bg-gradient-to-br from-[#1E3A8A] via-[#1E40AF] to-[#2563EB]">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <CourseBreadcrumb name={name} />
            <div className="lg:pr-[25rem]">
              <h1 className="font-heading text-3xl md:text-5xl font-bold text-white leading-tight mb-4">
                <span className="block text-[#FACC15]">{course.level}</span>
                {course.title}
              </h1>
              <p className="text-white/85 text-base md:text-lg max-w-2xl">{course.description}</p>
              <p className="mt-4 text-sm font-medium text-white">
                Recorded course with {summary}. The first {FREE_LESSONS} videos are free.
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 pb-16 md:pb-24">
        <div className="max-w-6xl mx-auto grid gap-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-12">
          {/* Purchase card: first on phones, beside the video list and rising into the header on larger screens */}
          <aside aria-label="Buy this course" className="pt-8 lg:pt-0 lg:order-2">
            <div className="rounded-2xl border-2 border-brand bg-card p-4 md:max-lg:grid md:max-lg:grid-cols-2 md:max-lg:items-center md:max-lg:gap-6 lg:sticky lg:top-24 lg:-mt-60">
              <button
                type="button"
                onClick={() => setPlaying(lessons[0])}
                className={`group flex aspect-video w-full flex-col items-center justify-center gap-3 rounded-xl bg-[#172E6E] text-white ${focusRing}`}
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#FACC15] text-[#1E3A8A] transition-transform group-hover:scale-105">
                  <Play className="ml-0.5 w-6 h-6" fill="currentColor" aria-hidden="true" />
                </span>
                <span className="text-sm font-semibold">Watch a free video</span>
              </button>
              <div>
                <p className="my-4 font-heading text-4xl font-bold text-brand md:max-lg:mt-0">{course.price}</p>
                <EnrolButton name={name} />
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Enrol on WhatsApp to get every video and watch at your own pace.
                </p>
              </div>
            </div>
          </aside>

          <section aria-labelledby="content-heading" className="min-w-0 lg:order-1 lg:pt-14">
            <h2 id="content-heading" className="font-heading text-2xl md:text-3xl font-bold text-brand mb-2">
              Course content
            </h2>
            <p className="mb-6 text-muted-foreground">{summary}</p>
            <Accordion
              type="multiple"
              defaultValue={openSections}
              className="overflow-hidden rounded-2xl border-2 border-brand/30 bg-card"
            >
              {sections.map((section) => (
                <AccordionItem key={section.title} value={section.title} className="border-brand/20 last:border-b-0">
                  <AccordionTrigger className="gap-4 px-4 text-left sm:px-5">
                    <span className="flex-1 font-heading font-semibold text-foreground">{section.title}</span>
                    <span className="shrink-0 text-sm font-normal text-muted-foreground">
                      {section.lessons.length} {course.videos ? "videos" : section.lessons.length === 1 ? "topic" : "topics"}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="px-1 pb-3 sm:px-2">
                    <ul>
                      {section.lessons.map((lesson, i) => (
                        <li key={i}>
                          <LessonRow lesson={lesson} onPlay={() => setPlaying(lesson)} />
                        </li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </section>
        </div>
      </main>

      <Dialog open={playing !== null} onOpenChange={(open) => !open && setPlaying(null)}>
        <DialogContent className="max-w-3xl w-[calc(100%-2rem)] rounded-2xl">
          <DialogTitle className="pr-8 font-heading text-xl text-brand">{playing?.title}</DialogTitle>
          <DialogDescription>Free video from the recorded {name} course</DialogDescription>
          {playing?.videoId ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${playing.videoId}?rel=0`}
              title={playing.title}
              allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
              allowFullScreen
              className="aspect-video w-full rounded-xl"
            />
          ) : (
            <p className="flex aspect-video w-full items-center justify-center rounded-xl bg-[#172E6E] p-6 text-center font-medium text-white">
              This free video is coming soon.
            </p>
          )}
          <EnrolButton name={name} />
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  );
};

const RecordedCourseDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const course = getRecordedCourse(slug);
  if (!course) return <NotFound />;
  if (!course.isAvailable) return <ComingSoonCourse course={course} />;
  // The key resets the open sections when moving from one course to another
  return <CourseDetail key={course.slug} course={course} />;
};

export default RecordedCourseDetail;
