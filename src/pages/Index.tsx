import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import WhyChooseUs from "@/components/WhyChooseUs";
import Booklets from "@/components/Booklets";
import RecordedCoursesSection from "@/components/RecordedCoursesSection";
import Testimonials from "@/components/Testimonials";
import Instructors from "@/components/Instructors";
import BlogSection from "@/components/BlogSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <Booklets />
      <WhyChooseUs />
      <RecordedCoursesSection />
      <Testimonials />
      <Instructors />
      <BlogSection />
      <Footer />
    </div>
  );
};

export default Index;