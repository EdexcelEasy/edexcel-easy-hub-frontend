import type { ReactNode } from "react";
import { Globe } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { socialIcons } from "@/components/socialIcons";
import { instructorPhotos } from "@/data/instructorPhotos";
import { instructors, type InstructorLinks } from "@/data/instructors";

const logo = (icon: ReactNode) => (
  <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
    {icon}
  </svg>
);

// Every link a teacher can have, in the order the buttons appear
const linkTypes: { key: keyof InstructorLinks; label: string; color: string; icon: ReactNode }[] = [
  { key: "youtube", label: "YouTube", color: "bg-[#FF0000]", icon: logo(socialIcons.youtube) },
  { key: "facebook", label: "Facebook", color: "bg-[#1877F2]", icon: logo(socialIcons.facebook) },
  {
    key: "instagram",
    label: "Instagram",
    color: "bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF]",
    icon: logo(socialIcons.instagram),
  },
  { key: "tiktok", label: "TikTok", color: "bg-black", icon: logo(socialIcons.tiktok) },
  { key: "whatsapp", label: "WhatsApp channel", color: "bg-[#25D366]", icon: logo(socialIcons.whatsapp) },
  {
    key: "website",
    label: "Website",
    color: "bg-[#1E3A8A]",
    icon: <Globe className="h-4 w-4" aria-hidden="true" />,
  },
];

const Instructors = () => (
  <div className="min-h-screen bg-background">
    <Navbar />

    {/* Header band, in the same style as the blog and courses pages */}
    <header className="pt-28 pb-14 md:pb-16 bg-gradient-to-br from-[#1E3A8A] via-[#1E40AF] to-[#2563EB]">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-white leading-tight mb-4">
            Meet your{" "}
            <span className="inline-block px-3 py-1 border-2 border-[#FACC15] rounded-lg text-[#FACC15]">
              Instructors
            </span>
          </h1>
          <p className="text-white/85 text-base md:text-lg max-w-2xl">
            The teachers behind Edexcel Easy. See what they teach and follow them for lessons and updates.
          </p>
        </div>
      </div>
    </header>

    <main className="container mx-auto px-4 py-6 md:py-10">
      <ul className="max-w-6xl mx-auto divide-y divide-border">
        {instructors.map((teacher) => {
          const links = linkTypes.filter(({ key }) => teacher.links[key]);
          return (
            <li key={teacher.name}>
              <article className="grid gap-x-10 py-10 md:py-12 items-start sm:grid-cols-[10rem_1fr] sm:grid-rows-[auto_auto_1fr] lg:grid-cols-[10rem_1fr_auto] lg:grid-rows-[auto_1fr]">
                <img
                  src={instructorPhotos[teacher.photo]}
                  alt={teacher.name}
                  width={160}
                  height={160}
                  decoding="async"
                  className="mb-6 sm:mb-0 sm:row-span-3 lg:row-span-2 h-36 w-36 sm:h-40 sm:w-40 rounded-full object-cover bg-muted ring-4 ring-[#FACC15] ring-offset-4 ring-offset-background"
                />

                <div>
                  <h2 className="font-heading text-2xl md:text-3xl font-bold text-brand leading-tight">
                    {teacher.name}
                  </h2>
                  <p className="mt-1 text-base md:text-lg text-foreground/80">{teacher.role}</p>
                </div>

                {/* Fixed columns, so the figures line up with each other and from teacher to teacher */}
                <ul className="mt-4 space-y-4 sm:col-start-2 lg:mt-0 lg:col-start-3 lg:row-start-1 lg:row-span-2">
                  {teacher.experience.map(({ years, label }) => (
                    <li key={label} className="grid grid-cols-[4rem_10rem] md:grid-cols-[5.25rem_10rem] items-center gap-3">
                      <span className="font-heading text-4xl md:text-5xl font-bold leading-none text-brand lg:text-right">
                        {years}
                      </span>
                      <span className="text-sm leading-tight text-muted-foreground">
                        years of {label}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="sm:col-start-2">
                  {teacher.bio && (
                    <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">{teacher.bio}</p>
                  )}

                  {teacher.subjects && (
                    <div className="mt-4">
                      <h3 className="text-sm font-medium text-muted-foreground mb-2">Teaches</h3>
                      <ul className="flex flex-wrap gap-2">
                        {teacher.subjects.map((subject) => (
                          <li
                            key={subject}
                            className="rounded-md bg-[#FACC15]/20 px-2.5 py-1 text-sm font-medium text-foreground"
                          >
                            {subject}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {links.length > 0 && (
                    <div className="mt-6">
                      <h3 className="text-sm font-medium text-muted-foreground mb-3">Follow {teacher.shortName}</h3>
                      <ul className="flex flex-wrap gap-2.5">
                        {links.map(({ key, label, color, icon }) => (
                          <li key={key}>
                            <a
                              href={teacher.links[key]}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${teacher.name}: ${label}`}
                              className="inline-flex min-h-11 items-center gap-2.5 rounded-full border border-border bg-card py-1.5 pl-1.5 pr-4 text-sm font-semibold text-foreground transition-colors hover:border-brand focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FACC15]"
                            >
                              <span className={`flex h-8 w-8 items-center justify-center rounded-full text-white ${color}`}>
                                {icon}
                              </span>
                              {label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </article>
            </li>
          );
        })}
      </ul>
    </main>

    <Footer />
  </div>
);

export default Instructors;
