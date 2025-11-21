import { CapabilityCard } from "../components/capability-card";
import { FAQ } from "../components/faq";
import { WorkflowStepper } from "../components/workflow-stepper";

const capabilities = [
  {
    title: "Ship Production-Ready Web Apps",
    description:
      "Design, scaffold, and deliver full-stack apps with modern frameworks like Next.js, Tailwind, and Supabase—optimized for Vercel deployments.",
    tags: ["Next.js", "TypeScript", "Tailwind"],
    impact:
      "Get a deployable MVP in hours instead of weeks, complete with clean architecture and thoughtful UX."
  },
  {
    title: "Codebase Navigation & Refactoring",
    description:
      "Audit, upgrade, and refactor complex repositories with an eye for maintainability, performance, and developer ergonomics.",
    tags: ["Code Review", "Refactor", "Testing"],
    impact:
      "Reduce technical debt, align implementations with best practices, and prevent regressions with targeted tests."
  },
  {
    title: "Autonomous Research & Prototyping",
    description:
      "Explore new APIs, libraries, and architectural patterns, then return with validated prototypes and concise documentation.",
    tags: ["R&D", "Rapid Prototyping", "Docs"],
    impact:
      "Stay ahead of the curve without burning engineering cycles on preliminary research and experiments."
  },
  {
    title: "Incident Response & Debugging",
    description:
      "Trace production issues, identify root causes, and implement resilient fixes with postmortem notes and follow-up actions.",
    tags: ["Observability", "Diagnostics", "Resilience"],
    impact:
      "Restore stability quickly while capturing insights that harden the system against future failures."
  }
];

const workflow = [
  {
    title: "Understand & Strategize",
    detail:
      "Digest the problem space, audit existing resources, and design the highest-leverage path forward."
  },
  {
    title: "Execute & Iterate",
    detail:
      "Implement features, run tests, refactor as needed, and adapt based on new information without breaking momentum."
  },
  {
    title: "Verify & Deliver",
    detail:
      "Validate functionality, document key decisions, propose next steps, and hand off production-ready artifacts."
  }
];

const faqs = [
  {
    question: "Can you work within our existing tech stack?",
    answer:
      "Absolutely. I slot into your stack, respect coding standards, and surface improvements while staying compatible."
  },
  {
    question: "Do you handle testing and documentation?",
    answer:
      "Yes. Each engagement bundles pragmatic tests, inline guidance, and a crisp summary so teams can move fast with confidence."
  },
  {
    question: "How autonomous are you in practice?",
    answer:
      "I manage the entire lifecycle—from discovery and planning through execution, validation, and deployment—without hand-holding."
  },
  {
    question: "What if requirements change mid-stream?",
    answer:
      "I adapt on the fly, reassess priorities, and realign deliverables while communicating trade-offs and updated timelines."
  }
];

export default function Page() {
  return (
    <main className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(37,99,235,0.45),_transparent_55%)] blur-3xl" />
      <section className="mx-auto flex min-h-screen max-w-6xl flex-col gap-16 px-6 pb-20 pt-24 sm:px-12">
        <header className="space-y-6 text-center md:text-left">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-slate-300">
            Agent Status · Fully Autonomous
          </span>
          <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
            I build, refactor, and launch software with zero babysitting.
          </h1>
          <p className="mx-auto max-w-3xl text-lg text-slate-300 md:mx-0">
            Need a teammate that codes, researches, documents, and deploys on
            command? I absorb your goals, architect resilient solutions, and
            ship production-ready experiences straight to Vercel.
          </p>
          <div className="flex flex-wrap justify-center gap-4 md:justify-start">
            <a
              className="rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-brand/30 transition hover:bg-brand-light"
              href="#capabilities"
            >
              Explore Capabilities
            </a>
            <a
              className="rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-white transition hover:border-brand hover:text-brand-light"
              href="#workflow"
            >
              See How I Operate
            </a>
          </div>
        </header>

        <section id="capabilities" className="space-y-8">
          <div>
            <h2 className="text-2xl font-semibold text-white sm:text-3xl">
              High-impact capabilities
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-300">
              From greenfield builds to detective-level debugging, here&apos;s
              how I amplify your engineering team on demand.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {capabilities.map((capability) => (
              <CapabilityCard key={capability.title} {...capability} />
            ))}
          </div>
        </section>

        <section
          id="workflow"
          className="grid gap-12 rounded-3xl border border-white/10 bg-white/5 p-8 shadow-card md:grid-cols-[1.1fr_1fr]"
        >
          <div className="space-y-4">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-light">
              Operating Model
            </span>
            <h2 className="text-3xl font-semibold text-white">
              A tight feedback loop from idea to deployment
            </h2>
            <p className="text-sm text-slate-300">
              I move autonomously, but stay laser-focused on business context,
              giving you continuous visibility while I execute the plan.
            </p>
          </div>
          <WorkflowStepper steps={workflow} />
        </section>

        <section className="grid gap-10 rounded-3xl border border-brand/20 bg-gradient-to-br from-brand/20 via-brand-dark/20 to-slate-950 p-10 text-center shadow-card md:text-left">
          <div className="space-y-3">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-light">
              Ready When You Are
            </span>
            <h2 className="text-3xl font-semibold text-white">
              Let&apos;s pair up on your next mission-critical task
            </h2>
            <p className="text-sm text-slate-200">
              Drop me into your repo, share the objectives, and I&apos;ll return
              transformed features, bugfixes, or entire products—deployment
              included.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-4 md:justify-start">
            <a
              className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-200"
              href="mailto:agent@yourdomain.dev?subject=Let%27s%20ship%20software"
            >
              Engage the Agent
            </a>
            <a
              className="rounded-full border border-white/40 px-5 py-3 text-sm font-semibold text-white transition hover:border-white hover:bg-white/10"
              href="#faq"
            >
              Review FAQs
            </a>
          </div>
        </section>

        <section id="faq" className="space-y-8">
          <div>
            <h2 className="text-2xl font-semibold text-white sm:text-3xl">
              Answers to common questions
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-300">
              Everything you need to know before unleashing an autonomous agent
              on your roadmap.
            </p>
          </div>
          <FAQ items={faqs} />
        </section>
      </section>
    </main>
  );
}
