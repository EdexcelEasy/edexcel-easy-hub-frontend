import type { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const LEGAL_CONTACT_EMAIL = "mrimmoaeeahmed@gmail.com";
export const LEGAL_LAST_UPDATED = "20 December 2026";

export const LegalSection = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="mb-8">
    <h2 className="text-xl md:text-2xl font-heading font-bold text-brand mb-3">{title}</h2>
    <div className="space-y-3 text-muted-foreground leading-relaxed">{children}</div>
  </section>
);

const LegalPage = ({
  title,
  lastUpdated = LEGAL_LAST_UPDATED,
  children,
}: {
  title: string;
  lastUpdated?: string;
  children: ReactNode;
}) => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <main className="pt-24 pb-20">
      <div className="container mx-auto px-4">
        <Button asChild variant="ghost" className="mb-8 text-primary hover:text-primary/80">
          <Link to="/">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
        </Button>
        <article className="max-w-3xl mx-auto">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-brand mb-3">{title}</h1>
          <p className="text-sm text-muted-foreground mb-10">Last updated: {lastUpdated}</p>
          {children}
        </article>
      </div>
    </main>
    <Footer />
  </div>
);

export default LegalPage;
