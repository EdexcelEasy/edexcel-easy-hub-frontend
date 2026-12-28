import CoursesHeader from "@/components/CoursesHeader";
import Footer from "@/components/Footer";
import LiveClassChooser from "@/components/LiveClassChooser";
import Navbar from "@/components/Navbar";

const LiveCourses = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <CoursesHeader
      title="Live"
      description="Learn Edexcel IGCSE and IAL subjects with a teacher in real time."
      otherPage={{ name: "See recorded courses", to: "/recorded-courses" }}
    />
    <main className="container mx-auto px-4 py-12 md:py-16">
      <div className="max-w-6xl mx-auto">
        <div className="rounded-2xl border-2 border-brand bg-card p-5 sm:p-8">
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-brand mb-2">Find your live class</h2>
          <p className="text-muted-foreground max-w-2xl mb-6">
            Choose your subject and tap Join to ask about class times and fees on WhatsApp.
          </p>
          <LiveClassChooser />
        </div>
      </div>
    </main>
    <Footer />
  </div>
);

export default LiveCourses;
