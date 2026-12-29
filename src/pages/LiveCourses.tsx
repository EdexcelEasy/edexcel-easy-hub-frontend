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
        <h2 className="font-heading text-2xl md:text-3xl font-bold text-brand mb-2">Find your live class</h2>
        <p className="text-muted-foreground max-w-2xl mb-6">
          Choose your subject to see its classes. Then join, or book a trial class, on WhatsApp.
        </p>
        <LiveClassChooser />
      </div>
    </main>
    <Footer />
  </div>
);

export default LiveCourses;
