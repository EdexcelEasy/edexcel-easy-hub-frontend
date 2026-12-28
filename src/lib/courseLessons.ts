import { FREE_LESSONS, type RecordedCourse } from "@/data/recordedCourses";
import { ialSpecs, igcseSpecs } from "@/data/subjectSpecs";

export interface Lesson {
  title: string;
  isFree: boolean;
  /** YouTube id, only for free lessons whose video has been added */
  videoId?: string;
}

export interface CourseSection {
  title: string;
  lessons: Lesson[];
}

// Specification numbering such as "(a) ", "1.2 ", "3. " or "Topic 4: ", which the lesson list does not need
const withoutNumbering = (text: string) => text.replace(/^(\([a-z]+\)|\d+\.\d+|\d+\.|(Topic|Section|Chapter) \d+:)\s+/, "");

const getOutline = (course: RecordedCourse): { title: string; lessons: string[] }[] => {
  const spec = course.spec && (course.level === "IAL" ? ialSpecs : igcseSpecs)[course.spec];
  if (spec) {
    return spec.topics
      .filter((unit) => !unit.unit.startsWith("Optional"))
      .map((unit) => ({ title: withoutNumbering(unit.unit), lessons: unit.topics.map(withoutNumbering) }));
  }
  return [{ title: "All videos", lessons: Array.from({ length: course.videos ?? 0 }, (_, i) => `Video ${i + 1}`) }];
};

/** The course's lessons in order, with the first few free to watch and the rest locked */
export const getCourseSections = (course: RecordedCourse): CourseSection[] => {
  let index = 0;
  return getOutline(course).map((section) => ({
    title: section.title,
    lessons: section.lessons.map((title) => {
      const position = index++;
      const isFree = position < FREE_LESSONS;
      return { title, isFree, videoId: isFree ? course.freeVideoIds[position] : undefined };
    }),
  }));
};
