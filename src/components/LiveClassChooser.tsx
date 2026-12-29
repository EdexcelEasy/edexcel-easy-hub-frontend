import { useState } from "react";
import { MessageCircle } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import ClassRoutine from "@/components/ClassRoutine";
import { liveClassLevels } from "@/data/liveClasses";
import { getLiveClassWhatsAppLink } from "@/lib/whatsapp";

const options = liveClassLevels.flatMap((level) =>
  level.subjects.map(({ subject, routine, whatsapp }) => ({
    value: `${level.name} ${subject}`,
    level: level.name,
    subject,
    routine,
    whatsapp,
  })),
);

const focusRing = "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FACC15]";
const buttonClass = `inline-flex h-14 items-center justify-center gap-2 rounded-xl border-2 px-8 text-base font-semibold transition-colors ${focusRing}`;

/** Subject dropdown with a button that asks to join that subject's live classes, and the subject's class routine */
const LiveClassChooser = () => {
  const [value, setValue] = useState("");
  const [open, setOpen] = useState(false);
  const chosen = options.find((option) => option.value === value);

  return (
    <>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
        <div className="w-full sm:max-w-md">
          <label htmlFor="live-subject" className="mb-2 block text-sm font-semibold text-foreground">
            Subject
          </label>
          <Select value={value} onValueChange={setValue} open={open} onOpenChange={setOpen}>
            <SelectTrigger
              id="live-subject"
              className="h-14 rounded-xl border-2 border-brand bg-card px-4 text-base font-medium text-foreground"
            >
              <SelectValue placeholder="Choose your subject" />
            </SelectTrigger>
            <SelectContent className="max-h-[min(36rem,var(--radix-select-content-available-height))] rounded-xl border-2 border-brand/40">
              {liveClassLevels.map((level) => (
                <SelectGroup key={level.name}>
                  <SelectLabel className="text-brand">{level.name}</SelectLabel>
                  {level.subjects.map(({ subject }) => (
                    <SelectItem key={subject} value={`${level.name} ${subject}`} className="py-2 text-base">
                      {level.name} {subject}
                    </SelectItem>
                  ))}
                </SelectGroup>
              ))}
            </SelectContent>
          </Select>
        </div>

        {chosen ? (
          <a
            href={getLiveClassWhatsAppLink(chosen.level, chosen.subject, chosen.whatsapp)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Join ${chosen.value} live classes on WhatsApp`}
            className={`${buttonClass} border-transparent bg-brand-solid text-white hover:bg-brand-solid/90`}
          >
            <MessageCircle className="w-5 h-5" aria-hidden="true" />
            Join
          </a>
        ) : (
          // Without a subject there is nothing to join yet, so the button opens the dropdown
          <button
            type="button"
            onClick={() => setOpen(true)}
            className={`${buttonClass} border-transparent bg-brand-solid text-white hover:bg-brand-solid/90`}
          >
            Join
          </button>
        )}
      </div>
      <div aria-live="polite">
        {chosen?.routine && <ClassRoutine name={chosen.value} sessions={chosen.routine} />}
      </div>
    </>
  );
};

export default LiveClassChooser;
