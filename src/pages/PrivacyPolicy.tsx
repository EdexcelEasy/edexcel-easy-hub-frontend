import { Link } from "react-router-dom";
import LegalPage, { LegalSection, LEGAL_CONTACT_EMAIL } from "@/components/LegalPage";

const ext = "text-brand underline hover:text-primary";

const PrivacyPolicy = () => (
  <LegalPage title="Privacy Policy" lastUpdated="28 December 2026">
    <LegalSection title="About this policy">
      <p>
        This Privacy Policy explains what information is collected when you use Edexcel Easy
        (edexceleasy.org), how it is used, and the choices you have. Edexcel Easy is an
        education website with revision resources and links to past papers for Edexcel
        International GCSE and International A Level students.
      </p>
    </LegalSection>

    <LegalSection title="Information we collect">
      <p>
        You can use Edexcel Easy without creating an account, and the site has no sign-up or
        login. We never ask for payment details on this website, and we ask for your email
        address and WhatsApp number only if you write to us with the contact form.
      </p>
      <p>
        <strong>Contact form.</strong> When you send a message from the{" "}
        <Link to="/contact" className={ext}>
          Contact page
        </Link>
        , we receive your email address, WhatsApp number, subject and message, and your name if you
        give it. Netlify, which hosts this
        site, stores the message and emails it to the teacher for your subject. We use it only
        to answer you.
      </p>
      <p>
        <strong>WhatsApp messages.</strong> The chat button and the buy buttons open
        WhatsApp with a message ready for you to send. The website itself does not store
        these messages. If you choose to send the message, WhatsApp delivers it to us, and we see the
        details you share there (such as your name, phone number and message). We use them only
        to answer you and to arrange any course or worksheet you ask about.
      </p>
      <p>
        <strong>Technical information.</strong> Like most websites, the services that run this
        site receive basic technical information when you visit, such as your IP address,
        browser type and the page you asked for. The site is hosted by Netlify, which keeps
        server logs to deliver and protect the site. Fonts are loaded from Google Fonts, so your
        browser connects to Google's servers to download them.
      </p>
      <p>
        <strong>Analytics.</strong> We use Google Analytics to understand how visitors use the
        site, such as which pages are viewed, roughly where visitors are, and the type of
        device and browser they use. We use this only to improve the site.
      </p>
    </LegalSection>

    <LegalSection title="Cookies">
      <p>
        Google Analytics sets cookies (with names starting with "_ga") to tell visits apart and
        count returning visitors. Some of the other services named on this page may use cookies
        or similar technology under their own policies. You can block or delete cookies in your
        browser settings, or stop Google Analytics on every site with Google's{" "}
        <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer" className={ext}>
          opt-out browser add-on
        </a>
        . Read more about{" "}
        <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer" className={ext}>
          how Google uses this information
        </a>
        .
      </p>
    </LegalSection>

    <LegalSection title="Advertising">
      <p>
        We may show advertising on Edexcel Easy in the future, including ads served by Google.
        Once ads run, third-party vendors, including Google, may use cookies to serve ads based
        on your previous visits to this website and other websites. Google's use of advertising
        cookies lets it and its partners show you ads based on your visits to this site and
        other sites on the internet.
      </p>
      <p>
        You can opt out of personalised advertising by visiting Google's{" "}
        <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" className={ext}>
          Ads Settings
        </a>
        . You can also learn how Google uses information from sites that use its services on{" "}
        <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer" className={ext}>
          Google's partner sites page
        </a>
        .
      </p>
    </LegalSection>

    <LegalSection title="Links to other websites">
      <p>
        Edexcel Easy links to other websites, including Pearson's official past papers and
        specifications, YouTube, WhatsApp, Facebook, Instagram and Google. When you follow a
        link you leave our site, and that website's own privacy policy applies.
      </p>
    </LegalSection>

    <LegalSection title="Children">
      <p>
        Many of our visitors are school students. We do not knowingly collect personal
        information from children through this website. If you are under 18, please ask a
        parent or guardian before contacting us. If you believe a child has sent us personal
        information and you want it removed, please contact us.
      </p>
    </LegalSection>

    <LegalSection title="How long we keep information and your choices">
      <p>
        We keep contact form messages and WhatsApp conversations only as long as we need them to help you. You can ask us
        to see, correct or delete the information you have sent us at any time.
      </p>
    </LegalSection>

    <LegalSection title="Changes to this policy">
      <p>
        We may update this policy, for example when we add advertising. The date at the top of
        this page shows when it last changed.
      </p>
    </LegalSection>

    <LegalSection title="Contact">
      <p>
        Questions about this policy can be sent to{" "}
        <a href={`mailto:${LEGAL_CONTACT_EMAIL}`} className={ext}>
          {LEGAL_CONTACT_EMAIL}
        </a>
        . You can also read our{" "}
        <Link to="/terms-and-conditions" className={ext}>
          Terms and Conditions
        </Link>
        .
      </p>
    </LegalSection>
  </LegalPage>
);

export default PrivacyPolicy;
