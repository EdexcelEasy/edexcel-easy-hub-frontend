// No picture imports here: the build step (scripts/pageText.ts) uses this list too.

export interface InstructorLinks {
  youtube: string;
  facebook: string;
  instagram: string;
  tiktok: string;
  /** WhatsApp channel, e.g. "https://whatsapp.com/channel/..." */
  whatsapp: string;
  website: string;
}

export interface Instructor {
  name: string;
  /** Used in "Follow ..." */
  shortName: string;
  role: string;
  /** One entry per kind of experience, e.g. { years: "10+", label: "teaching experience" } */
  experience: { years: string; label: string }[];
  /** Optional: what they teach, shown as a list under their name */
  subjects?: string[];
  /** Optional: a sentence or two about them */
  bio?: string;
  /** Which picture to show, from instructorPhotos.ts */
  photo: "mohima" | "mrimmoaee" | "tabeeb";
  links: InstructorLinks;
}

// To add a link, paste the full address (starting with https://) between the quotes.
// A button for it then appears under that teacher. Links left as "" stay hidden.
export const instructors: Instructor[] = [
  {
    name: "Mohima Ahmed Sneha",
    shortName: "Mohima",
    role: "Physics & Maths Teacher",
    experience: [{ years: "7+", label: "experience" }],
    photo: "mohima",
    links: {
      youtube: "https://www.youtube.com/@EdexcelEasy_MohimaAhmedSneha",
      facebook: "",
      instagram: "",
      tiktok: "",
      whatsapp: "",
      website: "",
    },
  },
  {
    name: "Mrimmoaee Ahmed",
    shortName: "Mrimmoaee",
    role: "Software Engineer & Teacher",
    experience: [
      { years: "10+", label: "teaching experience" },
      { years: "8+", label: "software engineering experience" },
    ],
    subjects: ["IGCSE ICT", "IGCSE Computer Science", "IAL Computer Science", "IAL IT", "Chemistry"],
    bio: "Mrimmoaee is a software engineer who teaches Edexcel students online. She makes video lessons on YouTube and shares coding tricks, exam tips and common mistakes to help students prepare for their exams.",
    photo: "mrimmoaee",
    links: {
      youtube: "https://www.youtube.com/@edexceleasyict",
      facebook: "https://www.facebook.com/240937902433689",
      instagram: "https://www.instagram.com/mrimmoaeeahmed/",
      tiktok: "",
      whatsapp: "https://whatsapp.com/channel/0029VbD3XENCBtxNw2mwk70T",
      website: "https://mrimmoaeeahmed.com",
    },
  },
  {
    name: "Tabeeb Hussain",
    shortName: "Tabeeb",
    role: "Biology Teacher",
    experience: [{ years: "6+", label: "experience" }],
    photo: "tabeeb",
    links: {
      youtube: "",
      facebook: "",
      instagram: "",
      tiktok: "",
      whatsapp: "",
      website: "",
    },
  },
];
