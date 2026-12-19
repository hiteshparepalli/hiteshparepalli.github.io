import { ClipboardCheck, Globe2, Users } from 'lucide-react';
import { TESTING_LEADERSHIP_PILLARS } from '../data/portfolio';

const ICON_MAP: Record<string, typeof ClipboardCheck> = {
  'testing-activities': ClipboardCheck,
  'cross-country-teams': Globe2,
  'user-collaboration': Users,
};

export function TestingLeadershipSection() {
  return (
    <section
      id="leadership"
      className="border-t border-slate-200/80 bg-slate-50/70 py-20 sm:py-24 dark:border-slate-800/80 dark:bg-slate-950/50"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-300">
            <Globe2 className="h-3.5 w-3.5" />
            QA Leadership &amp; Delivery Execution
          </div>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Testing Activities, Cross-Country Teams &amp; User Alignment
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-400">
            Before tools or code, reliable releases depend on disciplined testing practices, cohesive onshore–offshore
            leadership across borders, and close partnership with the business users and stakeholders who rely on the
            platform every day.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {TESTING_LEADERSHIP_PILLARS.map((pillar) => {
            const Icon = ICON_MAP[pillar.id] ?? ClipboardCheck;
            return (
              <article
                key={pillar.id}
                className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-colors hover:border-indigo-300 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-indigo-500/40"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-indigo-200 bg-indigo-50 text-indigo-600 dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300">
                    {pillar.highlightMetric}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-bold text-slate-900 dark:text-white">{pillar.title}</h3>
                <p className="mt-0.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400">{pillar.subtitle}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{pillar.description}</p>

                <ul className="mt-5 flex-1 space-y-2.5 border-t border-slate-100 pt-4 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:text-slate-300">
                  {pillar.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
