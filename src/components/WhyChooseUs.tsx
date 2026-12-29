import { motion } from "framer-motion";
import { BookOpen, CheckCircle, FileText, GraduationCap, ListChecks, Users, Zap } from "lucide-react";
import { Link } from "react-router-dom";

const features = [
  {
    icon: GraduationCap,
    title: "Teachers who know their subject",
    description: "Every teacher has 6+ years of experience. See who they are and what they teach.",
    link: "/instructors",
  },
  {
    icon: FileText,
    title: "Free past papers and mark schemes",
    description: "Practise with real Edexcel papers, sorted by subject. Each file opens on Pearson's official website.",
    link: "/igcse-past-papers",
  },
  {
    icon: ListChecks,
    title: "Know what your exam covers",
    description: "See each subject's specification topic by topic, so you know what to study.",
    link: "/igcse-subjects",
  },
  {
    icon: Users,
    title: "Live classes with a teacher",
    description: "Learn IGCSE and IAL subjects in real time. Choose your subject and join through WhatsApp.",
    link: "/live-courses",
  },
  {
    icon: BookOpen,
    title: "Courses for IGCSE and IAL",
    description: "See what each recorded course covers and what it costs before you enrol.",
    link: "/recorded-courses",
  },
  {
    icon: Zap,
    title: "Quicker revision",
    description: "Cheat sheets bring formulas, definitions and diagrams together for the days before your exam.",
    link: "/cheatsheets",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-20 bg-muted/30 relative overflow-hidden">
      <div className="absolute inset-0 bg-pattern-grid bg-pattern-fade pointer-events-none" />
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 md:mb-16"
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-brand-solid text-white font-medium text-sm mb-6">
            <CheckCircle className="w-4 h-4" />
            Why Choose Us
          </div>
          
          {/* Heading */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold italic text-brand mb-6">
            Everything You Need to Succeed
          </h2>
          
          {/* Subtitle */}
          <p className="text-muted-foreground max-w-2xl mx-auto text-base md:text-lg">
            Teachers, past papers and revision help for Edexcel IGCSE and International A Level, all in one place.
          </p>
        </motion.div>

        {/* Feature Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {features.map((feature, index) => {
            const isExternal = feature.link.startsWith("#");
            const Wrapper = isExternal ? "a" : Link;
            const wrapperProps = isExternal ? { href: feature.link } : { to: feature.link };
            return (
              <Wrapper key={feature.title} {...(wrapperProps as any)}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -6, scale: 1.02 }}
                  className="relative bg-card rounded-xl p-3 md:p-4 border border-border overflow-hidden group hover:border-brand hover:shadow-[0_8px_30px_rgba(250,204,21,0.3)] transition-colors cursor-pointer h-full"
                >
                  <div className="absolute top-0 right-0 w-12 h-12 md:w-16 md:h-16 bg-muted/50 rounded-bl-[60px] -z-0 group-hover:bg-[#FACC15]/30 transition-colors" />
                  <motion.div
                    whileHover={{ rotate: -8, scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="relative z-10 w-8 h-8 md:w-10 md:h-10 rounded-lg border-2 border-brand/20 flex items-center justify-center mb-2 md:mb-3 bg-background group-hover:border-brand"
                  >
                    <feature.icon className="w-4 h-4 md:w-5 md:h-5 text-brand" />
                  </motion.div>
                  <h3 className="relative z-10 font-heading font-bold text-sm lg:text-base text-brand mb-1">
                    {feature.title}
                  </h3>
                  <p className="relative z-10 text-muted-foreground text-xs lg:text-sm leading-snug">
                    {feature.description}
                  </p>
                </motion.div>
              </Wrapper>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;