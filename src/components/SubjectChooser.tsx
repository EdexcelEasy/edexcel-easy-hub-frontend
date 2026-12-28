import { useState } from "react";
import { MessageCircle, Play, Video, type LucideIcon } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { getCourseWhatsAppLink, getLiveClassWhatsAppLink } from "@/lib/whatsapp";

// Every subject here is offered both as a recorded course and as live classes
const levels = [
  {
    name: "IGCSE",
    subjects: ["Physics", "Chemistry", "Maths B", "Maths A", "Further Pure Maths", "ICT", "Computer Science"],
  },
  {
    name: "IAL",
    subjects: ["Physics", "Maths", "Chemistry", "IT", "Biology"],
  },
];

const options = levels.flatMap((level) =>
  level.subjects.map((subject) => ({ value: `${level.name} ${subject}`, level: level.name, subject })),
);

const focusRing = "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FACC15]";
const buttonClass = `mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-colors ${focusRing}`;

interface ChoiceProps {
  icon: LucideIcon;
  title: string;
  description: string;
  action: string;
  /** WhatsApp link for the chosen subject; empty until one is chosen */
  href?: string;
  label: string;
  onChooseSubject: () => void;
}

const Choice = ({ icon: Icon, title, description, action, href, label, onChooseSubject }: ChoiceProps) => (
  <div className="flex flex-col rounded-2xl border-2 border-brand bg-card p-5 sm:p-6">
    <h3 className="flex items-center gap-3 font-heading text-xl font-bold text-brand">
      <Icon className="w-5 h-5 shrink-0" aria-hidden="true" />
      {title}
    </h3>
    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{description}</p>
    {href ? (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
        className={`${buttonClass} border-2 border-transparent bg-brand-solid text-white hover:bg-brand-solid/90`}
      >
        <MessageCircle className="w-4 h-4" aria-hidden="true" />
        {action}
      </a>
    ) : (
      <button
        type="button"
        onClick={onChooseSubject}
        className={`${buttonClass} border-2 border-brand/40 text-brand hover:border-brand`}
      >
        Choose a subject first
      </button>
    )}
  </div>
);

/** One subject dropdown, with that subject's recorded course and live classes side by side */
const SubjectChooser = () => {
  const [value, setValue] = useState("");
  const [open, setOpen] = useState(false);
  const chosen = options.find((option) => option.value === value);
  const openDropdown = () => setOpen(true);

  return (
    <>
      <div className="max-w-md">
        <label htmlFor="course-subject" className="mb-2 block text-sm font-semibold text-foreground">
          Subject
        </label>
        <Select value={value} onValueChange={setValue} open={open} onOpenChange={setOpen}>
          <SelectTrigger
            id="course-subject"
            className="h-14 rounded-xl border-2 border-brand bg-card px-4 text-base font-medium text-foreground"
          >
            <SelectValue placeholder="Choose your subject" />
          </SelectTrigger>
          <SelectContent className="max-h-[min(36rem,var(--radix-select-content-available-height))] rounded-xl border-2 border-brand/40">
            {levels.map((level) => (
              <SelectGroup key={level.name}>
                <SelectLabel className="text-brand">{level.name}</SelectLabel>
                {level.subjects.map((subject) => (
                  <SelectItem key={subject} value={`${level.name} ${subject}`} className="py-2 text-base">
                    {level.name} {subject}
                  </SelectItem>
                ))}
              </SelectGroup>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2 md:gap-6">
        <Choice
          icon={Play}
          title="Recorded course"
          description={`Buy the ${chosen ? `${chosen.value} ` : ""}video lessons and watch them at your own pace.`}
          action="Enrol"
          href={chosen && getCourseWhatsAppLink(`recorded ${chosen.value}`)}
          label={`Enrol in the recorded ${value} course on WhatsApp`}
          onChooseSubject={openDropdown}
        />
        <Choice
          icon={Video}
          title="Live classes"
          description={`Learn ${chosen ? `${chosen.value} ` : ""}with a teacher in real time. Ask about class times and fees on WhatsApp.`}
          action="Join"
          href={chosen && getLiveClassWhatsAppLink(chosen.level, chosen.subject)}
          label={`Join ${value} live classes on WhatsApp`}
          onChooseSubject={openDropdown}
        />
      </div>
    </>
  );
};

export default SubjectChooser;
