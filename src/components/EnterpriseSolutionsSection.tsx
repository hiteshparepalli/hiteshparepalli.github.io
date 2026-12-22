import { Activity, BarChart3, Gauge, GitBranch, Layers, ShieldCheck, TrendingUp, Users, Wrench } from 'lucide-react';
import { ENTERPRISE_ACCELERATORS, SRE_UNIFIED_QUALITY_APP } from '../data/portfolio';

const TELEMETRY_ICONS = [Layers, BarChart3, GitBranch];

export function EnterpriseSolutionsSection() {
  return (
    <section id="solutions" className="border-t border-slate-200/80 py-20 sm:py-24 dark:border-slate-800/80">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-200 bg-cyan-50 px-3 py-1 text-xs font-semibold text-cyan-700 dark:border-cyan-500/30 dark:bg-cyan-500/10 dark:text-cyan-300">
            <Wrench className="h-3.5 w-3.5" />
            Built for Ease of Testing
          </div>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Enterprise Solutions Designed to Simplify Testing
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-400">
            Throughout my career, whenever testing slowed down due to missing environments, complex banking payloads,
            brittle scripts, or manual handoffs, I engineered practical platforms and accelerators to eliminate the
            bottleneck.
          </p>
        </div>

        {/* 6 Accelerator Cards (2 balanced rows on desktop) */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {ENTERPRISE_ACCELERATORS.map((item) => (
            <div
              key={item.title}
              className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-colors hover:border-cyan-300 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-cyan-500/40"
            >
              <div className="flex items-start justify-between gap-2">
                <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">{item.companyContext}</span>
                <span className="shrink-0 rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300">
                  {item.impact}
                </span>
              </div>

              <h3 className="mt-3 text-base font-bold text-slate-900 dark:text-white">{item.title}</h3>
              <p className="mt-2 flex-1 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-400">
                {item.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5 border-t border-slate-100 pt-3.5 dark:border-slate-800">
                {item.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[10px] font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-950/70 dark:text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Dedicated Featured Spotlight: SRE Unified Quality App */}
        <article
          id="sre-unified-quality-app"
          className="mt-6 scroll-mt-20 rounded-2xl border border-indigo-200/80 bg-white p-6 shadow-sm sm:p-8 dark:border-indigo-500/30 dark:bg-slate-900/70"
        >
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-700 dark:border-indigo-500/30 dark:bg-indigo-500/15 dark:text-indigo-300">
                  <Activity className="h-3.5 w-3.5" />
                  {SRE_UNIFIED_QUALITY_APP.impact}
                </span>
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {SRE_UNIFIED_QUALITY_APP.companyContext}
                </span>
              </div>
              <h3 className="mt-3 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl dark:text-white">
                {SRE_UNIFIED_QUALITY_APP.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {SRE_UNIFIED_QUALITY_APP.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 font-mono text-[11px] lg:max-w-xs lg:justify-end">
              {SRE_UNIFIED_QUALITY_APP.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-slate-700 dark:border-slate-700 dark:bg-slate-950/70 dark:text-slate-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 border-t border-slate-200 pt-6 lg:grid-cols-3 dark:border-slate-800">
            {SRE_UNIFIED_QUALITY_APP.groups.map((group, idx) => {
              const Icon = TELEMETRY_ICONS[idx] ?? Layers;
              return (
                <div
                  key={group.title}
                  className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/50"
                >
                  <div className="flex items-center gap-2">
                    <Icon className="h-4 w-4 shrink-0 text-indigo-500 dark:text-indigo-400" />
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">{group.title}</h4>
                  </div>
                  <p className="mt-1 text-[11px] font-medium text-indigo-600 dark:text-indigo-400">{group.subtitle}</p>
                  <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {group.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          {/* How It Was Built, Overall Impact & Leadership Value */}
          <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
            <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/50 p-5 lg:col-span-5 dark:border-emerald-500/20 dark:bg-emerald-500/5">
              <div className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                  How It Was Created &amp; Overall Impact
                </h4>
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                {SRE_UNIFIED_QUALITY_APP.impactStory}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="rounded-md border border-emerald-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-emerald-700 dark:border-emerald-500/30 dark:bg-slate-950/70 dark:text-emerald-300">
                  Toward 98% Automation Coverage
                </span>
                <span className="rounded-md border border-emerald-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-emerald-700 dark:border-emerald-500/30 dark:bg-slate-950/70 dark:text-emerald-300">
                  Fewer Production Defects
                </span>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-5 lg:col-span-7 dark:border-slate-800 dark:bg-slate-950/50">
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 shrink-0 text-indigo-500 dark:text-indigo-400" />
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                  How Managers, Platform &amp; Delivery Leads Use It
                </h4>
              </div>
              <div className="mt-3 space-y-3">
                {SRE_UNIFIED_QUALITY_APP.leaderUsage.map((entry) => (
                  <div key={entry.role} className="text-xs leading-relaxed">
                    <span className="font-semibold text-indigo-700 dark:text-indigo-300">{entry.role}: </span>
                    <span className="text-slate-600 dark:text-slate-300">{entry.focus}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* DORA Metrics Breakdown */}
          <div className="mt-5 rounded-xl border border-cyan-200/80 bg-cyan-50/40 p-5 dark:border-cyan-500/20 dark:bg-cyan-500/5">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2">
                <Gauge className="h-4 w-4 shrink-0 text-cyan-600 dark:text-cyan-400" />
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                  DORA Metrics &amp; Trends — Balancing Speed and Stability
                </h4>
              </div>
              <div className="flex items-center gap-1.5 text-[10px] font-semibold">
                <span className="rounded-full border border-cyan-200 bg-white px-2.5 py-0.5 text-cyan-700 dark:border-cyan-500/30 dark:bg-slate-950/70 dark:text-cyan-300">
                  Speed
                </span>
                <span className="rounded-full border border-emerald-200 bg-white px-2.5 py-0.5 text-emerald-700 dark:border-emerald-500/30 dark:bg-slate-950/70 dark:text-emerald-300">
                  Stability
                </span>
              </div>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              {SRE_UNIFIED_QUALITY_APP.doraSummary}
            </p>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {SRE_UNIFIED_QUALITY_APP.doraMetrics.map((metric) => {
                const isSpeed = metric.dimension === 'Speed';
                return (
                  <div
                    key={metric.name}
                    className="rounded-lg border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950/70"
                  >
                    <div className="flex items-center justify-between gap-2">
                      {isSpeed ? (
                        <TrendingUp className="h-3.5 w-3.5 text-cyan-500" />
                      ) : (
                        <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
                      )}
                      <span
                        className={`rounded-md border px-1.5 py-0.5 text-[10px] font-semibold ${
                          isSpeed
                            ? 'border-cyan-200 bg-cyan-50 text-cyan-700 dark:border-cyan-500/30 dark:bg-cyan-500/10 dark:text-cyan-300'
                            : 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300'
                        }`}
                      >
                        {metric.dimension}
                      </span>
                    </div>
                    <h5 className="mt-2 text-xs font-bold text-slate-900 dark:text-white">{metric.name}</h5>
                    <p className="mt-1 text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
                      {metric.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
