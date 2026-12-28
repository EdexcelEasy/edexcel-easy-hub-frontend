import { useState, type FormEvent } from "react";
import { ChevronDown, MapPin, MessageCircle, Send } from "lucide-react";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { getTeacherWhatsAppLink } from "@/lib/whatsapp";

// Each subject's messages go to one of two Netlify forms, and each form emails a different teacher.
// The forms are declared in public/__forms.html; their email addresses are set in Netlify, not here.
const formBySubject: Record<string, string> = {
  Physics: "contact-physics-biology-maths",
  Biology: "contact-physics-biology-maths",
  "Human Biology": "contact-physics-biology-maths",
  "Maths A": "contact-physics-biology-maths",
  "Maths B": "contact-physics-biology-maths",
  "Further Pure Maths": "contact-physics-biology-maths",
  "IAL Maths": "contact-physics-biology-maths",
  "IAL Further Maths": "contact-physics-biology-maths",
  Chemistry: "contact-it-chemistry",
  ICT: "contact-it-chemistry",
  IT: "contact-it-chemistry",
  "Computer Science": "contact-it-chemistry",
};

const whatsAppContacts = [
  {
    name: "Mohima Ahmed",
    subjects: "Physics, Biology, Human Biology and all Maths",
    number: "8801842900265",
    displayNumber: "+880 1842 900265",
  },
  {
    name: "Mrimmoaee Ahmed",
    subjects: "IT, ICT, Computer Science and Chemistry",
    number: "8801953303300",
    displayNumber: "+880 1953 303300",
  },
];

const fieldClass =
  "w-full rounded-xl border-2 border-brand/40 bg-background px-4 py-3 text-base text-foreground placeholder:text-muted-foreground hover:border-brand focus-visible:outline-none focus-visible:border-brand focus-visible:ring-4 focus-visible:ring-[#FACC15]/60";
const labelClass = "mb-2 block text-sm font-semibold text-foreground";
const focusRing = "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FACC15]";

const Required = () => (
  <span aria-hidden="true" className="text-destructive">
    {" "}
    *
  </span>
);

type Status = "idle" | "sending" | "sent" | "failed";

const ContactForm = () => {
  const [subject, setSubject] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    data.set("form-name", formBySubject[subject]);
    data.set("subject", `Edexcel Easy website: ${subject} message`);
    setStatus("sending");
    try {
      const response = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(data as unknown as Record<string, string>).toString(),
      });
      setStatus(response.ok ? "sent" : "failed");
    } catch {
      setStatus("failed");
    }
  };

  if (status === "sent") {
    return (
      <div role="status">
        <h2 className="font-heading text-2xl font-bold text-brand mb-2">Message sent</h2>
        <p className="text-muted-foreground mb-6">
          Our {subject} teacher will reply by email or WhatsApp.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubject("");
            setStatus("idle");
          }}
          className={`rounded-lg border-2 border-brand/40 px-5 py-3 text-sm font-semibold text-brand hover:border-brand transition-colors ${focusRing}`}
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2 className="font-heading text-2xl font-bold text-brand mb-6">Send us a message</h2>
      {/* Hidden from people; anything typed here marks the message as spam */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      <div className="space-y-5">
        <div>
          <label htmlFor="contact-subject" className={labelClass}>
            Subject
            <Required />
          </label>
          <div className="relative">
            <select
              id="contact-subject"
              name="course-subject"
              required
              value={subject}
              onChange={(event) => setSubject(event.target.value)}
              className={`${fieldClass} appearance-none pr-12`}
            >
              <option value="" disabled>
                Choose your subject
              </option>
              {Object.keys(formBySubject).map((name) => (
                <option key={name} value={name} className="bg-card text-foreground">
                  {name}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-4 top-1/2 w-5 h-5 -translate-y-1/2 text-brand"
              aria-hidden="true"
            />
          </div>
        </div>
        <div>
          <label htmlFor="contact-name" className={labelClass}>
            Your name <span className="font-normal text-muted-foreground">(optional)</span>
          </label>
          <input id="contact-name" name="name" type="text" autoComplete="name" className={fieldClass} />
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-email" className={labelClass}>
              Your email
              <Required />
            </label>
            <input id="contact-email" name="email" type="email" required autoComplete="email" className={fieldClass} />
          </div>
          <div>
            <label htmlFor="contact-whatsapp" className={labelClass}>
              WhatsApp number
              <Required />
            </label>
            <input
              id="contact-whatsapp"
              name="whatsapp-number"
              type="tel"
              required
              autoComplete="tel"
              placeholder="+880 1XXX XXXXXX"
              // Digits with an optional + and the usual spacing, 7 to 15 digits long
              pattern="\s*\+?([\s\(\)\.\-]*[0-9]){7,15}[\s\(\)\.\-]*"
              title="Enter your WhatsApp number with the country code, such as +880 1712 345678"
              className={fieldClass}
            />
          </div>
        </div>
        <div>
          <label htmlFor="contact-message" className={labelClass}>
            Message
            <Required />
          </label>
          <textarea id="contact-message" name="message" required rows={6} className={`${fieldClass} resize-y`} />
        </div>
      </div>

      {status === "failed" && (
        <p role="alert" className="mt-5 text-sm font-medium text-destructive">
          Your message was not sent. Check your connection and try again, or write to us on WhatsApp.
        </p>
      )}
      <button
        type="submit"
        disabled={status === "sending"}
        className={`mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-solid px-8 py-4 text-base font-semibold text-white hover:bg-brand-solid/90 disabled:opacity-70 transition-colors sm:w-auto ${focusRing}`}
      >
        <Send className="w-5 h-5" aria-hidden="true" />
        {status === "sending" ? "Sending" : "Send"}
      </button>
    </form>
  );
};

const Contact = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <header className="pt-28 pb-14 md:pb-16 bg-gradient-to-br from-[#1E3A8A] via-[#1E40AF] to-[#2563EB]">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-white leading-tight mb-4">
            Contact{" "}
            <span className="inline-block px-3 py-1 border-2 border-[#FACC15] rounded-lg text-[#FACC15]">us</span>
          </h1>
          <p className="text-white/85 text-base md:text-lg max-w-2xl">
            Choose your subject and your message goes straight to the teacher for it.
          </p>
        </div>
      </div>
    </header>

    <main className="container mx-auto px-4 py-12 md:py-16">
      <div className="max-w-6xl mx-auto grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="rounded-2xl border-2 border-brand bg-card p-5 sm:p-8">
          <ContactForm />
        </div>
        <aside aria-labelledby="whatsapp-heading" className="lg:pt-8">
          <h2 id="whatsapp-heading" className="font-heading text-xl font-bold text-brand mb-2">
            Prefer WhatsApp?
          </h2>
          <p className="text-muted-foreground mb-4">Message the teacher for your subject directly.</p>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {whatsAppContacts.map((teacher) => (
              <li key={teacher.name} className="flex flex-col rounded-2xl border-2 border-brand/30 bg-card p-5">
                <h3 className="font-heading font-bold text-brand">{teacher.name}</h3>
                <p className="mt-1 flex-1 text-sm text-muted-foreground">{teacher.subjects}</p>
                <p className="mt-3 text-sm font-medium text-foreground">{teacher.displayNumber}</p>
                <a
                  href={getTeacherWhatsAppLink(teacher.number, teacher.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Message ${teacher.name} on WhatsApp`}
                  className={`mt-4 inline-flex items-center justify-center gap-2 rounded-lg bg-brand-solid px-5 py-3 text-sm font-semibold text-white hover:bg-brand-solid/90 transition-colors ${focusRing}`}
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  Open WhatsApp
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
            Dhaka, Bangladesh
          </p>
        </aside>
      </div>
    </main>
    <Footer />
  </div>
);

export default Contact;
