import type { Metadata } from "next";
import { LegalLink, LegalList, LegalPage, LegalSection, LegalTable } from "@/components/legal";
import { LEGAL } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "How Developer Exchange collects, uses and protects personal data under UK GDPR and EU GDPR.",
};

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Privacy policy"
      description="What personal data we collect, why we collect it, who can see it and the rights you have over it."
      current="/privacy"
    >
      <LegalSection title="1. Who we are">
        <p>
          {LEGAL.tradingName} (&quot;DX&quot;, &quot;we&quot;, &quot;us&quot;) is the trading name of {LEGAL.companyLegalName}, a
          company registered in {LEGAL.registeredIn} under company number {LEGAL.companyNumber}, whose registered office is at{" "}
          {LEGAL.registeredAddress}. We are registered with the UK Information Commissioner&apos;s Office (ICO) under
          registration number {LEGAL.icoRegistrationNumber}.
        </p>
        <p>
          We run a marketplace that connects Salesforce professionals (&quot;developers&quot;) with companies that want to engage
          them. For the personal data described in this policy we are the <strong>controller</strong> under the UK General Data
          Protection Regulation (UK GDPR), the Data Protection Act 2018 and, where it applies to you, the EU General Data
          Protection Regulation (EU GDPR).
        </p>
        <p>
          Contact us about privacy at {LEGAL.privacyEmail}, by post at the address above, or by using our{" "}
          <LegalLink href="/data-request">data request form</LegalLink>. Our EU representative, where required, is{" "}
          {LEGAL.euRepresentative}.
        </p>
      </LegalSection>

      <LegalSection title="2. The personal data we collect">
        <p>We only collect what you give us, what our screening team records, and the technical data needed to run the site securely.</p>
        <LegalTable
          headers={["Who", "Data"]}
          rows={[
            [
              "Everyone with an account",
              "Name, email address, password (stored only as a one-way hash by our authentication provider), account type, sign-up date, the date you accepted our terms and privacy policy, and sign-in records such as IP address, browser and time.",
            ],
            [
              "Developers",
              "Contact details (phone number, country, preferred time zone, LinkedIn profile URL), date of birth if you choose to give it, job title, headline and summary, primary role, years of experience, day rate and currency, availability date, remote-working preference, skills and skill levels, certifications (including dates and credential links), industries, and work history (job titles, employers, dates and project descriptions). We also record our own screening notes, call times and decisions.",
            ],
            [
              "Company users",
              "Your company's name and, if provided, website, industry, size, company email and billing address; the resource requests, projects and talent requests you submit; and the developers shortlisted or assigned to them.",
            ],
            [
              "People who contact us",
              "Name, email address and, if you give them, company and phone number, the topic you chose and your message.",
            ],
            [
              "People who request access to DX AI",
              "Name, work email address, company and, if you give them, your role, Salesforce team size, the lifecycle stages you are interested in and your message, plus the time you confirmed you had read this policy.",
            ],
            [
              "People who make a data request",
              "Name, email address, the type of request, the details you give us, and our notes on how we handled it.",
            ],
          ]}
        />
        <p>
          We do not ask for special category data (such as health, ethnicity or religion) and ask you not to include it in free-text
          fields. Our services are for adults acting in a professional capacity and are not intended for anyone under 18.
        </p>
      </LegalSection>

      <LegalSection title="3. How we use it and our lawful bases">
        <LegalTable
          headers={["Purpose", "Lawful basis"]}
          rows={[
            ["Creating and running your account, confirming your email address and resetting your password", "Contract"],
            [
              "Reviewing developer profiles, running CTA-led technical screening and deciding whether to list a profile",
              "Contract, and our legitimate interest in only listing vetted professionals",
            ],
            [
              "Showing listed developers to companies as anonymised profiles, and matching developers to resource requests",
              "Contract, and our legitimate interest in operating the marketplace",
            ],
            ["Handling companies' resource requests, shortlists and placements", "Contract"],
            ["Replying to enquiries sent through our contact form", "Legitimate interest in responding to people who contact us"],
            [
              "Reviewing requests for access to DX AI and contacting you about access and demonstrations",
              "Steps you ask us to take before entering a contract, and our legitimate interest in responding to you",
            ],
            ["Handling data protection requests and keeping a record of them", "Legal obligation"],
            [
              "Keeping the platform secure, preventing spam and abuse, and keeping an audit log of changes made in our systems",
              "Legitimate interest in protecting our users and our service",
            ],
            ["Meeting accounting, tax and other legal duties, and handling legal claims", "Legal obligation and legitimate interest"],
          ]}
        />
        <p>
          We use date of birth, where given, only to help confirm a developer&apos;s identity during screening. We do not sell
          personal data, we do not use it for advertising, and we do not make decisions about you using solely automated means.
          Screening decisions are always made by a person.
        </p>
      </LegalSection>

      <LegalSection title="4. Who can see your data">
        <LegalList>
          <li>
            <strong>Companies</strong> only ever see listed developers as anonymised profiles: first name and last initial,
            headline, summary, role, experience, skills, certifications, industries, country, time zone and availability. They do
            not see your surname, email address, phone number, date of birth, LinkedIn profile or day rate.
          </li>
          <li>
            <strong>DX owners</strong> see full records through our internal console, which only named owners can sign in to, so
            they can screen developers, manage requests and support users.
          </li>
          <li>
            <strong>Engagement:</strong> when a company wants to engage you, we will discuss it with you before sharing your full
            contact details with that company.
          </li>
          <li>
            <strong>Service providers</strong> who process data on our behalf under contract (see below).
          </li>
          <li>
            <strong>Others where the law requires it</strong>, for example regulators, courts or law enforcement, or professional
            advisers such as our lawyers and accountants.
          </li>
        </LegalList>
      </LegalSection>

      <LegalSection title="5. Our service providers (processors)">
        <LegalTable
          headers={["Provider", "What they do", "Where"]}
          rows={[
            ["Supabase", "Hosts our database and runs sign-in, including sending account confirmation and password reset emails", "EU (Frankfurt, Germany)"],
            ["Vercel", "Hosts and serves our website and applications", "EU (Frankfurt, Germany) region, with a global network for delivering pages"],
            [LEGAL.emailProvider, "Our business email, used when we reply to you", "[LOCATION]"],
          ]}
        />
        <p>
          Some of these providers, or their sub-processors, are based in or may access data from outside the UK and EEA (for
          example the United States). Where that happens we rely on UK adequacy regulations, the EU-US Data Privacy Framework and
          its UK extension, or the UK International Data Transfer Addendum and EU Standard Contractual Clauses, together with the
          providers&apos; own security measures.
        </p>
      </LegalSection>

      <LegalSection title="6. How long we keep it">
        <LegalList>
          <li>Accounts and profiles: while your account is active, and for up to 2 years after your last activity, unless you ask us to delete them sooner.</li>
          <li>Developer profiles we decide not to list: up to 12 months after the decision.</li>
          <li>Contact enquiries and DX AI access requests: up to 2 years after our last exchange with you.</li>
          <li>Data protection requests: 3 years after we close the request.</li>
          <li>Records about engagements and billing: 6 years after the end of the financial year they relate to, as required for tax and accounting.</li>
          <li>Audit and security logs: up to 2 years.</li>
        </LegalList>
        <p>When these periods end we delete the data or anonymise it so it no longer identifies you.</p>
      </LegalSection>

      <LegalSection title="7. Your rights">
        <p>Under UK GDPR and EU GDPR you have the right to:</p>
        <LegalList>
          <li>be told how we use your data (this policy) and get a copy of it (access);</li>
          <li>have inaccurate data corrected (rectification). Developers can also update most of their profile themselves;</li>
          <li>have your data deleted (erasure);</li>
          <li>ask us to restrict how we use your data, or object to our use of it where we rely on legitimate interests;</li>
          <li>receive data you gave us in a portable format (portability); and</li>
          <li>withdraw any consent you have given, at any time.</li>
        </LegalList>
        <p>
          To use any of these rights, send us a request through our <LegalLink href="/data-request">data request form</LegalLink>{" "}
          or email {LEGAL.privacyEmail}. Accounts cannot be deleted from inside the portals; our team handles every request
          personally. We may ask you to confirm your identity first, usually by replying from the email address on your account.
          We respond within one month, which can be extended by up to two further months for complex requests, and we will tell you
          if that happens. Making a request is free unless it is clearly unfounded or excessive.
        </p>
        <p>
          If you are unhappy with how we handle your data, please tell us first. You can also complain to the{" "}
          <a href="https://ico.org.uk/make-a-complaint/" className="text-indigo-300 hover:text-white" rel="noopener noreferrer" target="_blank">
            Information Commissioner&apos;s Office
          </a>{" "}
          (ico.org.uk, 0303 123 1113) or, if you live in the EU, the data protection authority in your country.
        </p>
      </LegalSection>

      <LegalSection title="8. Security">
        <p>
          Data is encrypted in transit, and our database is hosted in the EU and is not reachable directly from the internet: only
          our own server code can read or write it. Passwords are stored only as hashes. Company users can only see anonymised
          profiles, and our internal console is limited to named DX owners.
        </p>
      </LegalSection>

      <LegalSection title="9. Cookies">
        <p>
          We only use cookies that are strictly necessary to keep you signed in. We do not use analytics or advertising cookies.
          See our <LegalLink href="/cookies">cookie policy</LegalLink> for details.
        </p>
      </LegalSection>

      <LegalSection title="10. Changes to this policy">
        <p>
          We will update this policy when our services or the law change, and update the date at the top of this page. If a change
          materially affects you, we will tell you by email or when you next sign in.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
