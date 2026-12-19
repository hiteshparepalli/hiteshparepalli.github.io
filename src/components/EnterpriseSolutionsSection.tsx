import { Wrench } from 'lucide-react';
import { ENTERPRISE_ACCELERATORS } from '../data/portfolio';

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
            bottleneck — culminating in the <strong className="font-semibold text-slate-900 dark:text-slate-200">aegis-framework</strong> and{' '}
            <strong className="font-semibold text-slate-900 dark:text-slate-200">Aegis Platform</strong> ecosystem below.
          </p>
        </div>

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
      </div>
    </section>
  );
}
