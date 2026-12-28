import CoursesHeader from "@/components/CoursesHeader";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import RecordedCourseList from "@/components/RecordedCourseList";
import { recordedCourses } from "@/data/recordedCourses";

const RecordedCourses = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <CoursesHeader
      title="Recorded"
      description={
        recordedCourses.some((course) => course.isAvailable)
          ? "Video lessons for Edexcel IGCSE and IAL. Buy a course once and watch it at your own pace."
          : "Video lessons for Edexcel IGCSE and IAL. The first courses are coming soon."
      }
      otherPage={{ name: "See live courses", to: "/live-courses" }}
    />
    <main className="container mx-auto px-4 py-12 md:py-16">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-heading text-2xl md:text-3xl font-bold text-brand mb-6">Choose a subject</h2>
        <RecordedCourseList />
      </div>
    </main>
    <Footer />
  </div>
);

export default RecordedCourses;
