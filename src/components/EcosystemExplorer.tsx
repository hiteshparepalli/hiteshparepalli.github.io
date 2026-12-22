import { useState } from 'react';
import { ArrowRight, CheckCircle2, Lightbulb, ShieldCheck, Terminal, Workflow } from 'lucide-react';
import { ECOSYSTEM_STEPS } from '../data/portfolio';

const SYSTEM_BADGE_STYLES: Record<string, string> = {
  'Aegis Platform':
    'bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-500/15 dark:text-indigo-300 dark:border-indigo-500/30',
  'aegis-framework':
    'bg-cyan-50 text-cyan-700 border-cyan-200 dark:bg-cyan-500/15 dark:text-cyan-300 dark:border-cyan-500/30',
  'OpenAPI Contract':
    'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/30',
};

export function EcosystemExplorer() {
  const [activeId, setActiveId] = useState(ECOSYSTEM_STEPS[0].id);
  const activeStep = ECOSYSTEM_STEPS.find((s) => s.id === activeId) ?? ECOSYSTEM_STEPS[0];

  return (
    <section
      id="ecosystem"
      className="border-t border-slate-200/80 bg-slate-50/70 py-20 sm:py-24 dark:border-slate-800/80 dark:bg-slate-950/50"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300">
            <Workflow className="h-3.5 w-3.5" />
            Closed-Loop Quality Ecosystem
          </div>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            How Aegis Platform &amp; aegis-framework Work Together
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-400">
            An end-to-end delivery loop from release planning to live execution visibility:{' '}
            <strong className="font-semibold text-slate-900 dark:text-slate-200">RTA</strong> feeds{' '}
            <strong className="font-semibold text-slate-900 dark:text-slate-200">BDD Scenario Design</strong>, automated
            via <strong className="font-semibold text-slate-900 dark:text-slate-200">aegis-framework</strong>, and
            executed manually or live over token-authenticated APIs with last-5 execution history. Click any stage to
            inspect the workflow.
          </p>
        </div>

        {/* Interactive 4-step pipeline */}
        <div className="mt-10 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {ECOSYSTEM_STEPS.map((step, index) => {
            const isActive = step.id === activeId;
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => setActiveId(step.id)}
                className={`group relative flex cursor-pointer flex-col rounded-xl border p-4 text-left transition-all ${
                  isActive
                    ? 'border-indigo-500 bg-indigo-50/70 shadow-md shadow-indigo-500/10 dark:border-indigo-400/70 dark:bg-indigo-500/10'
                    : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`font-mono text-xs font-bold ${
                      isActive ? 'text-indigo-600 dark:text-indigo-300' : 'text-slate-400 dark:text-slate-500'
                    }`}
                  >
                    {step.step}
                  </span>
                  {index < ECOSYSTEM_STEPS.length - 1 && (
                    <ArrowRight className="hidden h-3.5 w-3.5 text-slate-300 lg:block dark:text-slate-700" />
                  )}
                </div>
                <span className="mt-2 text-sm font-semibold text-slate-900 dark:text-slate-100">{step.title}</span>
                <span className="mt-1 text-xs leading-snug text-slate-500 dark:text-slate-400">{step.shortDesc}</span>
                <span
                  className={`mt-3 inline-flex w-fit items-center rounded-md border px-2 py-0.5 text-[10px] font-medium ${SYSTEM_BADGE_STYLES[step.system]}`}
                >
                  {step.system}
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected Stage Inspector */}
        <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-bold text-indigo-600 dark:text-indigo-400">
                    STAGE {activeStep.step}
                  </span>
                  <span className="text-slate-300 dark:text-slate-700">•</span>
                  <span
                    className={`inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium ${SYSTEM_BADGE_STYLES[activeStep.system]}`}
                  >
                    {activeStep.system}
                  </span>
                </div>
                <h3 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                  {activeStep.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                  {activeStep.detail}
                </p>

                <div className="mt-5 flex items-start gap-2.5 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-950/70">
                  {activeStep.id === 'execute' ? (
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  ) : (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-indigo-500" />
                  )}
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Implementation Surface
                    </p>
                    <p className="mt-0.5 font-mono text-xs text-slate-800 dark:text-slate-200">
                      {activeStep.endpointOrClass}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-amber-200/80 bg-amber-50/70 p-4 dark:border-amber-500/20 dark:bg-amber-500/10">
                <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                <div>
                  <p className="text-xs font-semibold text-amber-900 dark:text-amber-300">Design Rationale</p>
                  <p className="mt-1 text-xs leading-relaxed text-amber-800/90 dark:text-amber-200/85">
                    {activeStep.interviewerNote}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col border-t border-slate-200 bg-slate-950 lg:col-span-6 lg:border-l lg:border-t-0 dark:border-slate-800">
              <div className="flex items-center justify-between border-b border-slate-800 px-5 py-3">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
                  <Terminal className="h-3.5 w-3.5 text-cyan-400" />
                  {activeStep.payloadTitle}
                </div>
                <span className="font-mono text-[11px] text-slate-500">Sanitized Example</span>
              </div>
              <pre className="flex-1 overflow-x-auto p-5 font-mono text-xs leading-relaxed text-slate-200 sm:text-[13px]">
                <code>{activeStep.payload}</code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
