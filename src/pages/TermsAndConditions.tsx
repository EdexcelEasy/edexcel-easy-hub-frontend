import { Link } from "react-router-dom";
import LegalPage, { LegalSection, LEGAL_CONTACT_EMAIL } from "@/components/LegalPage";

const ext = "text-[#1E3A8A] underline hover:text-primary";

const TermsAndConditions = () => (
  <LegalPage title="Terms and Conditions">
    <LegalSection title="Using Edexcel Easy">
      <p>
        These terms apply to your use of Edexcel Easy (edexceleasy.org). By using the site you
        agree to them. If you do not agree, please do not use the site.
      </p>
    </LegalSection>

    <LegalSection title="Educational use">
      <p>
        The content on Edexcel Easy is for personal, educational use, to help students revise
        for Edexcel International GCSE and International A Level exams. You may not copy,
        republish or sell our own materials, such as our worksheets, booklets and notes, without
        our permission.
      </p>
      <p>
        We work to keep our materials accurate and up to date, but we cannot promise that every
        page is free of errors. Always check exam details, dates and specifications with your
        school or with Pearson.
      </p>
    </LegalSection>

    <LegalSection title="Past papers and specifications">
      <p>
        Past papers, mark schemes and specifications are created and owned by Pearson Education
        Ltd (Edexcel). Edexcel Easy does not host these files. We link to them on Pearson's own
        website, where Pearson's terms apply. Edexcel Easy is an independent site and is not
        part of, or endorsed by, Pearson.
      </p>
    </LegalSection>

    <LegalSection title="Courses and paid worksheets">
      <p>
        Courses and paid worksheets are arranged by contacting us on WhatsApp. Prices, payment
        and delivery are agreed with you directly in that conversation before you pay.
      </p>
    </LegalSection>

    <LegalSection title="Links to other websites">
      <p>
        We link to other websites, such as Pearson, YouTube, WhatsApp and social media. Those
        websites have their own terms and privacy policies, and we are not responsible for
        their content.
      </p>
    </LegalSection>

    <LegalSection title="Changes">
      <p>
        We may update these terms from time to time. The date at the top of this page shows
        when they last changed.
      </p>
    </LegalSection>

    <LegalSection title="Contact">
      <p>
        Questions about these terms can be sent to{" "}
        <a href={`mailto:${LEGAL_CONTACT_EMAIL}`} className={ext}>
          {LEGAL_CONTACT_EMAIL}
        </a>
        . Please also read our{" "}
        <Link to="/privacy-policy" className={ext}>
          Privacy Policy
        </Link>
        .
      </p>
    </LegalSection>
  </LegalPage>
);

export default TermsAndConditions;
