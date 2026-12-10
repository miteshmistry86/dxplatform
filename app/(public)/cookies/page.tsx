import type { Metadata } from "next";
import { LegalLink, LegalList, LegalPage, LegalSection, LegalTable } from "@/components/legal";
import { LEGAL } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Cookie policy",
  description: "The cookies Developer Exchange uses. We only use strictly necessary cookies: no analytics or advertising.",
};

const code = (s: string) => <code className="whitespace-nowrap rounded bg-white/5 px-1.5 py-0.5 font-mono text-xs text-slate-200">{s}</code>;

export default function CookiesPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Cookie policy"
      description="We only use the cookies needed to keep you signed in. No analytics, no advertising, no tracking."
      current="/cookies"
    >
      <LegalSection title="1. What cookies are">
        <p>
          Cookies are small text files a website stores in your browser. Similar technologies include local storage. This policy
          explains which ones {LEGAL.tradingName} uses and why.
        </p>
      </LegalSection>

      <LegalSection title="2. The cookies we use">
        <p>
          We only use <strong>strictly necessary</strong> cookies. They are set when you sign in, register, confirm your email
          address or reset your password, and are needed for those features to work. Browsing the public pages without signing in
          sets no cookies.
        </p>
        <LegalTable
          headers={["Cookie", "Purpose", "Duration"]}
          rows={[
            [
              <>
                {code("sb-<project>-auth-token")}
                <span className="mt-1 block text-xs text-slate-500">may be split into .0, .1 … parts</span>
              </>,
              "Keeps you signed in to the company or developer portal and protects your session. It cannot be read by scripts on the page.",
              "Until you sign out, or up to 400 days",
            ],
            [
              code("sb-<project>-auth-token-code-verifier"),
              "A one-time security code that links an email confirmation or password reset link back to the browser that asked for it.",
              "Until the link is used, or up to 400 days if it never is",
            ],
            [
              code("dx-console-auth"),
              "Keeps DX staff signed in to our internal console. Only set for authorised DX owners on the console's own address.",
              "Until sign-out, or up to 400 days",
            ],
          ]}
        />
        <p>
          Because these cookies are strictly necessary to provide the service you ask for, the law does not require your consent
          for them, so we do not show a cookie banner. Our hosting provider may also record technical request data (such as IP
          address) in server logs for security; this does not involve cookies on your device.
        </p>
      </LegalSection>

      <LegalSection title="3. What we do not use">
        <LegalList>
          <li>No analytics or statistics cookies.</li>
          <li>No advertising, retargeting or social media tracking.</li>
          <li>No third-party cookies. Our fonts and images are served from our own domain.</li>
        </LegalList>
        <p>
          If we ever want to add non-essential cookies, we will update this policy and ask for your consent before setting them.
        </p>
      </LegalSection>

      <LegalSection title="4. Managing cookies">
        <p>
          You can block or delete cookies in your browser settings. If you block the cookies above you will still be able to read
          our public pages, but you will not be able to sign in.
        </p>
      </LegalSection>

      <LegalSection title="5. More information">
        <p>
          See our <LegalLink href="/privacy">privacy policy</LegalLink> for how we handle personal data, or contact us at{" "}
          {LEGAL.privacyEmail}.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
