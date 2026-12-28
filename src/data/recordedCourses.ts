export interface RecordedCourse {
  /** Last part of the course page's address: /recorded-courses/<slug> */
  slug: string;
  level: "IGCSE" | "IAL";
  title: string;
  description: string;
  /** Exact price as students should see it, with its currency */
  price: string;
  /** Set to true once the videos are ready to sell. Until then the course and its page say "Coming soon". */
  isAvailable?: boolean;
  /** Number of videos, for courses whose video titles are not listed yet */
  videos?: number;
  /** Key in subjectSpecs.ts, for courses that follow a subject's specification topic by topic */
  spec?: string;
  /** YouTube ids of the free videos, in lesson order. A free lesson without one says its video is coming soon. */
  freeVideoIds: string[];
}

/** The first lessons of every course that anyone can watch; the rest show a lock */
export const FREE_LESSONS = 3;

/** Recorded courses grouped by the subject filter above the cards, in the order the filter shows them */
export const recordedCourseGroups: { subject: string; courses: RecordedCourse[] }[] = [
  {
    subject: "IT and ICT",
    courses: [
      {
        slug: "igcse-it-fundamentals",
        level: "IGCSE",
        title: "IT Fundamentals",
        description: "Master the foundations of IT, from hardware basics to software concepts and data representation.",
        price: "$100",
        videos: 24,
        freeVideoIds: [],
      },
      {
        slug: "igcse-ict-essentials",
        level: "IGCSE",
        title: "ICT Essentials",
        description: "Comprehensive coverage of information systems, networking, and digital communication principles.",
        price: "$100",
        videos: 28,
        freeVideoIds: [],
      },
      {
        slug: "ial-it-advanced-topics",
        level: "IAL",
        title: "IT Advanced Topics",
        description: "Deep dive into programming, databases, cybersecurity, and emerging technologies.",
        price: "$100",
        videos: 32,
        freeVideoIds: [],
      },
    ],
  },
  {
    subject: "Physics",
    courses: [
      {
        slug: "igcse-physics",
        level: "IGCSE",
        title: "Physics",
        description: "From forces and electricity to radioactivity and astrophysics, topic by topic.",
        price: "$100",
        spec: "physics",
        freeVideoIds: [],
      },
      {
        slug: "ial-physics",
        level: "IAL",
        title: "Physics",
        description: "Mechanics, waves, electricity, fields, thermodynamics and practical skills, unit by unit.",
        price: "$100",
        spec: "physics",
        freeVideoIds: [],
      },
    ],
  },
  {
    subject: "Chemistry",
    courses: [
      {
        slug: "igcse-chemistry",
        level: "IGCSE",
        title: "Chemistry",
        description: "Principles of chemistry, inorganic, physical and organic chemistry, topic by topic.",
        price: "$100",
        spec: "chemistry",
        freeVideoIds: [],
      },
      {
        slug: "ial-chemistry",
        level: "IAL",
        title: "Chemistry",
        description: "Structure and bonding, energetics, rates, equilibria and organic chemistry, unit by unit.",
        price: "$100",
        spec: "chemistry",
        freeVideoIds: [],
      },
    ],
  },
  {
    subject: "Biology",
    courses: [
      {
        slug: "ial-biology",
        level: "IAL",
        title: "Biology",
        description: "Molecules, cells, energy, immunity, coordination and practical skills, unit by unit.",
        price: "$100",
        spec: "biology",
        freeVideoIds: [],
      },
    ],
  },
  {
    subject: "Maths",
    courses: [
      {
        slug: "igcse-maths-a",
        level: "IGCSE",
        title: "Maths A",
        description: "Number, algebra, graphs, geometry, vectors, statistics and probability.",
        price: "$100",
        spec: "mathematics-a",
        freeVideoIds: [],
      },
      {
        slug: "igcse-maths-b",
        level: "IGCSE",
        title: "Maths B",
        description: "Number, sets, algebra, functions, matrices, geometry, trigonometry and statistics.",
        price: "$100",
        spec: "mathematics-b",
        freeVideoIds: [],
      },
      {
        slug: "igcse-further-pure-maths",
        level: "IGCSE",
        title: "Further Pure Maths",
        description: "Logarithms, quadratics, series, vectors, calculus and trigonometry.",
        price: "$100",
        spec: "further-pure-mathematics",
        freeVideoIds: [],
      },
      {
        slug: "ial-maths",
        level: "IAL",
        title: "Maths",
        description: "Pure Mathematics 1 to 4, with Statistics 1 and Mechanics 1.",
        price: "$100",
        spec: "mathematics",
        freeVideoIds: [],
      },
    ],
  },
  {
    subject: "Computer Science",
    courses: [
      {
        slug: "igcse-computer-science",
        level: "IGCSE",
        title: "Computer Science",
        description: "Problem solving, programming, data, computers and networks, topic by topic.",
        price: "$100",
        spec: "computer-science",
        freeVideoIds: [],
      },
    ],
  },
];

export const recordedCourses = recordedCourseGroups.flatMap((group) => group.courses);

export const getRecordedCourse = (slug?: string) => recordedCourses.find((course) => course.slug === slug);

export const getCoursePath = (course: RecordedCourse) => `/recorded-courses/${course.slug}`;
