import { useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  Clock,
  Database,
  Layers,
  Lock,
  Plug,
  Server,
  Shield,
} from 'lucide-react';
import {
  AEGIS_PLATFORM_CAPABILITIES,
  AEGIS_PLATFORM_TRADEOFFS,
  AEGIS_ROADMAP,
} from '../data/portfolio';

export function AegisPlatformSection() {
  const [openTradeOff, setOpenTradeOff] = useState<string>(AEGIS_PLATFORM_TRADEOFFS[0].id);

  return (
    <section
      id="aegis-platform"
      className="border-t border-slate-200/80 bg-slate-50/70 py-20 sm:py-24 dark:border-slate-800/80 dark:bg-slate-950/50"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-300">
                <Layers className="h-3.5 w-3.5" />
                Flagship Solution 02
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300">
                <CheckCircle2 className="h-3.5 w-3.5" />
                MVP-2 Implemented &amp; Deployed
              </span>
            </div>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Aegis Platform — UI &amp; Backend
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-400">
              An AI-assisted Quality Engineering &amp; Release Governance web platform unifying Release Test Approach
              planning, BDD test design, manual &amp; automated execution tracking, historical similarity search, and
              external framework ingestion into a single secure full-stack application.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5 font-mono text-xs text-slate-600 lg:max-w-xs lg:justify-end dark:text-slate-400">
            {['Java 21', 'Spring Boot 3.5', 'React 19', 'TypeScript', 'PostgreSQL 16', 'Docker'].map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-slate-200 bg-white px-2.5 py-1 dark:border-slate-800 dark:bg-slate-900"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Layered Architecture Diagram */}
        <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900/60">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            High-Level Architecture
          </p>
          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-4">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700/80 dark:bg-slate-950/70">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
                <Layers className="h-4 w-4 text-indigo-500" />
                Web UI Layer
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                React 19, Vite 6, Tailwind v4, Radix UI, TanStack Table v8, Tiptap rich-text editor, Recharts &amp;
                SheetJS export.
              </p>
            </div>

            <div className="rounded-xl border border-indigo-200 bg-indigo-50/50 p-4 dark:border-indigo-500/30 dark:bg-indigo-500/10">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
                <Shield className="h-4 w-4 text-indigo-500" />
                Security &amp; Auth Boundary
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                Dual filter chain: JWT + RBAC (ADMIN / LEAD / USER) for UI, plus SHA-256 ExecutionTokenAuthFilter for
                external CI runners.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700/80 dark:bg-slate-950/70">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
                <Server className="h-4 w-4 text-cyan-500" />
                Spring Boot 3.5 Core
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                Java 21 REST services, RTA similarity engine, BDD draft parser, execution retry rollup, and embedded
                static React fat JAR.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700/80 dark:bg-slate-950/70">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
                <Database className="h-4 w-4 text-emerald-500" />
                Data &amp; Adapters
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                Neon Serverless Postgres 16 (Flyway V1–V5, pg_trgm) / H2 dev mode, AES-256-GCM secrets, pluggable LLM
                &amp; Jira adapters.
              </p>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-slate-200 pt-4 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <Lock className="h-3.5 w-3.5 text-emerald-500" />
              AES-256-GCM Encrypted Credentials
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Plug className="h-3.5 w-3.5 text-cyan-500" />
              OpenAPI 3.0.3 + Interactive Playbook
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-indigo-500" />
              512 MB Render JVM Tuning + SGT Auto-Suspend Workflow
            </span>
          </div>
        </div>

        {/* 5 Core Capabilities */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {AEGIS_PLATFORM_CAPABILITIES.map((cap, idx) => (
            <div
              key={cap.title}
              className={`flex flex-col rounded-2xl border border-slate-200 bg-white p-6 transition-colors hover:border-indigo-300 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-indigo-500/40 ${
                idx === 4 ? 'md:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-base font-bold text-slate-900 dark:text-white">{cap.title}</h3>
                <span className="shrink-0 rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[10px] font-semibold text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                  {cap.badge}
                </span>
              </div>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{cap.description}</p>
              <ul className="mt-4 space-y-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {cap.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Engineering Decisions & Trade-offs Accordion */}
        <div className="mt-12">
          <h3 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
            Engineering Decisions &amp; Trade-offs
          </h3>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Key architectural choices behind security, maintainability, data integrity, and cloud cost discipline.
          </p>

          <div className="mt-5 space-y-3">
            {AEGIS_PLATFORM_TRADEOFFS.map((item) => {
              const isOpen = openTradeOff === item.id;
              return (
                <div
                  key={item.id}
                  className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/60"
                >
                  <button
                    type="button"
                    onClick={() => setOpenTradeOff(isOpen ? '' : item.id)}
                    aria-expanded={isOpen}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/40"
                  >
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="rounded-md border border-indigo-200 bg-indigo-50 px-2 py-0.5 text-[11px] font-semibold text-indigo-700 dark:border-indigo-500/30 dark:bg-indigo-500/15 dark:text-indigo-300">
                        {item.tag}
                      </span>
                      <span className="text-sm font-semibold text-slate-900 sm:text-base dark:text-slate-100">
                        {item.title}
                      </span>
                    </div>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-slate-400 transition-transform ${
                        isOpen ? 'rotate-180 text-indigo-500' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="grid grid-cols-1 gap-4 border-t border-slate-200 bg-slate-50/70 px-5 py-4 text-sm md:grid-cols-3 dark:border-slate-800 dark:bg-slate-950/40">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                          Challenge
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">{item.problem}</p>
                      </div>
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                          Decision
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                          {item.decision}
                        </p>
                      </div>
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                          Outcome
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">{item.outcome}</p>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Roadmap Strip */}
        <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-white/60 p-5 dark:border-slate-700 dark:bg-slate-900/30">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Upcoming Roadmap — Transparently Scoped
              </p>
              <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                MVP-2 (Admin, RTA, BDD Test Design, Execution Hub &amp; External Framework APIs) is complete. Planned
                next:
              </p>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {AEGIS_ROADMAP.map((item) => (
              <div
                key={item.id}
                className="rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-950/60"
              >
                <span className="font-mono text-[10px] font-semibold text-slate-400">Section {item.id}</span>
                <p className="mt-0.5 text-xs font-semibold text-slate-800 dark:text-slate-200">{item.title}</p>
                <p className="mt-0.5 text-[10px] text-amber-600 dark:text-amber-400">{item.status}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
