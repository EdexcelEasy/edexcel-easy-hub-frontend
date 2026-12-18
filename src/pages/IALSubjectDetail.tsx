import { motion } from "framer-motion";
import { ArrowLeft, ChevronRight, Download, BookOpen } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// ============================================================
// 📚 IAL TEXTBOOK LINKS — EDIT HERE
// ------------------------------------------------------------
// Paste the Google Drive (or any) PDF URL between the quotes.
// Leave as "" to show "Coming soon" on the site.
// ============================================================
const textbookLinks: Record<string, { book1: string; book2: string }> = {
  physics: {
    book1: "https://drive.google.com/file/d/1F33YiFDTVeEOu2rtR8qC_SepXaXBuWCz/view?usp=share_link",
    book2: "",
  },
  mathematics: {
    book1: "",
    book2: "",
  },
  biology: {
    book1: "",
    book2: "",
  },
  "information-technology": {
    book1: "",
    book2: "",
  },
  chemistry: {
    book1: "",
    book2: "",
  },
  "computer-science": {
    book1: "",
    book2: "",
  },
  "further-mathematics": {
    book1: "",
    book2: "",
  },
};
// ============================================================

// Official Pearson specification PDFs (served from public/specs)
const specPdfs: Record<string, string> = {
  physics: "/specs/ial-physics-specification.pdf",
  mathematics: "/specs/ial-maths-specification.pdf",
  // Pearson publishes Mathematics, Further Mathematics and Pure Mathematics in one specification
  "further-mathematics": "/specs/ial-maths-specification.pdf",
  biology: "/specs/ial-biology-specification.pdf",
  chemistry: "/specs/ial-chemistry-specification.pdf",
  "information-technology": "/specs/ial-it-specification.pdf",
  "computer-science": "/specs/ial-computer-science-specification.pdf",
};

// Subject specifications data
const subjectSpecs: Record<string, { name: string; topics: { unit: string; topics: string[] }[] }> = {
  physics: {
    name: "Physics",
    topics: [
      {
        unit: "Unit 1: Mechanics and Materials",
        topics: [
          "Rectilinear motion",
          "Forces",
          "Energy and power",
          "Materials",
          "Momentum",
        ],
      },
      {
        unit: "Unit 2: Waves and Electricity",
        topics: [
          "Wave properties",
          "EM spectrum and photons",
          "Superposition",
          "DC electricity",
          "Nature of light",
        ],
      },
      {
        unit: "Unit 3: Practical Skills in Physics I",
        topics: [
          "Planning and implementation",
          "Analysis and evaluation",
          "Practical techniques",
        ],
      },
      {
        unit: "Unit 4: Further Mechanics, Fields and Particles",
        topics: [
          "Further mechanics",
          "Electric and magnetic fields",
          "Nuclear and particle physics",
        ],
      },
      {
        unit: "Unit 5: Thermodynamics, Radiation, Oscillations and Cosmology",
        topics: [
          "Thermodynamics",
          "Nuclear radiation",
          "Oscillations",
          "Astrophysics and cosmology",
        ],
      },
      {
        unit: "Unit 6: Practical Skills in Physics II",
        topics: [
          "Advanced practical skills",
          "Data analysis",
          "Scientific methodology",
        ],
      },
    ],
  },
  mathematics: {
    name: "Mathematics",
    topics: [
      {
        unit: "Unit P1: Pure Mathematics 1",
        topics: [
          "Algebra and functions",
          "Coordinate geometry",
          "Differentiation",
          "Integration",
          "Proof",
        ],
      },
      {
        unit: "Unit P2: Pure Mathematics 2",
        topics: [
          "Trigonometry",
          "Exponentials and logarithms",
          "Sequences and series",
          "Further algebra",
        ],
      },
      {
        unit: "Unit P3: Pure Mathematics 3",
        topics: [
          "Further calculus",
          "Numerical methods",
          "Vectors",
        ],
      },
      {
        unit: "Unit P4: Pure Mathematics 4",
        topics: [
          "Further functions",
          "Further coordinate geometry",
          "Further differential equations",
        ],
      },
      {
        unit: "Unit S1: Statistics 1",
        topics: [
          "Mathematical modelling",
          "Representation of data",
          "Probability",
          "Correlation and regression",
          "Discrete random variables",
        ],
      },
      {
        unit: "Unit M1: Mechanics 1",
        topics: [
          "Mathematical models in mechanics",
          "Kinematics of a particle",
          "Dynamics of a particle",
          "Statics and forces",
          "Moments",
        ],
      },
    ],
  },
  chemistry: {
    name: "Chemistry",
    topics: [
      {
        unit: "Unit 1: Structure, Bonding and Introduction to Organic Chemistry",
        topics: [
          "Topic 1: Formulae, Equations and Amount of Substance",
          "Topic 2: Atomic Structure and the Periodic Table",
          "Topic 3: Bonding and Structure",
          "Topic 4: Introductory Organic Chemistry and Alkanes",
          "Topic 5: Alkenes",
        ],
      },
      {
        unit: "Unit 2: Energetics, Group Chemistry, Halogenoalkanes and Alcohols",
        topics: [
          "Topic 6: Energetics",
          "Topic 7: Intermolecular Forces",
          "Topic 8: Redox Chemistry and Groups 1, 2 and 7",
          "Topic 9: Introduction to Kinetics and Equilibria",
          "Topic 10: Organic Chemistry: Halogenoalkanes, Alcohols and Spectra",
        ],
      },
      {
        unit: "Unit 3: Practical Skills in Chemistry I",
        topics: [
          "Written paper on the practical skills and techniques from Units 1 and 2",
          "Core practicals 1–8",
          "Planning, recording, analysing and evaluating experiments",
        ],
      },
      {
        unit: "Unit 4: Rates, Equilibria and Further Organic Chemistry",
        topics: [
          "Topic 11: Kinetics",
          "Topic 12: Entropy and Energetics",
          "Topic 13: Chemical Equilibria",
          "Topic 14: Acid-base Equilibria",
          "Topic 15: Organic Chemistry: Carbonyls, Carboxylic Acids and Chirality",
        ],
      },
      {
        unit: "Unit 5: Transition Metals and Organic Nitrogen Chemistry",
        topics: [
          "Topic 16: Redox Equilibria",
          "Topic 17: Transition Metals and their Chemistry",
          "Topic 18: Organic Chemistry: Arenes",
          "Topic 19: Organic Nitrogen Compounds: Amines, Amides, Amino Acids and Proteins",
          "Topic 20: Organic Synthesis",
        ],
      },
      {
        unit: "Unit 6: Practical Skills in Chemistry II",
        topics: [
          "Written paper on the practical skills and techniques from Units 4 and 5",
          "Core practicals 9–16",
          "Planning, recording, analysing and evaluating experiments",
        ],
      },
    ],
  },
  biology: {
    name: "Biology",
    topics: [
      {
        unit: "Unit 1: Molecules, Diet, Transport and Health",
        topics: [
          "Topic 1: Molecules, Transport and Health",
          "Water, carbohydrates and lipids",
          "The heart, blood vessels, cardiac cycle and haemoglobin",
          "Atherosclerosis, blood clotting and cardiovascular disease (CVD) risk factors",
          "Diet, energy balance, health risk data and CVD treatments",
          "Topic 2: Membranes, Proteins, DNA and Gene Expression",
          "Gas exchange surfaces, cell membranes and transport across membranes",
          "Proteins and enzymes",
          "DNA, RNA, replication, the genetic code and protein synthesis",
          "Mutations, inheritance, cystic fibrosis and genetic screening",
        ],
      },
      {
        unit: "Unit 2: Cells, Development, Biodiversity and Conservation",
        topics: [
          "Topic 3: Cell Structure, Reproduction and Development",
          "Eukaryotic and prokaryotic cell ultrastructure and microscopy",
          "Meiosis, gametes and fertilisation in mammals and flowering plants",
          "Mitosis, the cell cycle and stem cells",
          "Differential gene expression, phenotype, genotype and environment",
          "Topic 4: Plant Structure and Function, Biodiversity and Conservation",
          "Plant cells, starch, cellulose, xylem and sclerenchyma fibres",
          "Plant minerals, antimicrobial plant extracts and drug testing",
          "Classification, biodiversity, niche and Hardy-Weinberg equation",
          "Conservation by zoos and seed banks",
        ],
      },
      {
        unit: "Unit 3: Practical Skills in Biology I",
        topics: [
          "Written paper on the practical skills and techniques from Units 1 and 2",
          "Core practicals 1–9",
          "Planning, recording, analysing and evaluating experiments",
        ],
      },
      {
        unit: "Unit 4: Energy, Environment, Microbiology and Immunity",
        topics: [
          "Topic 5: Energy Flow, Ecosystems and the Environment",
          "Photosynthesis: light-dependent and light-independent reactions",
          "Productivity and energy transfer in ecosystems",
          "Populations, niches and succession",
          "Climate change, evolution and speciation",
          "Topic 6: Microbiology, Immunity and Forensics",
          "Culturing microorganisms and bacterial growth curves",
          "Bacteria, viruses, TB and HIV",
          "Immune response, immunity and antibiotics",
          "PCR, gel electrophoresis, DNA profiling and time of death",
        ],
      },
      {
        unit: "Unit 5: Respiration, Internal Environment, Coordination and Gene Technology",
        topics: [
          "Topic 7: Respiration, Muscles and the Internal Environment",
          "Aerobic and anaerobic respiration and respiratory quotient",
          "Muscles, the heart and cardiac output",
          "Homeostasis, the kidney and osmoregulation",
          "Topic 8: Coordination, Response and Gene Technology",
          "Neurones, nerve impulses, synapses and drugs",
          "Sensory receptors, the brain and brain imaging",
          "Plant responses: phytochrome, auxin and gibberellins",
          "Gene technology: recombinant DNA, GM organisms, microarrays and bioinformatics",
        ],
      },
      {
        unit: "Unit 6: Practical Skills in Biology II",
        topics: [
          "Written paper on the practical skills and techniques from Units 4 and 5",
          "Core practicals 10–18",
          "Planning whole investigations, analysing data and evaluating methods",
        ],
      },
    ],
  },
  "further-mathematics": {
    name: "Further Mathematics",
    topics: [
      {
        unit: "Unit FP1: Further Pure Mathematics 1 (compulsory)",
        topics: [
          "1. Complex numbers",
          "2. Roots of quadratic equations",
          "3. Numerical solution of equations",
          "4. Coordinate systems",
          "5. Matrix algebra",
          "6. Transformations using matrices",
          "7. Series",
          "8. Proof",
        ],
      },
      {
        unit: "Unit FP2: Further Pure Mathematics 2 (FP2 or FP3 is compulsory for the full IAL)",
        topics: [
          "1. Inequalities",
          "2. Series",
          "3. Further complex numbers",
          "4. First order differential equations",
          "5. Second order differential equations",
          "6. Maclaurin and Taylor series",
          "7. Polar coordinates",
        ],
      },
      {
        unit: "Unit FP3: Further Pure Mathematics 3 (FP2 or FP3 is compulsory for the full IAL)",
        topics: [
          "1. Hyperbolic functions",
          "2. Further coordinate systems",
          "3. Differentiation",
          "4. Integration",
          "5. Vectors",
          "6. Further matrix algebra",
        ],
      },
      {
        unit: "Unit M1: Mechanics 1 (optional)",
        topics: [
          "1. Mathematical models in mechanics",
          "2. Vectors in mechanics",
          "3. Kinematics of a particle moving in a straight line",
          "4. Dynamics of a particle moving in a straight line or plane",
          "5. Statics of a particle",
          "6. Moments",
        ],
      },
      {
        unit: "Unit M2: Mechanics 2 (optional)",
        topics: [
          "1. Kinematics of a particle moving in a straight line or plane",
          "2. Centres of mass",
          "3. Work and energy",
          "4. Collisions",
          "5. Statics of rigid bodies",
        ],
      },
      {
        unit: "Unit M3: Mechanics 3 (optional)",
        topics: [
          "1. Further kinematics",
          "2. Elastic strings and springs",
          "3. Further dynamics",
          "4. Motion in a circle",
        ],
      },
      {
        unit: "Unit S1: Statistics 1 (optional)",
        topics: [
          "1. Mathematical models in probability and statistics",
          "2. Representation and summary of data",
          "3. Probability",
          "4. Correlation and regression",
          "5. Discrete random variables",
          "6. The Normal distribution",
        ],
      },
      {
        unit: "Unit S2: Statistics 2 (optional)",
        topics: [
          "1. The Binomial and Poisson distributions",
          "2. Continuous random variables",
          "3. Continuous distributions",
          "4. Hypothesis tests",
        ],
      },
      {
        unit: "Unit S3: Statistics 3 (optional)",
        topics: [
          "1. Combinations of random variables",
          "2. Sampling",
          "3. Estimation, confidence intervals and tests",
          "4. Goodness of fit and contingency tables",
          "5. Regression and correlation",
        ],
      },
      {
        unit: "Unit D1: Decision Mathematics 1 (optional)",
        topics: [
          "1. Algorithms",
          "2. Algorithms on graphs",
          "3. Algorithms on graphs II (route inspection)",
          "4. Critical path analysis",
          "5. Linear programming",
        ],
      },
    ],
  },
  "information-technology": {
    name: "Information Technology",
    topics: [
      {
        unit: "Unit 1 (WIT11): written exam, 2 hours",
        topics: [
          "Topic 1: Hardware and software",
          "Topic 2: Networks",
          "Topic 3: The online environment",
          "Topic 4: IT systems",
          "Topic 5: Data and databases",
          "Topic 6: Wider issues",
        ],
      },
      {
        unit: "Unit 2 (WIT12): practical exam on a computer, 3 hours",
        topics: [
          "Topic 7: Understanding the functionality of HTML",
          "Topic 8: Understanding the functionality of CSS",
          "Topic 9: Understanding the functions of JavaScript",
          "Topic 10: Designing web pages",
          "Topic 11: The semantic web",
        ],
      },
      {
        unit: "Unit 3 (WIT13): written exam, 2 hours",
        topics: [
          "Topic 12: Manipulating data",
          "Topic 13: Enabling technologies",
          "Topic 14: Using IT systems in organisations",
          "Topic 15: Systems development",
          "Topic 16: Emerging technologies",
        ],
      },
      {
        unit: "Unit 4 (WIT14): practical exam on a computer, 3 hours",
        topics: [
          "Topic 17: Use of features of database solutions",
          "Topic 18: Relational database concepts",
          "Topic 19: Database solutions",
        ],
      },
    ],
  },
  "computer-science": {
    name: "Computer Science",
    topics: [
      {
        unit: "Unit 1: Principles of Computer Science",
        topics: [
          "Topic 1: Computer systems",
          "Topic 2: Data representation",
          "Topic 3: Networks and encryption",
          "Topic 4: Structuring data",
          "Topic 5: Problem solving",
          "Topic 6: Enabling technologies",
        ],
      },
      {
        unit: "Unit 2: Practical Programming and Problem-solving",
        topics: [
          "Topic 7: Programming",
          "Topic 8: Organising and handling data",
          "Topic 9: Best practice",
          "Topic 10: Computational thinking and algorithms",
        ],
      },
      {
        unit: "Unit 3: Advanced Principles of Computer Science",
        topics: [
          "Topic 11: Computer systems and data representation",
          "Topic 12: Networks and cybersecurity",
          "Topic 13: Programming languages",
          "Topic 14: Structuring data",
          "Topic 15: Problem solving",
          "Topic 16: Emerging technologies and professional practice",
        ],
      },
      {
        unit: "Unit 4: Advanced Practical Programming and Problem-solving",
        topics: [
          "Topic 17: Programming",
          "Topic 18: Representing and handling data",
          "Topic 19: Best practice",
          "Topic 20: Additional programming paradigms",
          "Topic 21: Algorithms",
        ],
      },
    ],
  },
};

const IALSubjectDetail = () => {
  const { subject } = useParams<{ subject: string }>();
  const subjectData = subject ? subjectSpecs[subject] : null;
  const books = (subject && textbookLinks[subject]) || { book1: "", book2: "" };

  if (!subjectData) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="pt-24 pb-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-2xl font-heading font-bold text-[#1E3A8A]">Subject not found</h1>
            <Button asChild variant="outline" className="mt-4">
              <Link to="/ial-subjects">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Subjects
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
          {/* Back Button */}
          <Button asChild variant="ghost" className="mb-8 text-primary hover:text-primary/80">
            <Link to="/ial-subjects">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to IAL Subjects
            </Link>
          </Button>

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary font-medium text-sm mb-4">
              IAL {subjectData.name}
            </span>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-[#1E3A8A] mb-4">
              {subjectData.name}{" "}
              <span className="inline-block px-3 py-1 border-2 border-[#FACC15] rounded-lg">
                Specification
              </span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Explore the complete syllabus topics for IAL {subjectData.name}.
            </p>
          </motion.div>

          {/* Resource Cards */}
          <div className="max-w-3xl mx-auto grid grid-cols-2 gap-4 mb-8">
            <Link to={`/resources/ial/${subject}/units`}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="bg-[#1E3A8A] rounded-xl p-5 cursor-pointer hover:bg-[#1E3A8A]/90 transition-colors"
              >
                <h4 className="font-heading font-bold text-white text-base md:text-lg">
                  Available Resources
                </h4>
                <p className="text-white/80 text-sm mt-1">
                  Notes, videos, worksheets, formula booklet & cheatsheet
                </p>
              </motion.div>
            </Link>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="bg-[#1E3A8A] rounded-xl p-5 cursor-pointer hover:bg-[#1E3A8A]/90 transition-colors"
            >
              <h4 className="font-heading font-bold text-white text-base md:text-lg">
                Quick Stats
              </h4>
              <p className="text-white/80 text-sm mt-1">
                {subjectData.topics.length} units • {subjectData.topics.reduce((acc, unit) => acc + unit.topics.length, 0)} topics
              </p>
            </motion.div>
          </div>

          {/* Download Specification Card */}
          {specPdfs[subject || ""] && (
            <motion.a
              href={specPdfs[subject || ""]}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="max-w-3xl mx-auto mb-8 block"
            >
              <div className="bg-card rounded-xl border-2 border-[#FACC15] p-5 flex items-center justify-between hover:shadow-[0_8px_30px_rgba(250,204,21,0.3)] hover:border-[#1E3A8A] transition-all cursor-pointer group">
                <div>
                  <h4 className="font-heading font-bold text-[#1E3A8A] text-base md:text-lg">
                    Download the Official Pearson Specification
                  </h4>
                  <p className="text-muted-foreground text-sm mt-1">
                    Complete IAL {subjectData?.name} syllabus document (PDF)
                  </p>
                </div>
                <div className="w-12 h-12 rounded-lg bg-[#FACC15]/20 flex items-center justify-center group-hover:bg-[#FACC15] transition-colors">
                  <Download className="w-6 h-6 text-[#1E3A8A]" />
                </div>
              </div>
            </motion.a>
          )}

          {/* Textbooks */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="max-w-3xl mx-auto mb-10"
          >
            <h3 className="font-heading font-bold text-xl text-[#1E3A8A] mb-4 text-center">
              Textbooks
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[1, 2].map((num) => {
                const link = num === 1 ? books.book1 : books.book2;
                const hasLink = link.trim() !== "";
                const title = `${subjectData.name} Book ${num}`;
                const content = (
                  <div
                    className={`bg-card rounded-xl border-2 border-[#1E3A8A] p-5 flex items-center justify-between transition-all h-full ${
                      hasLink
                        ? "hover:shadow-[0_8px_30px_rgba(250,204,21,0.3)] hover:border-[#FACC15] cursor-pointer group"
                        : "opacity-60"
                    }`}
                  >
                    <div>
                      <h4 className="font-heading font-bold text-[#1E3A8A] text-base md:text-lg">
                        {title}
                      </h4>
                      <p className="text-muted-foreground text-sm mt-1">
                        {hasLink ? "Download the official textbook (PDF)" : "Coming soon"}
                      </p>
                    </div>
                    <div
                      className={`w-12 h-12 rounded-lg flex items-center justify-center transition-colors ${
                        hasLink
                          ? "bg-[#FACC15]/20 group-hover:bg-[#FACC15]"
                          : "bg-muted"
                      }`}
                    >
                      <BookOpen className="w-6 h-6 text-[#1E3A8A]" />
                    </div>
                  </div>
                );
                return hasLink ? (
                  <a
                    key={num}
                    href={link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {content}
                  </a>
                ) : (
                  <div key={num}>{content}</div>
                );
              })}
            </div>
          </motion.div>

          {/* Topics */}
          <div className="max-w-3xl mx-auto space-y-6">
            {subjectData.topics.map((unit, index) => (
              <motion.div
                key={unit.unit}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 + 0.4 }}
                className="bg-card rounded-xl border-2 border-[#1E3A8A] overflow-hidden hover:shadow-[0_8px_30px_rgba(250,204,21,0.3)] transition-all"
              >
                <div className="bg-[#1E3A8A]/5 px-6 py-4 border-b border-[#1E3A8A]">
                  <h2 className="font-heading font-bold text-lg text-[#1E3A8A]">
                    {unit.unit}
                  </h2>
                </div>
                <div className="p-6">
                  <ul className="space-y-2">
                    {unit.topics.map((topic) => (
                      <li key={topic} className="flex items-center gap-3 text-muted-foreground hover:text-[#1E3A8A] transition-colors cursor-pointer">
                        <ChevronRight className="w-4 h-4 text-[#FACC15]" />
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default IALSubjectDetail;
