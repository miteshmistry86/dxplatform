import type { Metadata } from "next";
import { LegalLink, LegalList, LegalPage, LegalSection } from "@/components/legal";
import { LEGAL } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Terms of use",
  description: "The terms that apply when you use the Developer Exchange website and portals.",
};

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Terms of use"
      description="The rules for using the Developer Exchange website, company portal and developer portal."
      current="/terms"
    >
      <LegalSection title="1. About these terms">
        <p>
          These terms apply to your use of the {LEGAL.tradingName} website and portals (the &quot;Platform&quot;), operated by{" "}
          {LEGAL.companyLegalName} (company number {LEGAL.companyNumber}), {LEGAL.registeredAddress} (&quot;DX&quot;,
          &quot;we&quot;, &quot;us&quot;). By creating an account or using the Platform you agree to them. If you do not agree,
          please do not use the Platform.
        </p>
        <p>
          These terms cover use of the Platform only. Any engagement of a developer by a company, including fees, day rates,
          invoicing and the work itself, is governed by a separate written agreement: {"[CLIENT AND DEVELOPER AGREEMENTS]"}. If
          that agreement conflicts with these terms, the agreement wins.
        </p>
        <p>
          Our <LegalLink href="/privacy">privacy policy</LegalLink> and <LegalLink href="/cookies">cookie policy</LegalLink>{" "}
          explain how we handle personal data.
        </p>
      </LegalSection>

      <LegalSection title="2. Who can use the Platform">
        <LegalList>
          <li>You must be at least 18 and use the Platform in a business or professional capacity.</li>
          <li>
            If you register a company account, you confirm you are authorised to act for that company, and the company is
            responsible for what its users do.
          </li>
          <li>We may refuse, suspend or close an account at our discretion, for example if we believe these terms have been broken.</li>
        </LegalList>
      </LegalSection>

      <LegalSection title="3. Your account">
        <LegalList>
          <li>Give accurate, current information and keep it up to date.</li>
          <li>Keep your password confidential and do not share your account. Tell us straight away if you think it has been misused.</li>
          <li>You are responsible for activity on your account unless it results from our failure to keep the Platform secure.</li>
        </LegalList>
      </LegalSection>

      <LegalSection title="4. Developers">
        <LegalList>
          <li>
            Your profile, skills, certifications and work history must be truthful and your own. We may ask for evidence and verify
            certifications.
          </li>
          <li>
            Submitting your profile for screening means you agree to a technical review by our team, which may include an interview.
            We decide whether to list a profile and do not have to give reasons.
          </li>
          <li>
            Listed profiles are shown to registered companies in anonymised form, as described in our privacy policy. Being listed
            does not guarantee any work.
          </li>
        </LegalList>
      </LegalSection>

      <LegalSection title="5. Companies">
        <LegalList>
          <li>Use developer profiles only to assess and engage talent through DX, and keep them confidential.</li>
          <li>
            Do not try to identify, contact or engage a developer you found through the Platform other than through DX, except as
            your agreement with us allows.
          </li>
          <li>Resource requests must describe genuine roles. Do not copy, scrape or export profile data.</li>
        </LegalList>
      </LegalSection>

      <LegalSection title="6. Acceptable use">
        <p>You must not:</p>
        <LegalList>
          <li>break the law, or upload content that is false, defamatory, discriminatory or infringes anyone&apos;s rights;</li>
          <li>try to access accounts, data or areas of the Platform you are not authorised to use, or test its security without our written permission;</li>
          <li>use bots, scrapers or other automated tools to collect data from the Platform; or</li>
          <li>introduce malware or do anything that could damage, overload or disrupt the Platform.</li>
        </LegalList>
      </LegalSection>

      <LegalSection title="7. Content and intellectual property">
        <p>
          We, or our licensors, own the Platform and its content, including our name, logo and design. You keep ownership of the
          information you add, and you give us a licence to store, use and display it as needed to run the Platform and as described
          in our privacy policy. Salesforce, MuleSoft and related marks are trademarks of Salesforce, Inc. and are used for
          descriptive purposes only.
        </p>
      </LegalSection>

      <LegalSection title="8. Availability and changes">
        <p>
          We work to keep the Platform available and accurate, but we provide it &quot;as is&quot; and do not promise it will always
          be available, uninterrupted or error-free. Descriptions of our services and vetting process on the website are general
          information, not guarantees about a particular developer or outcome. We may change or withdraw features at any time.
        </p>
      </LegalSection>

      <LegalSection title="9. Our liability">
        <p>
          Nothing in these terms limits liability that cannot be limited by law, including for death or personal injury caused by
          negligence, or for fraud. Subject to that, we are not liable for indirect or consequential loss, or for loss of profit,
          revenue, business or data, arising from use of the Platform, and our total liability to you in connection with the
          Platform is limited to {"[LIABILITY CAP, E.G. £100]"}. Liability under an engagement agreement is governed by that
          agreement.
        </p>
      </LegalSection>

      <LegalSection title="10. Ending your use">
        <p>
          You can stop using the Platform at any time. To close your account and have your data deleted, send us a{" "}
          <LegalLink href="/data-request">data request</LegalLink>. We may suspend or close accounts that break these terms.
          Sections that by their nature should continue (such as confidentiality, intellectual property and liability) continue
          after your account closes.
        </p>
      </LegalSection>

      <LegalSection title="11. Changes to these terms">
        <p>
          We may update these terms and will change the date at the top of this page when we do. If a change materially affects
          you, we will tell you by email or when you next sign in. Continuing to use the Platform after a change means you accept
          the updated terms.
        </p>
      </LegalSection>

      <LegalSection title="12. Law and disputes">
        <p>
          These terms are governed by the laws of {LEGAL.governingLaw}, and its courts have exclusive jurisdiction over any dispute
          about them. Questions about these terms can be sent to {LEGAL.privacyEmail} or through our{" "}
          <LegalLink href="/contact">contact page</LegalLink>.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
