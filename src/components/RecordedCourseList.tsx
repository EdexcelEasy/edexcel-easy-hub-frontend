import { Link, useSearchParams } from "react-router-dom";
import { Clock, MessageCircle, Play } from "lucide-react";
import { getCoursePath, recordedCourseGroups, type RecordedCourse } from "@/data/recordedCourses";
import { getCourseWhatsAppLink } from "@/lib/whatsapp";

const focusRing = "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FACC15]";

/** A recorded course, shown as a paused video with its price below */
const CourseCard = ({ course }: { course: RecordedCourse }) => {
  const name = `${course.level} ${course.title}`;
  const enrolClass = `inline-flex items-center justify-center gap-2 rounded-lg bg-brand-solid px-5 py-3 text-sm font-semibold text-white hover:bg-brand-solid/90 transition-colors ${focusRing}`;
  return (
    <article className="flex flex-col rounded-2xl border-2 border-brand bg-card p-4">
      <div className="relative aspect-video md:aspect-square lg:aspect-video rounded-xl overflow-hidden bg-[#172E6E] text-white p-5 flex flex-col justify-between">
        <h3 className="font-heading font-bold text-xl md:text-lg lg:text-2xl leading-tight">
          <span className="block text-[#FACC15]">{course.level}</span>
          {course.title}
        </h3>
        <div>
          <p className="flex items-center gap-2 text-sm font-medium text-white/90 mb-3">
            {course.isAvailable ? (
              <>
                <Play className="w-4 h-4 text-[#FACC15]" fill="currentColor" aria-hidden="true" />
                {course.videos ? `${course.videos} videos` : "Video lessons"}
              </>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-md bg-[#FACC15] px-2.5 py-1 font-semibold text-[#1E3A8A]">
                <Clock className="w-4 h-4" aria-hidden="true" />
                Coming soon
              </span>
            )}
          </p>
          <div aria-hidden="true" className="relative h-1 rounded-full bg-white/25">
            <span className="absolute -top-1 left-0 w-3 h-3 rounded-full bg-[#FACC15]" />
          </div>
        </div>
      </div>

      <p className="text-muted-foreground text-sm leading-relaxed mt-4 flex-1">{course.description}</p>
      <p className="mt-4 mb-4 flex min-h-8 flex-wrap items-baseline justify-between gap-x-3 border-t border-border pt-4">
        <span className="text-sm font-medium text-muted-foreground">Price</span>
        <span className="font-heading text-2xl font-bold text-brand">{course.price}</span>
      </p>
      <Link
        to={getCoursePath(course)}
        aria-label={`${name} course description`}
        className={`mb-3 inline-flex items-center justify-center rounded-lg border-2 border-brand/40 px-5 py-2.5 text-sm font-semibold text-brand hover:border-brand transition-colors ${focusRing}`}
      >
        Course description
      </Link>
      {course.isAvailable ? (
        <a
          href={getCourseWhatsAppLink(`recorded ${name}`)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Enrol in the recorded ${name} course on WhatsApp`}
          className={enrolClass}
        >
          <MessageCircle className="w-4 h-4" aria-hidden="true" />
          Enrol
        </a>
      ) : (
        <Link to={getCoursePath(course)} aria-label={`Enrol in the recorded ${name} course`} className={enrolClass}>
          Enrol
        </Link>
      )}
    </article>
  );
};

/** Subject filter with the matching recorded courses below it */
const RecordedCourseList = () => {
  // Kept in the address, so going back from a course page returns to the same subject
  const [params, setParams] = useSearchParams();
  const selected =
    recordedCourseGroups.find((group) => group.subject === params.get("subject")) ?? recordedCourseGroups[0];
  const count = selected.courses.length;

  return (
    <>
      <div role="group" aria-label="Filter recorded courses by subject" className="mb-8 flex flex-wrap gap-2 sm:gap-3">
        {recordedCourseGroups.map((group) => {
          const isSelected = group === selected;
          return (
            <button
              key={group.subject}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setParams({ subject: group.subject }, { replace: true })}
              className={`rounded-lg border-2 px-4 py-2.5 text-sm font-semibold transition-colors ${focusRing} ${
                isSelected
                  ? "border-[#FACC15] bg-[#FACC15] text-[#1E3A8A]"
                  : "border-brand/30 bg-card text-brand hover:border-brand"
              }`}
            >
              {group.subject}
            </button>
          );
        })}
      </div>
      <p role="status" className="sr-only">
        Showing {count} {selected.subject} {count === 1 ? "course" : "courses"}
      </p>

      <div className="grid gap-6 md:grid-cols-3">
        {selected.courses.map((course) => (
          <CourseCard key={course.slug} course={course} />
        ))}
      </div>
    </>
  );
};

export default RecordedCourseList;
