import type { Metadata } from "next";
import Image from "next/image";
import {
  Activity,
  ArrowRight,
  BrainCircuit,
  CheckCircle2,
  ClipboardList,
  Compass,
  FileSearch,
  FileText,
  Hammer,
  Handshake,
  Layers,
  ListChecks,
  Lock,
  Network,
  Presentation,
  Rocket,
  ScanSearch,
  ShieldCheck,
  Terminal,
  Workflow,
} from "lucide-react";
import { Eyebrow, FeatureCard, PageHero, Section, SectionHeading } from "@/components/marketing";
import { ButtonLink, Card } from "@/components/ui";
import { AccessRequestForm } from "./access-request-form";

export const metadata: Metadata = {
  title: "DX AI: the agentic SDLC platform for Salesforce",
  description:
    "DX AI is a Salesforce agentic SDLC platform that automates delivery end to end: pre-sales, discovery, design, implementation and deployment, all sharing one project brain, with people approving every key decision.",
};

const STAGES = [
  {
    icon: <Handshake size={20} />,
    title: "Pre-sales",
    summary: "Walk into the first meeting already knowing the org.",
    items: [
      "Read-only org health check with scores, top risks and a remediation roadmap",
      "Org summary of what is built and why it exists",
      "Evidence-based Salesforce cloud fit",
      "Client-ready PowerPoint decks",
    ],
  },
  {
    icon: <FileSearch size={20} />,
    title: "Discovery",
    summary: "Start in plain English. Capture every requirement in the brain.",
    items: [
      "Ingest SOWs, Confluence pages, designs, minutes and transcripts",
      "Discovery workshop plans, agendas and questions",
      "User stories with Gherkin acceptance criteria",
      "Cloud baseline confirmed and recorded",
    ],
  },
  {
    icon: <Network size={20} />,
    title: "Design",
    summary: "Turn what the brain knows into a comprehensive solution design.",
    items: [
      "Data model, security, sharing and process flows",
      "Build catalogue traced to user stories",
      "Assessed against architecture principles and baseline rules",
      "Grounded in official Salesforce documentation",
    ],
  },
  {
    icon: <Hammer size={20} />,
    title: "Implementation",
    summary: "Build agents plan, execute and verify the metadata.",
    items: [
      "Build plan from the solution design",
      "Metadata generated into your SFDX project",
      "Verified against 93 build standards and Code Analyzer",
      "Backups and a manifest for every change",
    ],
  },
  {
    icon: <Rocket size={20} />,
    title: "Deployment",
    summary: "Validate, then deploy to your connected environments with approval.",
    items: [
      "Check-only validation with one automatic retry",
      "Deploys only to the org you name, after confirmation",
      "Production refused unless explicitly allowed",
      "Every deployment recorded in the brain",
    ],
  },
];

const CAPABILITIES = [
  {
    icon: <BrainCircuit size={20} />,
    title: "Project brain",
    body: "One knowledge store per project. Documents are ingested, linked and searchable, and every skill reads from it and saves its deliverables back, so the whole team works from the same context.",
  },
  {
    icon: <Activity size={20} />,
    title: "Org health check",
    body: "An enterprise health check the way a Certified Technical Architect would run it: security, sharing, data model, automation, code, integration, limits and technical debt, in a single scored report. Strictly read-only.",
  },
  {
    icon: <ScanSearch size={20} />,
    title: "Org summary",
    body: "Explains what is in an org and why each part exists, from packages, objects and flows to Apex, components and integrations, with flow descriptions inferred from each flow's steps.",
  },
  {
    icon: <Compass size={20} />,
    title: "Salesforce cloud fit",
    body: "An evidence-based view of which clouds and products fit the use cases, scored against out-of-the-box capability, with gaps and licence implications to confirm before architecture starts.",
  },
  {
    icon: <ClipboardList size={20} />,
    title: "Workshops and user stories",
    body: "Plans discovery workshops from what the brain knows, then writes industry-standard user stories with Gherkin acceptance criteria that functional users and architects can both act on.",
  },
  {
    icon: <FileText size={20} />,
    title: "Solution design",
    body: "A comprehensive Salesforce solution design with data model, security, sharing, process flows and a build catalogue traced to stories, assessed principle by principle against 10 architecture domains.",
  },
  {
    icon: <ListChecks size={20} />,
    title: "Standards built in",
    body: "Four baseline rules apply to every skill: verify against official Salesforce documentation, design the sf-skills way, comply with architecture principles, and check builds against 93 build standards.",
  },
  {
    icon: <Workflow size={20} />,
    title: "Build agent",
    body: "Five gated steps: plan, execute, verify, validate and deploy. It writes source-format metadata, checks it against the plan and standards, and pauses for a person before anything is deployed.",
  },
  {
    icon: <Presentation size={20} />,
    title: "Decks and reports",
    body: "Turns solution designs into branded PowerPoint decks, and health checks into polished HTML reports, ready to share with clients and stakeholders.",
  },
];

const PRINCIPLES = [
  { icon: <ScanSearch size={18} />, title: "Read-only discovery", body: "Health check scans only query the org. They never deploy, write or run Apex." },
  { icon: <Layers size={18} />, title: "Your standards, every time", body: "Every build is checked against the platform's build standards before it is validated." },
  { icon: <Lock size={18} />, title: "Human approval", body: "Nothing is deployed without explicit confirmation, and production is refused unless allowed." },
  { icon: <ShieldCheck size={18} />, title: "Full traceability", body: "From requirement to story, design decision, build item and deployment record." },
];

const BENEFITS = [
  ["Faster delivery", "Agents carry discovery, design and build, so your team spends its time on decisions, not documents."],
  ["Consistent quality", "Every deliverable follows the same architecture principles, baseline rules and build standards."],
  ["Full traceability", "Each build item traces back to the story and design decision behind it."],
  ["Less manual effort", "Org analysis, workshop plans, stories, designs and metadata are drafted for you."],
  ["People stay in control", "Your people review and approve every key decision, including every deployment."],
];

export default function DxAiPage() {
  return (
    <>
      <PageHero
        eyebrow="DX AI"
        title={
          <>
            Agentic delivery for Salesforce, <span className="text-gradient">from pre-sales to production</span>
          </>
        }
        description="DX AI is a Salesforce agentic SDLC platform that automates delivery end to end. Specialist agents carry every stage, every stage shares one project brain, and your people approve the decisions that matter."
      >
        <ButtonLink href="#request-access" className="px-6 py-3">
          Request access <ArrowRight size={16} />
        </ButtonLink>
        <ButtonLink href="#lifecycle" variant="secondary" className="px-6 py-3">
          See the lifecycle
        </ButtonLink>
      </PageHero>

      {/* What DX AI is */}
      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.15fr]">
          <div>
            <Eyebrow>What is DX AI</Eyebrow>
            <h2 className="mt-5 text-3xl font-semibold tracking-tight text-white md:text-4xl">
              One platform for the whole Salesforce delivery lifecycle
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-400">
              DX AI brings specialist Salesforce skills and build agents together around a shared project brain. Ask in plain
              English: scan an org, plan workshops, write the stories, design the solution, then build, validate and deploy it,
              with safety gates and human approval at every key step.
            </p>
            <ul className="mt-8 space-y-4">
              {[
                ["Specialist skills and agents", "Architecture-grade skills for each stage, and a build agent that turns designs into metadata."],
                ["One project brain", "Everything the project learns is stored once and reused by every skill and every person."],
                ["Under human control", "Discovery is read-only, standards are applied automatically, and people approve every deployment."],
              ].map(([title, body]) => (
                <li key={title} className="flex gap-3">
                  <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-brand-cyan" />
                  <div>
                    <p className="font-semibold text-white">{title}</p>
                    <p className="text-sm text-slate-400">{body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <figure>
            <div className="overflow-hidden rounded-3xl border border-white/10 shadow-[0_0_80px_-30px_rgba(99,102,241,0.6)]">
              <Image
                src="/images/dx-ai-health-check.webp"
                alt="A DX AI org health check report showing an overall score, RAG status and findings by domain"
                width={1440}
                height={630}
                className="w-full"
                sizes="(min-width: 1024px) 640px, 100vw"
              />
            </div>
            <figcaption className="mt-3 text-center text-xs text-slate-500">A read-only org health check report, from a demo project.</figcaption>
          </figure>
        </div>
      </Section>

      {/* Lifecycle */}
      <Section id="lifecycle" className="scroll-mt-16 pt-0">
        <SectionHeading
          eyebrow="The lifecycle"
          title="Five stages, automated end to end"
          description="DX AI covers the software development lifecycle from the first conversation to production. Each stage feeds the next through one shared project brain."
        />
        <div className="relative mt-16">
          <div className="absolute left-[10%] right-[10%] top-7 hidden h-px bg-gradient-to-r from-brand-cyan via-brand-indigo to-brand-violet lg:block" />
          <div className="absolute bottom-24 left-7 top-0 w-px bg-gradient-to-b from-brand-cyan via-brand-indigo to-brand-violet lg:hidden" />
          <ol className="relative grid gap-6 lg:grid-cols-5 lg:gap-4">
            {STAGES.map((s, i) => (
              <li key={s.title} className="relative flex gap-4 lg:flex-col lg:gap-0">
                <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-ink-800 text-brand-cyan lg:mx-auto">
                  {s.icon}
                </div>
                <div className="glass flex-1 rounded-2xl p-5 lg:mt-6">
                  <span className="font-mono text-xs text-brand-cyan">STAGE {String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-1.5 text-lg font-semibold text-white">{s.title}</h3>
                  <p className="mt-2 text-sm text-slate-400">{s.summary}</p>
                  <ul className="mt-4 space-y-2">
                    {s.items.map((item) => (
                      <li key={item} className="flex gap-2 text-sm text-slate-300">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brand-indigo" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="absolute -bottom-6 left-1/2 hidden h-6 w-px bg-brand-indigo/50 lg:block" />
              </li>
            ))}
          </ol>
          <div className="relative mt-6 overflow-hidden rounded-2xl border border-brand-indigo/30 bg-ink-800 px-6 py-6 md:px-8">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(99,102,241,0.25),transparent_70%)]" />
            <div className="relative flex flex-col items-center gap-4 text-center md:flex-row md:text-left">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-gradient text-ink-950">
                <BrainCircuit size={22} />
              </div>
              <div>
                <p className="font-semibold text-white">Shared project brain</p>
                <p className="mt-1 text-sm text-slate-300">
                  One brain per project. Discovery feeds it, every skill reads from it and saves its deliverables back, and every
                  agent and person works from the same context.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Capabilities */}
      <Section className="pt-0">
        <SectionHeading
          eyebrow="Key capabilities"
          title="Specialist skills for every stage"
          description="Each capability is a skill that carries its own Salesforce expertise and standards, and works from the project brain."
        />
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {CAPABILITIES.map((c) => (
            <FeatureCard key={c.title} icon={c.icon} title={c.title}>
              {c.body}
            </FeatureCard>
          ))}
        </div>
      </Section>

      {/* Governance + product shot */}
      <Section className="pt-0">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_1fr]">
          <figure className="order-2 lg:order-1">
            <div className="overflow-hidden rounded-3xl border border-white/10 shadow-[0_0_80px_-30px_rgba(168,85,247,0.6)]">
              <Image
                src="/images/dx-ai-solution-design.webp"
                alt="The DX AI workspace running the Solution Design skill and saving the design to the project brain"
                width={1440}
                height={675}
                className="w-full"
                sizes="(min-width: 1024px) 640px, 100vw"
              />
            </div>
            <figcaption className="mt-3 text-center text-xs text-slate-500">The DX AI workspace running the Solution Design skill, from a demo project.</figcaption>
          </figure>
          <div className="order-1 lg:order-2">
            <Eyebrow>Built for trust</Eyebrow>
            <h2 className="mt-5 text-3xl font-semibold tracking-tight text-white md:text-4xl">Agents do the heavy lifting. People decide.</h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {PRINCIPLES.map((p) => (
                <div key={p.title} className="glass rounded-2xl p-5">
                  <div className="text-brand-cyan">{p.icon}</div>
                  <p className="mt-3 font-semibold text-white">{p.title}</p>
                  <p className="mt-1 text-sm text-slate-400">{p.body}</p>
                </div>
              ))}
            </div>
            <p className="mt-6 flex items-start gap-2 text-sm text-slate-400">
              <Terminal size={16} className="mt-0.5 shrink-0 text-brand-indigo" />
              Use DX AI from its web workspace, its command line, or from a coding agent such as Cursor.
            </p>
          </div>
        </div>
      </Section>

      {/* Benefits */}
      <Section className="pt-0">
        <SectionHeading eyebrow="Why it matters" title="What agentic delivery means for your business" />
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-5">
          {BENEFITS.map(([title, body], i) => (
            <div key={title} className="glass rounded-2xl p-6">
              <span className="font-mono text-xs text-brand-cyan">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 text-lg font-semibold text-white">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Request access */}
      <Section id="request-access" className="scroll-mt-16 pt-0">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-ink-800 px-6 py-12 md:px-12 md:py-16">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.3),transparent_60%)]" />
          <div className="relative grid gap-10 lg:grid-cols-[1fr_1.4fr]">
            <div>
              <Eyebrow>Request access</Eyebrow>
              <h2 className="mt-5 text-3xl font-semibold tracking-tight text-white md:text-4xl">Register your interest in DX&nbsp;AI</h2>
              <p className="mt-4 text-lg text-slate-300">
                Tell us about your team and what you want to automate. We&apos;ll be in touch to arrange access.
              </p>
              <ol className="mt-8 space-y-4">
                {[
                  "Connect a sandbox and run a read-only discovery scan",
                  "Load your standards and requirements into the project brain",
                  "Generate a solution design, then build and deploy with agents",
                ].map((step, i) => (
                  <li key={step} className="flex gap-3 text-sm text-slate-300">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-brand-indigo/40 bg-brand-indigo/15 font-mono text-xs text-indigo-200">
                      {i + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
            <Card className="bg-ink-900/80 p-6 md:p-8">
              <AccessRequestForm />
            </Card>
          </div>
        </div>
      </Section>
    </>
  );
}
