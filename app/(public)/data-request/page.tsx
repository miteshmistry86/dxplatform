import type { Metadata } from "next";
import { Clock, ShieldCheck, UserCheck } from "lucide-react";
import { LegalLink } from "@/components/legal";
import { PageHero, Section } from "@/components/marketing";
import { Card } from "@/components/ui";
import { LEGAL } from "@/lib/legal";
import { DataRequestForm } from "./data-request-form";

export const metadata: Metadata = {
  title: "Data requests",
  description: "Ask Developer Exchange for a copy of your personal data, or to correct, delete or restrict it.",
};

export default async function DataRequestPage({ searchParams }: PageProps<"/data-request">) {
  const { type } = await searchParams;

  return (
    <>
      <PageHero
        eyebrow="Your data"
        title={
          <>
            Make a <span className="text-gradient">data request</span>
          </>
        }
        description="Ask for a copy of your personal data, or ask us to correct, delete or restrict it. Our team handles every request personally."
      />
      <Section className="pt-12">
        <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr]">
          <Card className="p-8">
            <DataRequestForm defaultType={typeof type === "string" ? type : undefined} />
          </Card>
          <div className="space-y-4">
            {[
              {
                icon: <Clock size={18} />,
                title: "Response time",
                body: "We respond within one month. Complex requests can take up to two months longer, and we will tell you if so.",
              },
              {
                icon: <UserCheck size={18} />,
                title: "Confirming it's you",
                body: "To protect your data we may ask you to confirm your identity, usually by replying from the email address on your account.",
              },
              {
                icon: <ShieldCheck size={18} />,
                title: "Prefer email?",
                body: `You can also write to ${LEGAL.privacyEmail}.`,
              },
            ].map((i) => (
              <Card key={i.title} className="flex gap-4">
                <div className="text-brand-cyan">{i.icon}</div>
                <div>
                  <h3 className="font-semibold text-white">{i.title}</h3>
                  <p className="mt-1 text-sm text-slate-400">{i.body}</p>
                </div>
              </Card>
            ))}
            <p className="px-1 text-sm text-slate-500">
              Read our <LegalLink href="/privacy">privacy policy</LegalLink> to see what we hold and why. Developers can update most
              profile details themselves in the developer portal.
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
