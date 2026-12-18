import { motion } from "framer-motion";
import { ArrowLeft, ChevronRight, Download } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useSeo } from "@/hooks/use-seo";
import { getSubjectSeo } from "@/data/subjectSeo";

// Official Pearson specification PDFs (linked straight to qualifications.pearson.com)
const specPdfs: Record<string, string> = {
  physics:
    "https://qualifications.pearson.com/content/dam/pdf/International%20GCSE/Physics/2017/specification-and-sample-assessments/international-gcse-physics-2017-specification.pdf",
  chemistry:
    "https://qualifications.pearson.com/content/dam/pdf/International%20GCSE/Chemistry/2017/specification-and-sample-assessments/international-gcse-chemistry-2017-specification.pdf",
  biology:
    "https://qualifications.pearson.com/content/dam/pdf/International%20GCSE/Biology/2017/specification-and-sample-assessments/international-gcse-biology-2017-specification1.pdf",
  "human-biology":
    "https://qualifications.pearson.com/content/dam/pdf/International%20GCSE/Human%20Biology/2017/specification-and-sample-assessment/international-gcse-human-biology-2017-spec.pdf",
  "computer-science":
    "https://qualifications.pearson.com/content/dam/pdf/International%20GCSE/computer-science/2017/specification-and-sample-assessments/international-gcse-in-Computer-Science-Specification.pdf",
  ict:
    "https://qualifications.pearson.com/content/dam/pdf/International%20GCSE/Information%20and%20Communication%20Technology/2017/Specification%20and%20sample%20assessments/international-gcse-in-ict-spec.pdf",
  "mathematics-a":
    "https://qualifications.pearson.com/content/dam/pdf/International%20GCSE/Mathematics%20A/2016/Specification%20and%20sample%20assessments/international-gcse-in-mathematics-spec-a.pdf",
  "mathematics-b":
    "https://qualifications.pearson.com/content/dam/pdf/International%20GCSE/Mathematics%20B/2016/Specification%20and%20sample%20assessments/international-gcse-in-mathematics-spec-b.pdf",
  "further-pure-mathematics":
    "https://qualifications.pearson.com/content/dam/pdf/International%20GCSE/Further%20Pure%20Mathematics/2016/Specification%20and%20sample%20assessments/international-gcse-in-further-pure-mathematics-spec.pdf",
};

// Subject specifications data
const subjectSpecs: Record<string, { name: string; topics: { unit: string; topics: string[] }[] }> = {
  chemistry: {
    name: "Chemistry",
    topics: [
      {
        unit: "Topic 1: Principles of Chemistry",
        topics: [
          "(a) States of matter",
          "(b) Elements, compounds and mixtures",
          "(c) Atomic structure",
          "(d) The Periodic Table",
          "(e) Chemical formulae, equations and calculations",
          "(f) Ionic bonding",
          "(g) Covalent bonding",
          "(h) Metallic bonding",
          "(i) Electrolysis",
        ],
      },
      {
        unit: "Topic 2: Inorganic Chemistry",
        topics: [
          "(a) Group 1 (alkali metals) – lithium, sodium and potassium",
          "(b) Group 7 (halogens) – chlorine, bromine and iodine",
          "(c) Gases in the atmosphere",
          "(d) Reactivity series",
          "(e) Extraction and uses of metals",
          "(f) Acids, alkalis and titrations",
          "(g) Acids, bases and salt preparations",
          "(h) Chemical tests",
        ],
      },
      {
        unit: "Topic 3: Physical Chemistry",
        topics: [
          "(a) Energetics",
          "(b) Rates of reaction",
          "(c) Reversible reactions and equilibria",
        ],
      },
      {
        unit: "Topic 4: Organic Chemistry",
        topics: [
          "(a) Introduction",
          "(b) Crude oil",
          "(c) Alkanes",
          "(d) Alkenes",
          "(e) Alcohols",
          "(f) Carboxylic acids",
          "(g) Esters",
          "(h) Synthetic polymers",
        ],
      },
    ],
  },
  physics: {
    name: "Physics",
    topics: [
      {
        unit: "Topic 1: Forces and Motion",
        topics: [
          "(a) Units",
          "(b) Movement and position",
          "(c) Forces, movement, shape and momentum",
        ],
      },
      {
        unit: "Topic 2: Electricity",
        topics: [
          "(a) Units",
          "(b) Mains electricity",
          "(c) Energy and voltage in circuits",
          "(d) Electric charge",
        ],
      },
      {
        unit: "Topic 3: Waves",
        topics: [
          "(a) Units",
          "(b) Properties of waves",
          "(c) The electromagnetic spectrum",
          "(d) Light and sound",
        ],
      },
      {
        unit: "Topic 4: Energy Resources and Energy Transfers",
        topics: [
          "(a) Units",
          "(b) Energy transfers",
          "(c) Work and power",
          "(d) Energy resources and electricity generation",
        ],
      },
      {
        unit: "Topic 5: Solids, Liquids and Gases",
        topics: [
          "(a) Units",
          "(b) Density and pressure",
          "(c) Change of state",
          "(d) Ideal gas molecules",
        ],
      },
      {
        unit: "Topic 6: Magnetism and Electromagnetism",
        topics: [
          "(a) Units",
          "(b) Magnetism",
          "(c) Electromagnetism",
          "(d) Electromagnetic induction",
        ],
      },
      {
        unit: "Topic 7: Radioactivity and Particles",
        topics: [
          "(a) Units",
          "(b) Radioactivity",
          "(c) Fission and fusion",
        ],
      },
      {
        unit: "Topic 8: Astrophysics",
        topics: [
          "(a) Units",
          "(b) Motion in the universe",
          "(c) Stellar evolution",
          "(d) Cosmology",
        ],
      },
    ],
  },
  ict: {
    name: "ICT",
    topics: [
      {
        unit: "Topic 1: Digital Devices",
        topics: [
          "1.1 Types of digital devices",
          "1.2 Features of digital devices",
          "1.3 Software",
          "1.4 Types of peripheral devices – input and output",
          "1.5 Types of peripheral devices – storage",
          "1.6 Memory",
          "1.7 Processors",
          "1.8 ICT systems to meet specified needs",
        ],
      },
      {
        unit: "Topic 2: Connectivity",
        topics: [
          "2.1 Types of digital communications",
          "2.2 Factors influencing the choice of digital communication in a network",
          "2.3 Requirements for connecting to a network, including the internet",
          "2.4 Benefits of using a LAN/home network",
          "2.5 Securing data on a network",
        ],
      },
      {
        unit: "Topic 3: Operating Online",
        topics: [
          "3.1 Potential risks to data and personal information",
          "3.2 Impact of the internet on individuals",
          "3.3 Online working from home",
          "3.4 Impact of the internet on organisations",
          "3.5 Impact of the internet on society",
          "3.6 Types of online communities",
          "3.7 Use of online communities",
          "3.8 Implications of the use of digital technologies",
          "3.9 Availability of information online and the use of online information",
        ],
      },
      {
        unit: "Topic 4: Online Goods and Services",
        topics: [
          "4.1 Types of services",
          "4.2 Impact of online services",
          "4.3 Online software",
        ],
      },
      {
        unit: "Topic 5: Applying Information and Communication Technology (Paper 2)",
        topics: [
          "5.1 Software applications",
          "5.2 Data and information",
          "5.3 Using software",
          "5.4 Reviewing outcomes",
        ],
      },
      {
        unit: "Topic 6: Software Skills (Paper 2)",
        topics: [
          "6.1 Word processing",
          "6.2 Database management",
          "6.3 Spreadsheet",
          "6.4 Web authoring",
          "6.5 Presentation",
          "6.6 Graphics",
          "6.7 File management",
        ],
      },
    ],
  },
  "computer-science": {
    name: "Computer Science",
    topics: [
      {
        unit: "Topic 1: Problem Solving",
        topics: [
          "1.1 Algorithms",
          "1.2 Decomposition and abstraction",
        ],
      },
      {
        unit: "Topic 2: Programming",
        topics: [
          "2.1 Develop code",
          "2.2 Constructs",
          "2.3 Data types and structures",
          "2.4 Input/output",
          "2.5 Operators",
          "2.6 Subprograms",
        ],
      },
      {
        unit: "Topic 3: Data",
        topics: [
          "3.1 Binary",
          "3.2 Data representation",
          "3.3 Data storage and compression",
          "3.4 Encryption",
        ],
      },
      {
        unit: "Topic 4: Computers",
        topics: [
          "4.1 Machines and computational modelling",
          "4.2 Hardware",
          "4.3 Logic",
          "4.4 Software",
          "4.5 Programming languages",
        ],
      },
      {
        unit: "Topic 5: Communication and the Internet",
        topics: [
          "5.1 Networks",
          "5.2 Network security",
          "5.3 The internet and the world wide web",
        ],
      },
      {
        unit: "Topic 6: The Bigger Picture",
        topics: [
          "6.1 Emerging trends, issues and impact",
        ],
      },
    ],
  },
  "mathematics-a": {
    name: "Mathematics A",
    topics: [
      {
        unit: "Section 1: Numbers and the Number System",
        topics: [
          "1.1 Integers",
          "1.2 Fractions",
          "1.3 Decimals",
          "1.4 Powers and roots",
          "1.5 Set language and notation",
          "1.6 Percentages",
          "1.7 Ratio and proportion",
          "1.8 Degree of accuracy",
          "1.9 Standard form",
          "1.10 Applying number",
          "1.11 Electronic calculators",
        ],
      },
      {
        unit: "Section 2: Equations, Formulae and Identities",
        topics: [
          "2.1 Use of symbols",
          "2.2 Algebraic manipulation",
          "2.3 Expressions and formulae",
          "2.4 Linear equations",
          "2.5 Proportion",
          "2.6 Simultaneous linear equations",
          "2.7 Quadratic equations",
          "2.8 Inequalities",
        ],
      },
      {
        unit: "Section 3: Sequences, Functions and Graphs",
        topics: [
          "3.1 Sequences",
          "3.2 Function notation",
          "3.3 Graphs",
          "3.4 Calculus (Higher tier)",
        ],
      },
      {
        unit: "Section 4: Geometry and Trigonometry",
        topics: [
          "4.1 Angles, lines and triangles",
          "4.2 Polygons",
          "4.3 Symmetry",
          "4.4 Measures",
          "4.5 Construction",
          "4.6 Circle properties",
          "4.7 Geometrical reasoning",
          "4.8 Trigonometry and Pythagoras' theorem",
          "4.9 Mensuration of 2D shapes",
          "4.10 3D shapes and volume",
          "4.11 Similarity",
        ],
      },
      {
        unit: "Section 5: Vectors and Transformation Geometry",
        topics: [
          "5.1 Vectors",
          "5.2 Transformation geometry",
        ],
      },
      {
        unit: "Section 6: Statistics and Probability",
        topics: [
          "6.1 Graphical representation of data",
          "6.2 Statistical measures",
          "6.3 Probability",
        ],
      },
    ],
  },
  "mathematics-b": {
    name: "Mathematics B",
    topics: [
      {
        unit: "Section 1: Number",
        topics: [
          "Number operations, primes, factors and multiples",
          "Indices, powers, roots and surds (including rationalising the denominator)",
          "Natural, rational and irrational numbers",
          "Fractions, decimals, ratio, proportion and percentage",
          "Degree of accuracy and upper and lower bounds",
          "Standard form",
        ],
      },
      {
        unit: "Section 2: Sets",
        topics: [
          "Set language and notation",
          "Union, intersection, complement and subsets",
          "Universal set and null set",
          "Venn diagrams",
        ],
      },
      {
        unit: "Section 3: Algebra",
        topics: [
          "Formulae and factorisation",
          "Factor theorem and algebraic division",
          "Algebraic fractions",
          "Equations of 1st, 2nd and 3rd degree",
          "Simultaneous equations (linear and linear–quadratic)",
          "Linear and quadratic inequalities",
          "Sequences",
        ],
      },
      {
        unit: "Section 4: Functions",
        topics: [
          "Function notation, domain and range",
          "Composite and inverse functions",
          "Direct and inverse proportion",
          "Straight-line and other graphs",
          "Differentiation: gradients, rates of change, maxima and minima",
          "Applications to kinematics",
        ],
      },
      {
        unit: "Section 5: Matrices",
        topics: [
          "Addition, multiplication and scalar multiplication of matrices",
          "Identity and zero matrices",
          "Determinants and inverses",
          "Transformations with 2 × 2 matrices and their combinations",
        ],
      },
      {
        unit: "Section 6: Geometry",
        topics: [
          "Angle properties of lines, triangles and polygons",
          "Properties of quadrilaterals and symmetry",
          "Pythagoras' theorem in 2D and 3D",
          "Similarity and congruence",
          "Circle theorems and cyclic quadrilaterals",
          "Loci and constructions",
        ],
      },
      {
        unit: "Section 7: Mensuration",
        topics: [
          "Length, area and volume",
          "2D shapes",
          "3D shapes (cylinder, cone, sphere, cuboid, pyramid, prism)",
          "Arc length and sector area",
        ],
      },
      {
        unit: "Section 8: Vectors and Transformation Geometry",
        topics: [
          "Vector notation, magnitude and resultants",
          "Parallel, unit and position vectors",
          "Vector methods in geometry",
          "Transformations of the plane and their combinations",
        ],
      },
      {
        unit: "Section 9: Trigonometry",
        topics: [
          "Sine, cosine and tangent of angles up to 180°",
          "Problems in two and three dimensions",
          "Angles of elevation and depression",
          "Bearings",
          "Sine rule, cosine rule and area of a triangle",
        ],
      },
      {
        unit: "Section 10: Statistics and Probability",
        topics: [
          "Graphical representation of data",
          "Mean, median and mode (including grouped data)",
          "Probability: mutually exclusive and independent events",
          "Conditional probability",
          "Expected frequency",
        ],
      },
    ],
  },
  "further-pure-mathematics": {
    name: "Further Pure Mathematics",
    topics: [
      {
        unit: "Section 1: Logarithmic Functions and Indices",
        topics: [
          "Exponential and logarithmic functions",
          "Laws of indices and logarithms, including change of base",
          "Surds and rationalising the denominator",
        ],
      },
      {
        unit: "Section 2: The Quadratic Function",
        topics: [
          "Manipulating quadratic expressions (completing the square)",
          "Roots and the discriminant",
          "Sum and product of roots",
        ],
      },
      {
        unit: "Section 3: Identities and Inequalities",
        topics: [
          "Algebraic division",
          "Factor and remainder theorems",
          "Simultaneous linear and quadratic equations",
          "Linear and quadratic inequalities",
          "Graphical representation of linear inequalities",
        ],
      },
      {
        unit: "Section 4: Graphs",
        topics: [
          "Graphs of polynomials and rational functions",
          "Solving equations graphically",
        ],
      },
      {
        unit: "Section 5: Series",
        topics: [
          "Σ notation",
          "Arithmetic and geometric series, including sum to infinity",
        ],
      },
      {
        unit: "Section 6: The Binomial Series",
        topics: [
          "Binomial expansion of (1 + x)^n",
        ],
      },
      {
        unit: "Section 7: Scalar and Vector Quantities",
        topics: [
          "Vectors in two dimensions",
          "Magnitude, unit vectors and position vectors",
          "Vector methods in geometry",
        ],
      },
      {
        unit: "Section 8: Rectangular Cartesian Coordinates",
        topics: [
          "Distance, midpoint and dividing a line in a ratio",
          "Equation of a straight line, parallel and perpendicular lines",
        ],
      },
      {
        unit: "Section 9: Calculus",
        topics: [
          "Differentiation of standard functions, products, quotients and composite functions",
          "Tangents, normals, stationary points and rates of change",
          "Integration and areas under curves",
          "Volumes of revolution",
          "Kinematics",
        ],
      },
      {
        unit: "Section 10: Trigonometry",
        topics: [
          "Radians, arc length and sector area",
          "Sine and cosine rules and 3D problems",
          "Trigonometric graphs and identities",
          "Compound angle formulae",
          "Solving trigonometric equations",
        ],
      },
    ],
  },
  biology: {
    name: "Biology",
    topics: [
      {
        unit: "Chapter 1: The Nature and Variety of Living Organisms",
        topics: [
          "(a) Characteristics of living organisms: nutrition, respiration, excretion, response to surroundings, movement, control of internal conditions, reproduction, growth and development",
          "(b) Variety of living organisms — Eukaryotes",
          "Plants: multicellular, chloroplasts (photosynthesis), cellulose cell walls, store starch/sucrose (e.g. maize, peas)",
          "Animals: multicellular, no chloroplasts, no cell walls, movement & nervous coordination, store glycogen (e.g. humans, insects)",
          "Fungi: no photosynthesis, body = mycelium (hyphae), chitin cell walls, saprotrophic nutrition, store glycogen (e.g. Mucor, yeast)",
          "Protoctists: mostly single-celled, plant-like or animal-like (e.g. Amoeba, Chlorella, Plasmodium)",
          "Prokaryotes (Bacteria): single-celled, cell wall/membrane/cytoplasm/plasmids, no nucleus (circular DNA) (e.g. Lactobacillus, Pneumococcus)",
          "Pathogens: disease-causing organisms — bacteria, fungi, protoctists, viruses",
          "Viruses: not living, smaller than bacteria, reproduce inside living cells, protein coat + DNA/RNA (e.g. influenza, HIV, tobacco mosaic virus)",
        ],
      },
      {
        unit: "Chapter 2: Structure and Functions in Living Organisms",
        topics: [
          "(a) Level of organisation",
          "(b) Cell structure",
          "(c) Biological molecules",
          "(d) Movement of substances into and out of cells",
          "(e) Nutrition",
          "(f) Respiration",
          "(g) Gas exchange",
          "(h) Transport",
          "(i) Excretion",
          "(j) Co-ordination and response",
        ],
      },
      {
        unit: "Chapter 3: Reproduction and Inheritance",
        topics: [
          "(a) Reproduction",
          "(b) Inheritance",
        ],
      },
      {
        unit: "Chapter 4: Ecology and the Environment",
        topics: [
          "(a) The organism in the environment",
          "(b) Feeding relationships",
          "(c) Cycles within ecosystems",
          "(d) Human influences on the environment",
        ],
      },
      {
        unit: "Chapter 5: Use of Biological Resources",
        topics: [
          "(a) Food production",
          "(b) Selective breeding",
          "(c) Genetic modification (genetic engineering)",
          "(d) Cloning",
        ],
      },
    ],
  },
  "human-biology": {
    name: "Human Biology",
    topics: [
      {
        unit: "Topic 1: Cells and Tissues",
        topics: [
          "Cell structures seen with light and electron microscopes, and their functions",
          "Structure of DNA and DNA replication (role of DNA polymerase)",
          "Genes, RNA, mutations and protein synthesis (transcription and translation)",
          "Principles of genetic engineering (GM bacteria for insulin, GM plants for vaccines and Golden Rice)",
          "Mitosis: where it occurs and its four main stages",
          "Embryonic and adult stem cells: uses, advantages, disadvantages and ethics",
          "Cells, tissues and organs: bone, muscle, blood, nervous tissue and epithelium",
          "Cells specialised for reproduction (egg and sperm)",
        ],
      },
      {
        unit: "Topic 2: Biological Molecules",
        topics: [
          "Elements and structure of carbohydrates, proteins and lipids",
          "Food tests for glucose, starch, lipid and protein",
          "Practical: vitamin C content and energy content of food",
          "Enzymes as biological catalysts: temperature, pH, substrate concentration and inhibitors",
          "Practical: effect of temperature and pH on enzyme activity",
          "Immobilised enzymes (lactose-free milk, sucrose conversion, glucose test strips) and alginate beads practical",
        ],
      },
      {
        unit: "Topic 3: Movement of Substances into and out of Cells",
        topics: [
          "Diffusion, osmosis (water potential) and active transport",
          "Factors affecting rate: surface area to volume ratio, temperature and concentration gradient",
        ],
      },
      {
        unit: "Topic 4: Bones, Muscles and Joints",
        topics: [
          "Axial and appendicular skeleton and the structure of a long bone",
          "Joints: elbow, shoulder, intervertebral and synovial joints",
          "Antagonistic muscles: biceps and triceps",
          "Diet for healthy muscle and bone development",
          "Causes and symptoms of osteoporosis",
        ],
      },
      {
        unit: "Topic 5: Coordination",
        topics: [
          "Neurones, the central nervous system, brain areas, spinal cord and reflex arcs",
          "Receptors, nerve impulses and synapses (practical: sensory receptors in the skin)",
          "Hormones from the pituitary, adrenal, thyroid, pancreas and gonads; nervous vs hormonal control",
          "The eye: focusing, light intensity, stereoscopic vision, eye defects and corneal transplants",
          "The ear: balance, hearing and noise damage (practical: audible frequency range)",
          "Drugs: legal and illegal drugs, painkillers and the effects of alcohol",
          "Mental illness (schizophrenia, depression) and Alzheimer's disease, vascular dementia and Parkinson's disease",
        ],
      },
      {
        unit: "Topic 6: Nutrition and Energy",
        topics: [
          "Balanced diet, recommended intakes and variations with age, pregnancy, climate and occupation",
          "Sources and functions of nutrients and deficiency diseases",
          "The alimentary canal, peristalsis and dietary fibre",
          "Digestive enzymes, bile and absorption by villi",
          "Teeth: types, structure, growth and care",
          "BMI, obesity, diabetes and cholesterol",
          "Hygienic food preparation, cooking, storage and preservation",
        ],
      },
      {
        unit: "Topic 7: Respiration",
        topics: [
          "Respiration releases energy; inspired vs expired air (practical)",
          "Aerobic respiration word and balanced symbol equations",
          "Anaerobic respiration and how it differs from aerobic respiration",
          "The role of ATP in energy transfer",
        ],
      },
      {
        unit: "Topic 8: Gas Exchange",
        topics: [
          "Structure of the thorax and ventilation (intercostal muscles and diaphragm)",
          "Adaptations of the lungs for gas exchange",
          "Lung capacity, vital capacity, tidal volume and spirometer traces",
          "Regulation of blood carbon dioxide (chemoreceptors)",
          "Exercise: breathing rate, pulse rate, fitness, adrenaline and oxygen debt (practicals)",
          "Damage caused by smoking to the respiratory and cardiovascular systems",
        ],
      },
      {
        unit: "Topic 9: Internal Transport",
        topics: [
          "Composition of blood and the role of plasma",
          "Tissue fluid and the lymphatic system",
          "Red blood cells, ABO blood groups and transfusions",
          "White blood cells, phagocytosis, antibodies and blood clotting",
          "Arteries, veins, capillaries and the general plan of the circulatory system",
          "Structure and function of the heart",
          "Heart disease: causes, prevention and treatment (stents, artificial hearts, transplants)",
          "Statins, plant stanol esters, beta-blockers and ACE inhibitors",
          "Blood pressure and hypertension",
          "Monoclonal antibodies: production and use in detecting and treating disease",
        ],
      },
      {
        unit: "Topic 10: Homeostatic Mechanisms",
        topics: [
          "The skin and temperature regulation",
          "Excretion and the renal system; variation in urine composition",
          "Osmoregulation: hypothalamus, pituitary and ADH",
          "Insulin and glucagon in blood glucose control",
          "Homeostasis and negative feedback",
          "Kidney transplants and dialysis (practical: diffusion through Visking tubing)",
          "Functions of the liver",
        ],
      },
      {
        unit: "Topic 11: Reproduction and Heredity",
        topics: [
          "Fertilisation, zygote and embryo development; meiosis",
          "Male and female reproductive systems",
          "Hormones in the menstrual cycle, pregnancy and secondary sexual characteristics",
          "Pregnancy, birth, breast feeding and growth curves",
          "Contraception methods, their advantages and disadvantages, and IVF",
          "Alleles and genetic terms; sex determination",
          "Monohybrid inheritance, multiple alleles (ABO) and family pedigrees",
          "Inherited conditions (haemophilia, colour blindness, polydactyly, cystic fibrosis) and gene therapy",
          "Variation: genetic, environmental or both",
        ],
      },
      {
        unit: "Topic 12: Disease",
        topics: [
          "Course of a disease and pathogenic microorganisms",
          "Viruses: structure, reproduction, Ebola and HIV",
          "Bacteria: structure, growth curves, antibacterial agents, cholera and gonorrhoea",
          "Oral rehydration therapy and athlete's foot",
          "Vectors: mosquito (malaria) and housefly (typhoid)",
          "Antibody-antigen reaction, vaccines, and natural, artificial, active and passive immunity",
          "Antibiotics and resistant pathogens such as MRSA",
          "Decomposers and sewage treatment",
        ],
      },
    ],
  },
};

const IGCSESubjectDetail = () => {
  const { subject } = useParams<{ subject: string }>();
  const subjectData = subject ? subjectSpecs[subject] : null;
  useSeo(getSubjectSeo("igcse", subject));

  if (!subjectData) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="pt-24 pb-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-2xl font-heading font-bold text-[#1E3A8A]">Subject not found</h1>
            <Button asChild variant="outline" className="mt-4">
              <Link to="/igcse-subjects">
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
            <Link to="/igcse-subjects">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to IGCSE Subjects
            </Link>
          </Button>

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10 md:mb-16"
          >
            <span className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary font-medium text-sm mb-4">
              IGCSE {subjectData.name}
            </span>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-[#1E3A8A] mb-4">
              {subjectData.name}{" "}
              <span className="inline-block px-3 py-1 border-2 border-[#FACC15] rounded-lg">
                Specification
              </span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto text-base md:text-lg">
              Explore the complete syllabus topics for IGCSE {subjectData.name}.
            </p>
          </motion.div>

          {/* Resource Cards */}
          <div className="max-w-3xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            <Link to={`/resources/igcse/${subject}`}>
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
              <div className="bg-card rounded-xl border-2 border-[#FACC15] p-4 sm:p-5 flex items-center justify-between gap-4 hover:shadow-[0_8px_30px_rgba(250,204,21,0.3)] hover:border-[#1E3A8A] transition-all cursor-pointer group">
                <div>
                  <h4 className="font-heading font-bold text-[#1E3A8A] text-base md:text-lg">
                    Download the Official Pearson Specification
                  </h4>
                  <p className="text-muted-foreground text-sm mt-1">
                    Complete IGCSE {subjectData?.name} syllabus document (PDF)
                  </p>
                </div>
                <div className="w-12 h-12 shrink-0 rounded-lg bg-[#FACC15]/20 flex items-center justify-center group-hover:bg-[#FACC15] transition-colors">
                  <Download className="w-6 h-6 text-[#1E3A8A]" />
                </div>
              </div>
            </motion.a>
          )}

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
                <div className="bg-[#1E3A8A]/5 px-4 sm:px-6 py-4 border-b border-[#1E3A8A]">
                  <h2 className="font-heading font-bold text-lg text-[#1E3A8A]">
                    {unit.unit}
                  </h2>
                </div>
                <div className="p-4 sm:p-6">
                  <ul className="space-y-2">
                    {unit.topics.map((topic) => (
                      <li key={topic} className="flex items-start gap-3 text-muted-foreground hover:text-[#1E3A8A] transition-colors cursor-pointer">
                        <ChevronRight className="w-4 h-4 mt-1 shrink-0 text-[#FACC15]" />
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

export default IGCSESubjectDetail;