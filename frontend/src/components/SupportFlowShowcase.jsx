import React, { useState } from "react";
import {
  FaArrowDown,
  FaArrowRight,
  FaBrain,
  FaCheck,
  FaCode,
  FaCodeBranch,
  FaDatabase,
  FaExternalLinkAlt,
  FaNodeJs,
  FaPython,
  FaReact,
  FaServer,
  FaShieldAlt,
} from "react-icons/fa";

const repositoryUrl = "https://github.com/anubhavsingh2027/SupportFlow-Ai";

const technologyGroups = [
  {
    label: "Frontend",
    icon: FaReact,
    technologies: ["React", "TypeScript", "Tailwind CSS"],
  },
  {
    label: "Services",
    icon: FaNodeJs,
    technologies: ["Node.js", "Express", "REST APIs", "Socket.IO"],
  },
  {
    label: "AI / ML",
    icon: FaPython,
    technologies: ["Python", "FastAPI", "Scikit-learn", "TF-IDF"],
  },
  {
    label: "Data & infrastructure",
    icon: FaDatabase,
    technologies: ["MongoDB", "Redis", "BullMQ", "Docker", "Nginx"],
  },
];

const verifiedHighlights = [
  "Tenant-scoped tickets, organization membership, and role-aware access control",
  "Eight-category ticket classifier built with TF-IDF and Logistic Regression",
  "AI calls have a bounded timeout so ticket creation can continue when AI is unavailable",
  "Version-checked ticket updates return a conflict when data has changed",
  "Socket.IO notifications for ticket creation, updates, and messages",
  "Separate API, AI service, and worker containers with a Prometheus metrics endpoint",
];

const engineeringChallenges = [
  {
    title: "Tenant isolation",
    description:
      "Organization IDs scope ticket and message reads and writes, while roles constrain ticket access and updates.",
  },
  {
    title: "AI failure handling",
    description:
      "Ticket creation stays available when classification times out or the AI service is offline.",
  },
  {
    title: "Concurrent updates",
    description:
      "A ticket version check prevents a stale update from silently overwriting newer work.",
  },
  {
    title: "Real-time collaboration",
    description:
      "Socket.IO rooms and events broadcast ticket and message activity to connected clients.",
  },
];

function FlowNode({ icon: Icon, title, description, tone = "cyan" }) {
  const toneClasses =
    tone === "violet"
      ? "border-violet-300/25 bg-violet-300/5 text-violet-200"
      : tone === "amber"
        ? "border-amber-300/25 bg-amber-300/5 text-amber-100"
        : "border-cyan-300/25 bg-cyan-300/5 text-cyan-100";

  return (
    <div
      className={`flex min-h-24 items-center gap-4 rounded-xl border p-4 ${toneClasses}`}
    >
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-white/5 text-xl">
        <Icon aria-hidden="true" />
      </span>
      <span>
        <span className="block font-semibold text-white">{title}</span>
        <span className="mt-1 block text-sm leading-relaxed text-slate-300">
          {description}
        </span>
      </span>
    </div>
  );
}

function SupportFlowShowcase() {
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);

  return (
    <article className="mb-10 overflow-hidden rounded-3xl border border-cyan-300/20 bg-slate-950 text-white shadow-xl shadow-slate-950/15">
      <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[1.2fr_0.8fr] lg:p-10">
        <div>
          <div className="mb-5 flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-300/10 px-3 py-1.5 text-xs font-semibold text-cyan-100">
              <FaCodeBranch aria-hidden="true" />
              Featured project
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-violet-300/30 bg-violet-300/10 px-3 py-1.5 text-xs font-semibold text-violet-100">
              <FaBrain aria-hidden="true" />
              AI-powered
            </span>
            <span className="rounded-full border border-amber-300/30 bg-amber-300/10 px-3 py-1.5 text-xs font-semibold text-amber-100">
              Active development
            </span>
          </div>

          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-200/80">
            December 2026 – Present
          </p>
          <h3 className="text-3xl font-bold tracking-tight sm:text-4xl">
            SupportFlow AI
          </h3>
          <p className="mt-2 text-base font-medium text-slate-300 sm:text-lg">
            AI-Powered Multi-Tenant Customer Support Platform
          </p>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
            A multi-tenant support platform that combines a React and
            TypeScript interface, a Node.js API, and a Python classification
            service. It brings tenant-aware ticket workflows, real-time
            collaboration, and resilient AI-assisted classification together
            while the asynchronous processing path continues to evolve.
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {["Full Stack", "AI / ML", "Backend Engineering", "Distributed Systems"].map(
              (category) => (
                <span
                  key={category}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200"
                >
                  {category}
                </span>
              ),
            )}
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={repositoryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-cyan-300 px-4 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-cyan-200"
            >
              <FaCode aria-hidden="true" />
              GitHub repository
              <FaExternalLinkAlt className="text-xs" aria-hidden="true" />
            </a>
            <button
              type="button"
              aria-expanded={isDetailsOpen}
              aria-controls="supportflow-details"
              onClick={() => setIsDetailsOpen((isOpen) => !isOpen)}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-white/20 px-4 py-2.5 text-sm font-semibold text-white transition hover:border-cyan-200 hover:text-cyan-100"
            >
              {isDetailsOpen ? "Hide project details" : "View project details"}
              <FaArrowDown
                className={`text-xs transition-transform ${isDetailsOpen ? "rotate-180" : ""}`}
                aria-hidden="true"
              />
            </button>
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6">
          <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-slate-100">
            <FaShieldAlt className="text-cyan-200" aria-hidden="true" />
            Engineering highlights
          </div>
          <ul className="space-y-3">
            {verifiedHighlights.slice(0, 4).map((highlight) => (
              <li
                key={highlight}
                className="flex items-start gap-3 text-sm leading-6 text-slate-300"
              >
                <FaCheck
                  className="mt-1 shrink-0 text-cyan-200"
                  aria-hidden="true"
                />
                {highlight}
              </li>
            ))}
          </ul>
          <div className="mt-6 border-t border-white/10 pt-5">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
              Built with
            </p>
            <div className="space-y-3">
              {technologyGroups.map((group) => {
                const Icon = group.icon;
                return (
                  <div key={group.label}>
                    <p className="mb-2 flex items-center gap-2 text-xs font-semibold text-slate-300">
                      <Icon className="text-cyan-200" aria-hidden="true" />
                      {group.label}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {group.technologies.map((technology) => (
                        <span
                          key={technology}
                          className="rounded-md border border-cyan-200/15 bg-cyan-200/[0.06] px-2.5 py-1.5 text-xs font-medium text-cyan-50"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {isDetailsOpen && (
        <div
          id="supportflow-details"
          className="border-t border-white/10 bg-slate-900/70 px-6 py-8 sm:px-8 lg:px-10"
        >
          <section aria-labelledby="supportflow-overview">
            <h4
              id="supportflow-overview"
              className="text-xl font-bold text-white sm:text-2xl"
            >
              Project overview
            </h4>
            <p className="mt-3 max-w-4xl text-sm leading-7 text-slate-300 sm:text-base">
              Support teams need a shared place to manage organization-specific
              tickets without exposing one tenant&apos;s data to another.
              SupportFlow AI models organizations, roles, tickets, and
              activities in a Node.js and Express API, and uses a separate
              FastAPI service to classify ticket text. A bounded AI request
              keeps the core ticket flow usable when classification is slow or
              unavailable.
            </p>
          </section>

          <section className="mt-9" aria-labelledby="supportflow-architecture">
            <div className="mb-5">
              <h4
                id="supportflow-architecture"
                className="text-xl font-bold text-white sm:text-2xl"
              >
                System architecture
              </h4>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                Solid connectors show the current request path. Dashed
                connectors mark the queue producer integration still in
                progress.
              </p>
            </div>

            <div className="mx-auto max-w-5xl">
              <div className="mx-auto max-w-xl">
                <FlowNode
                  icon={FaReact}
                  title="React + TypeScript frontend"
                  description="Customer support interface"
                />
                <div className="flex justify-center py-2 text-cyan-200">
                  <FaArrowDown aria-hidden="true" />
                </div>
                <FlowNode
                  icon={FaCode}
                  title="REST APIs / Socket.IO"
                  description="Ticket requests and live events"
                  tone="violet"
                />
                <div className="flex justify-center py-2 text-cyan-200">
                  <FaArrowDown aria-hidden="true" />
                </div>
                <FlowNode
                  icon={FaNodeJs}
                  title="Node.js + Express API"
                  description="Tenant-aware auth, ticket workflows, and version checks"
                />
              </div>

              <div className="grid gap-4 pt-4 md:grid-cols-2">
                <div className="flex flex-col items-center">
                  <div className="hidden h-8 w-px bg-cyan-200/60 md:block" />
                  <FlowNode
                    icon={FaDatabase}
                    title="MongoDB"
                    description="Tickets, messages, organizations, and outbox events"
                    tone="violet"
                  />
                  <p className="mt-2 text-center text-xs leading-5 text-slate-400">
                    Ticket records are created before classification completes.
                  </p>
                </div>
                <div className="flex flex-col items-center">
                  <div className="hidden h-8 w-px bg-cyan-200/60 md:block" />
                  <FlowNode
                    icon={FaPython}
                    title="Python FastAPI classifier"
                    description="TF-IDF + Logistic Regression across eight categories"
                  />
                  <p className="mt-2 text-center text-xs leading-5 text-slate-400">
                    Current API call has a 2.5-second timeout; failures do not
                    block ticket creation.
                  </p>
                </div>
              </div>

              <div className="mt-6 rounded-2xl border border-dashed border-amber-200/40 bg-amber-200/[0.04] p-4 sm:p-5">
                <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-amber-100">
                  <FaServer aria-hidden="true" />
                  Background worker path — integration in progress
                </div>
                <div className="grid gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-center">
                  <FlowNode
                    icon={FaDatabase}
                    title="Redis + BullMQ"
                    description="Queue infrastructure"
                    tone="amber"
                  />
                  <FaArrowRight
                    className="mx-auto hidden text-amber-200 md:block"
                    aria-hidden="true"
                  />
                  <FaArrowDown
                    className="mx-auto text-amber-200 md:hidden"
                    aria-hidden="true"
                  />
                  <FlowNode
                    icon={FaServer}
                    title="Background worker"
                    description="BullMQ queue consumers"
                    tone="amber"
                  />
                  <FaArrowRight
                    className="mx-auto hidden text-amber-200 md:block"
                    aria-hidden="true"
                  />
                  <FaArrowDown
                    className="mx-auto text-amber-200 md:hidden"
                    aria-hidden="true"
                  />
                  <FlowNode
                    icon={FaBrain}
                    title="AI service"
                    description="Worker classification call"
                    tone="amber"
                  />
                </div>
                <p className="mt-3 text-xs leading-5 text-amber-100/80">
                  The worker consumers are present, but ticket creation does
                  not yet publish classification jobs and the returned
                  prediction is not yet persisted to the ticket.
                </p>
              </div>

              <p className="mt-4 text-center text-xs leading-5 text-slate-400">
                Socket.IO emits ticket and message activity to connected
                organization or ticket rooms.
              </p>
            </div>
          </section>

          <section className="mt-9" aria-labelledby="supportflow-challenges">
            <h4
              id="supportflow-challenges"
              className="text-xl font-bold text-white sm:text-2xl"
            >
              Engineering decisions
            </h4>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {engineeringChallenges.map(({ title, description }) => (
                <div
                  key={title}
                  className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
                >
                  <h5 className="font-semibold text-cyan-100">{title}</h5>
                  <p className="mt-2 text-sm leading-6 text-slate-300">
                    {description}
                  </p>
                </div>
              ))}
            </div>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {verifiedHighlights.slice(4).map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-2 text-sm leading-6 text-slate-300"
                >
                  <FaCheck
                    className="mt-1 shrink-0 text-cyan-200"
                    aria-hidden="true"
                  />
                  {highlight}
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-9" aria-labelledby="supportflow-screenshots">
            <h4
              id="supportflow-screenshots"
              className="text-xl font-bold text-white sm:text-2xl"
            >
              Project screenshots
            </h4>
            <div className="mt-4 rounded-xl border border-dashed border-white/20 bg-white/[0.02] p-6 text-sm leading-6 text-slate-300">
              No application screenshots are published in the project
              repository yet. This showcase uses no mock or stock product
              imagery.
              <a
                href={repositoryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-1 inline-flex items-center gap-1 font-semibold text-cyan-200 underline underline-offset-4 hover:text-white"
              >
                Check the repository
                <FaExternalLinkAlt className="text-[10px]" aria-hidden="true" />
              </a>
            </div>
          </section>

          <section className="mt-9" aria-labelledby="supportflow-roadmap">
            <h4
              id="supportflow-roadmap"
              className="text-xl font-bold text-white sm:text-2xl"
            >
              Still evolving
            </h4>
            <p className="mt-2 max-w-4xl text-sm leading-6 text-slate-300">
              The repository includes exploratory endpoints and infrastructure
              for additional AI workflows, but vector retrieval/RAG,
              production knowledge-base ingestion, duplicate detection, and
              AI-generated responses are not yet implemented end to end.
              Qdrant is configured in the compose file but is not connected to
              retrieval. These capabilities are not presented as completed.
            </p>
          </section>
        </div>
      )}
    </article>
  );
}

export default SupportFlowShowcase;
