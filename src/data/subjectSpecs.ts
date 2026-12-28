// Topic lists from the official Pearson specifications, used on the subject pages and the course pages.

export interface SubjectSpec {
  name: string;
  topics: { unit: string; topics: string[] }[];
}

export const igcseSpecs: Record<string, SubjectSpec> = {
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

export const ialSpecs: Record<string, SubjectSpec> = {
  physics: {
    name: "Physics",
    topics: [
      {
        unit: "Unit 1: Mechanics and Materials",
        topics: [
          "Topic 1: Mechanics",
          "Topic 2: Materials",
        ],
      },
      {
        unit: "Unit 2: Waves and Electricity",
        topics: [
          "Topic 3: Waves and the Particle Nature of Light",
          "Topic 4: Electric Circuits",
        ],
      },
      {
        unit: "Unit 3: Practical Skills in Physics I",
        topics: [
          "Written paper on practical skills from Units 1 and 2",
          "Planning, implementation and measurements",
          "Analysis, conclusions and evaluation",
        ],
      },
      {
        unit: "Unit 4: Further Mechanics, Fields and Particles",
        topics: [
          "Topic 5: Further Mechanics",
          "Topic 6: Electric and Magnetic Fields",
          "Topic 7: Nuclear and Particle Physics",
        ],
      },
      {
        unit: "Unit 5: Thermodynamics, Radiation, Oscillations and Cosmology",
        topics: [
          "Topic 8: Thermodynamics",
          "Topic 9: Nuclear Decay",
          "Topic 10: Oscillations",
          "Topic 11: Astrophysics and Cosmology",
        ],
      },
      {
        unit: "Unit 6: Practical Skills in Physics II",
        topics: [
          "Written paper on practical skills from Units 4 and 5",
          "Planning, implementation and measurements",
          "Analysis, conclusions and evaluation",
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
          "1. Algebra and functions",
          "2. Coordinate geometry in the (x, y) plane",
          "3. Trigonometry",
          "4. Differentiation",
          "5. Integration",
        ],
      },
      {
        unit: "Unit P2: Pure Mathematics 2",
        topics: [
          "1. Proof",
          "2. Algebra and functions",
          "3. Coordinate geometry in the (x, y) plane",
          "4. Sequences and series",
          "5. Exponentials and logarithms",
          "6. Trigonometry",
          "7. Differentiation",
          "8. Integration",
        ],
      },
      {
        unit: "Unit P3: Pure Mathematics 3",
        topics: [
          "1. Algebra and functions",
          "2. Trigonometry",
          "3. Exponentials and logarithms",
          "4. Differentiation",
          "5. Integration",
          "6. Numerical methods",
        ],
      },
      {
        unit: "Unit P4: Pure Mathematics 4",
        topics: [
          "1. Proof",
          "2. Algebra and functions",
          "3. Coordinate geometry in the (x, y) plane",
          "4. Binomial expansion",
          "5. Differentiation",
          "6. Integration",
          "7. Vectors",
        ],
      },
      {
        unit: "Unit S1: Statistics 1",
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
        unit: "Unit M1: Mechanics 1",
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
        unit: "Optional units also available",
        topics: [
          "Unit S2: Statistics 2",
          "Unit M2: Mechanics 2",
          "Unit D1: Decision Mathematics 1",
          "Full IAL: P1–P4 plus M1 and S1, M1 and D1, M1 and M2, S1 and D1, or S1 and S2",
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
