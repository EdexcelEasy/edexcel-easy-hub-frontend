import { motion } from "framer-motion";
import { Youtube, ExternalLink, Globe } from "lucide-react";
import instructorMohima from "@/assets/instructor-mohima.webp";
import instructorTabeeb from "@/assets/instructor-tabeeb.webp";
import instructorShamee from "@/assets/instructor-shamee.webp";

// Mrimmoaee's personal website. Paste the full address here (e.g. "https://example.com")
// and a "Visit website" link appears on her card. Leave it empty to hide the link.
const MRIMMOAEE_WEBSITE_URL = "";

const instructors = [
  {
    name: "Mohima Ahmed Sneha",
    role: "Physics & Maths Teacher",
    experience: "7+ years of experience",
    youtube: {
      label: "Edexcel Easy",
      url: "https://www.youtube.com/@EdexcelEasy_MohimaAhmedSneha",
    },
    website: "",
    image: instructorMohima,
  },
  {
    name: "Tabeeb Hussain",
    role: "Biology Teacher",
    experience: "4+ years of experience",
    youtube: null,
    website: "",
    image: instructorTabeeb,
  },
  {
    name: "Mrimmoaee Ahmed Shamee",
    role: "ICT & IT Teacher",
    experience: "5+ years of experience",
    youtube: null,
    website: MRIMMOAEE_WEBSITE_URL,
    image: instructorShamee,
  },
];

const Instructors = () => {
  return (
    <section id="instructors" className="py-20 bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-pattern-dots bg-pattern-fade pointer-events-none" />
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 md:mb-16"
        >
          <span className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary font-medium text-sm mb-4">
            Expert Guidance
          </span>
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
            Meet Your{" "}
            <span className="inline-block px-3 py-1 border-2 border-[#FACC15] rounded-lg">
              Instructors
            </span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Learn from experienced educators dedicated to your academic success.
          </p>
        </motion.div>

        {/* Instructors Grid */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {instructors.map((instructor, index) => (
            <motion.div
              key={instructor.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              whileHover={{ y: -8 }}
              className="bg-card rounded-xl p-6 border border-border hover:border-[#1E3A8A] hover:shadow-[0_8px_30px_rgba(250,204,21,0.3)] transition-colors text-center"
            >
              {/* Circular Photo Frame */}
              <motion.div
                whileHover={{ scale: 1.08, rotate: 3 }}
                transition={{ type: "spring", stiffness: 200 }}
                className="w-32 h-32 mx-auto mb-6 rounded-full border-4 border-[#1E3A8A] overflow-hidden bg-muted"
              >
                <img
                  src={instructor.image}
                  alt={instructor.name}
                  width={128}
                  height={128}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </motion.div>

              {/* Name */}
              <h3 className="font-heading font-bold text-xl text-[#1E3A8A] mb-2">
                {instructor.name}
              </h3>

              {/* Role */}
              <p className="text-primary font-medium mb-2">{instructor.role}</p>

              {/* Experience */}
              <p className="text-muted-foreground text-sm mb-4">
                {instructor.experience}
              </p>

              {/* YouTube Link */}
              {instructor.youtube && (
                <a
                  href={instructor.youtube.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-[#1E3A8A] hover:text-[#FACC15] transition-colors group"
                >
                  <Youtube className="w-4 h-4" />
                  <span>View on YouTube - {instructor.youtube.label}</span>
                  <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              )}

              {/* Personal website link (shown only when an address is set) */}
              {instructor.website && (
                <a
                  href={instructor.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-[#1E3A8A] hover:text-[#FACC15] transition-colors group"
                >
                  <Globe className="w-4 h-4" />
                  <span>Visit website</span>
                  <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Instructors;
