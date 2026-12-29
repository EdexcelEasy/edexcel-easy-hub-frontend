import { Mail, MessageCircle, MapPin, Facebook, Instagram, Youtube } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "@/assets/logo.webp";
import { teacherContacts } from "@/data/contacts";
import { getTeacherWhatsAppLink } from "@/lib/whatsapp";

const GoogleIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
  </svg>
);

const focusRing = "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-accent";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Instagram, href: "https://www.instagram.com/edexceleasy_/", label: "Instagram" },
    { icon: Facebook, href: "https://www.facebook.com/edexceleasy", label: "Facebook" },
    { icon: Youtube, href: "https://www.youtube.com/@EdexcelEasy_MohimaAhmedSneha", label: "YouTube" },
    { icon: GoogleIcon, href: "https://share.google/HTTtw4fviuWeKmZDD", label: "Google" },
  ];

  return (
    <footer id="contact" className="navy-surface bg-[hsl(222_72%_16%)] dark:bg-card text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
          {/* Brand */}
          <div>
            <Link to="/" className={`inline-flex items-center gap-2 rounded ${focusRing}`}>
              <img src={logo} alt="" width={48} height={48} className="w-12 h-12 object-contain" />
              <span className="font-heading text-xl font-bold">
                Edexcel <span className="text-accent">Easy</span>
              </span>
            </Link>
            <p className="mt-4 max-w-md text-primary-foreground/75">
              Past papers, worksheets and online classes for Edexcel IGCSE and International A Level students.
            </p>
            <p className="mt-4 flex items-center gap-2 text-sm text-primary-foreground/75">
              <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
              Dhaka, Bangladesh
            </p>
            <ul className="mt-6 flex gap-3">
              {socialLinks.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Edexcel Easy on ${social.label}`}
                    className={`w-11 h-11 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors ${focusRing}`}
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* One contact for each group of subjects */}
          <div>
            <h2 className="font-heading text-lg font-bold">Ask the teacher for your subject</h2>
            <ul className="mt-4 grid gap-4 sm:grid-cols-2">
              {teacherContacts.map((teacher) => (
                <li key={teacher.name} className="rounded-2xl border border-primary-foreground/20 p-5">
                  <p className="font-heading font-bold text-accent">{teacher.subjects}</p>
                  <p className="mt-1 text-sm text-primary-foreground/75">{teacher.name}</p>
                  <a
                    href={getTeacherWhatsAppLink(teacher.number, teacher.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`WhatsApp ${teacher.name}, ${teacher.displayNumber}`}
                    className={`mt-3 flex min-h-11 items-center gap-3 rounded text-sm font-medium hover:text-accent transition-colors ${focusRing}`}
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    {teacher.displayNumber}
                  </a>
                  <a
                    href={`mailto:${teacher.email}`}
                    className={`flex min-h-11 items-center gap-3 rounded text-sm font-medium hover:text-accent transition-colors ${focusRing}`}
                  >
                    <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span className="min-w-0 break-all">{teacher.email}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-foreground/10 mt-12 pt-8 text-center">
          <div className="flex items-center justify-center flex-wrap gap-x-6 mb-2 text-sm">
            <Link to="/privacy-policy" className="inline-block py-2 text-primary-foreground/70 hover:text-accent transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="inline-block py-2 text-primary-foreground/70 hover:text-accent transition-colors">
              Terms and Conditions
            </Link>
          </div>
          <p className="text-sm text-primary-foreground/60">
            © {currentYear} Edexcel Easy. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
