import { Briefcase, GraduationCap, MapPin } from 'lucide-react';
import { EXPERIENCE_TIMELINE, PROFILE } from '../data/portfolio';

export function ExperienceSection() {
  return (
    <section id="experience" className="border-t border-slate-200/80 py-20 sm:py-24 dark:border-slate-800/80">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
            <Briefcase className="h-3.5 w-3.5 text-indigo-500" />
            13+ Years of Enterprise Impact
          </div>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Experience &amp; Domain Exposure
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-400">
            A progression from building data-driven automation frameworks to leading multi-vendor squads, architecting
            full-stack quality platforms, and embedding in high-intensity GenAI &amp; FinTech replatforming war-rooms.
          </p>
        </div>

        <div className="relative mt-12 space-y-6 before:absolute before:bottom-4 before:left-3 before:top-4 before:w-px before:bg-slate-200 md:before:left-6 dark:before:bg-slate-800">
          {EXPERIENCE_TIMELINE.map((role) => (
            <article key={`${role.company}-${role.period}`} className="relative pl-10 md:pl-16">
              <span className="absolute left-[7px] top-6 h-3 w-3 rounded-full border-2 border-indigo-500 bg-white md:left-[19px] dark:bg-slate-950" />

              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-colors hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-slate-700">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white">{role.company}</h3>
                      <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                        <MapPin className="h-3 w-3" />
                        {role.location}
                      </span>
                    </div>
                    <p className="mt-0.5 text-sm font-semibold text-indigo-600 dark:text-indigo-400">{role.role}</p>
                    <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">{role.domain}</p>
                  </div>
                  <span className="w-fit shrink-0 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-xs font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                    {role.period}
                  </span>
                </div>

                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {role.highlights.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500/80" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {role.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11px] font-medium text-slate-600 dark:border-slate-800 dark:bg-slate-950/70 dark:text-slate-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Education */}
        <div className="mt-10 flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-6 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-900/60">
          <div className="flex items-start gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-indigo-200 bg-indigo-50 text-indigo-600 dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-400">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Education
              </p>
              <h3 className="mt-0.5 text-sm font-bold text-slate-900 sm:text-base dark:text-white">
                {PROFILE.education.degree}
              </h3>
              <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                {PROFILE.education.institution} · {PROFILE.education.location}
              </p>
            </div>
          </div>
          <span className="w-fit rounded-full border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-xs text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
            Graduated {PROFILE.education.year}
          </span>
        </div>
      </div>
    </section>
  );
}
