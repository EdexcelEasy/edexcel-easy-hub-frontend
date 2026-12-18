import { motion } from "framer-motion";
import { ArrowLeft, BookOpen } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Unit lists per IAL subject — used to render unit cards.
const ialUnits: Record<string, { subjectName: string; units: string[] }> = {
  physics: {
    subjectName: "Physics",
    units: [
      "Unit 1: Mechanics and Materials",
      "Unit 2: Waves and Electricity",
      "Unit 3: Practical Skills in Physics I",
      "Unit 4: Further Mechanics, Fields and Particles",
      "Unit 5: Thermodynamics, Radiation, Oscillations and Cosmology",
      "Unit 6: Practical Skills in Physics II",
    ],
  },
  biology: {
    subjectName: "Biology",
    units: [
      "Unit 1: Molecules, Diet, Transport and Health",
      "Unit 2: Cells, Development, Biodiversity and Conservation",
      "Unit 3: Practical Skills in Biology I",
      "Unit 4: Energy, Environment, Microbiology and Immunity",
      "Unit 5: Respiration, Internal Environment, Coordination and Gene Technology",
      "Unit 6: Practical Skills in Biology II",
    ],
  },
  mathematics: {
    subjectName: "Mathematics",
    units: [
      "Pure Mathematics 1 (P1)",
      "Pure Mathematics 2 (P2)",
      "Pure Mathematics 3 (P3)",
      "Pure Mathematics 4 (P4)",
      "Statistics 1 (S1)",
      "Mechanics 1 (M1)",
    ],
  },
  "information-technology": {
    subjectName: "Information Technology",
    units: [
      "Unit 1: Hardware, Networks, IT Systems and Data",
      "Unit 2: Website Development (HTML, CSS, JavaScript)",
      "Unit 3: Data, Enabling Technologies and Systems Development",
      "Unit 4: Database Solutions",
    ],
  },
  chemistry: {
    subjectName: "Chemistry",
    units: [
      "Unit 1: Structure, Bonding and Introduction to Organic Chemistry",
      "Unit 2: Energetics, Group Chemistry, Halogenoalkanes and Alcohols",
      "Unit 3: Practical Skills in Chemistry I",
      "Unit 4: Rates, Equilibria and Further Organic Chemistry",
      "Unit 5: Transition Metals and Organic Nitrogen Chemistry",
      "Unit 6: Practical Skills in Chemistry II",
    ],
  },
  "computer-science": {
    subjectName: "Computer Science",
    units: [
      "Unit 1: Principles of Computer Science",
      "Unit 2: Practical Programming and Problem-solving",
      "Unit 3: Advanced Principles of Computer Science",
      "Unit 4: Advanced Practical Programming and Problem-solving",
    ],
  },
  "further-mathematics": {
    subjectName: "Further Mathematics",
    units: [
      "Unit FP1: Further Pure Mathematics 1",
      "Unit FP2: Further Pure Mathematics 2",
      "Unit FP3: Further Pure Mathematics 3",
      "Unit M1: Mechanics 1",
      "Unit M2: Mechanics 2",
      "Unit M3: Mechanics 3",
      "Unit S1: Statistics 1",
      "Unit S2: Statistics 2",
      "Unit S3: Statistics 3",
      "Unit D1: Decision Mathematics 1",
    ],
  },
};

const IALResourceUnits = () => {
  const { subject } = useParams<{ subject: string }>();
  const data = subject ? ialUnits[subject] : null;

  if (!data) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="pt-24 pb-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-2xl font-heading font-bold text-[#1E3A8A]">Subject not found</h1>
            <Button asChild variant="outline" className="mt-4">
              <Link to="/ial-subjects">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to IAL Subjects
              </Link>
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          <Button asChild variant="ghost" className="mb-8 text-primary hover:text-primary/80">
            <Link to={`/ial/${subject}`}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to IAL {data.subjectName}
            </Link>
          </Button>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10 md:mb-16"
          >
            <span className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary font-medium text-sm mb-4">
              IAL {data.subjectName}
            </span>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-[#1E3A8A] mb-4">
              Resources by{" "}
              <span className="inline-block px-3 py-1 border-2 border-[#FACC15] rounded-lg">
                Unit
              </span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto text-base md:text-lg">
              Choose a unit to access its notes, videos, worksheets, formula booklet and cheatsheet.
            </p>
          </motion.div>

          <div className="max-w-3xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-5">
            {data.units.map((unit, index) => (
              <Link key={unit} to={`/resources/ial/${subject}/unit/${index + 1}`}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.07 }}
                  className="group relative bg-card rounded-xl border-2 border-[#1E3A8A] overflow-hidden hover:shadow-[0_8px_30px_rgba(250,204,21,0.3)] transition-all cursor-pointer h-full"
                >
                  <div className="h-2 bg-gradient-to-r from-blue-500 to-blue-700" />
                  <div className="p-5 flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#1E3A8A]/10 flex items-center justify-center shrink-0 group-hover:bg-[#1E3A8A] transition-colors">
                      <BookOpen className="w-6 h-6 text-[#1E3A8A] group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-[#1E3A8A] text-base">
                        {unit}
                      </h3>
                      <p className="text-muted-foreground text-xs mt-1">
                        Notes • Videos • Worksheets • Formula Booklet • Cheatsheet
                      </p>
                    </div>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default IALResourceUnits;
