import { useState } from 'react';
import { Check, CheckCircle2, Code2, Copy, Cpu, Sparkles, Terminal } from 'lucide-react';
import { FRAMEWORK_CODE_TABS, FRAMEWORK_PILLARS } from '../data/portfolio';

export function AegisFrameworkSection() {
  const [activeTabId, setActiveTabId] = useState(FRAMEWORK_CODE_TABS[0].id);
  const [copied, setCopied] = useState(false);

  const activeTab = FRAMEWORK_CODE_TABS.find((t) => t.id === activeTabId) ?? FRAMEWORK_CODE_TABS[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeTab.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="aegis-framework" className="border-t border-slate-200/80 py-20 sm:py-24 dark:border-slate-800/80">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-200 bg-cyan-50 px-3 py-1 text-xs font-semibold text-cyan-700 dark:border-cyan-500/30 dark:bg-cyan-500/10 dark:text-cyan-300">
                <Cpu className="h-3.5 w-3.5" />
                Flagship Solution 01
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300">
                <CheckCircle2 className="h-3.5 w-3.5" />
                v1.1 · 19/19 Core Tests · 3/3 BDD Scenarios Passing
              </span>
            </div>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              aegis-framework — Enterprise Automation Library
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-400">
              A reusable Maven multi-module Java library (<code className="text-xs font-semibold text-cyan-700 dark:text-cyan-300">aegis-core</code> +{' '}
              <code className="text-xs font-semibold text-cyan-700 dark:text-cyan-300">aegis-sample</code>) engineered so
              multiple product squads automate <strong className="font-semibold text-slate-900 dark:text-slate-200">UI, REST API, SQL databases, and AWS S3</strong>{' '}
              with a fluent DSL, zero Cucumber hook boilerplate, rich ExtentReports 5 diagnostics, and live publishing to
              Aegis Platform.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5 font-mono text-xs text-slate-600 lg:max-w-xs lg:justify-end dark:text-slate-400">
            {['Playwright', 'Cucumber 7', 'JUnit 5', 'HttpClient 5', 'HikariCP', 'AWS SDK v2'].map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-slate-200 bg-white px-2.5 py-1 dark:border-slate-800 dark:bg-slate-900"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* 6 Pillars Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {FRAMEWORK_PILLARS.map((pillar) => (
            <div
              key={pillar.title}
              className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 transition-colors hover:border-cyan-300 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-cyan-500/40"
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-base font-bold text-slate-900 dark:text-white">{pillar.title}</h3>
                <span className="shrink-0 rounded-md border border-cyan-200 bg-cyan-50 px-2 py-0.5 font-mono text-[10px] font-semibold text-cyan-700 dark:border-cyan-500/30 dark:bg-cyan-500/10 dark:text-cyan-300">
                  {pillar.badge}
                </span>
              </div>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{pillar.description}</p>
              <ul className="mt-4 space-y-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {pillar.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-500" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Interactive Code Showcase */}
        <div className="mt-10 overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 shadow-sm dark:border-slate-800">
          <div className="flex flex-col gap-3 border-b border-slate-800 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
            <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="aegis-framework code examples">
              {FRAMEWORK_CODE_TABS.map((tab) => {
                const isActive = tab.id === activeTabId;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setActiveTabId(tab.id);
                      setCopied(false);
                    }}
                    className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                      isActive
                        ? 'bg-cyan-500/20 text-cyan-300 ring-1 ring-inset ring-cyan-500/40'
                        : 'text-slate-400 hover:bg-slate-800/80 hover:text-slate-200'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex w-fit cursor-pointer items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-slate-600 hover:text-white"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy Snippet
                </>
              )}
            </button>
          </div>

          <div className="border-b border-slate-800/80 bg-slate-900/60 px-5 py-3">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <Code2 className="h-3.5 w-3.5 text-cyan-400" />
              <span className="font-mono font-semibold text-slate-200">{activeTab.filename}</span>
              <span className="hidden text-slate-600 sm:inline">—</span>
              <span className="text-slate-400">{activeTab.summary}</span>
            </div>
          </div>

          <pre className="overflow-x-auto p-5 font-mono text-xs leading-relaxed text-slate-200 sm:p-6 sm:text-[13px]">
            <code>{activeTab.code}</code>
          </pre>
        </div>

        {/* Highlighted Design Decision */}
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900/50">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
              <Sparkles className="h-4 w-4 text-cyan-500" />
              Why Apache HttpClient 5 over RestAssured?
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              RestAssured introduces its own competing <code className="text-[11px]">given().when().then()</code> DSL,
              heavy Groovy/HttpClient 4 transitive dependencies, and parallel global-state risks. Wrapping Apache
              HttpClient 5 behind <code className="text-[11px]">AegisGET/POST/PUT/DELETE/PATCH</code> keeps the DSL
              unified, thread-safe, conflict-free, and gives direct control over SSL, proxies, multipart uploads, JSON
              Schema validation, and SLA assertions.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900/50">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
              <Terminal className="h-4 w-4 text-emerald-500" />
              Multi-Stage Environments &amp; Secret Safety
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              A single <code className="text-[11px]">environments.json</code> registry maps{' '}
              <code className="text-[11px]">ui</code>, <code className="text-[11px]">api</code>,{' '}
              <code className="text-[11px]">db</code>, and <code className="text-[11px]">s3</code> targets across{' '}
              <code className="text-[11px]">dev / sit / uat / uat1 / preprod</code>, layered with{' '}
              <code className="text-[11px]">framework.properties</code>, runtime <code className="text-[11px]">-D</code>{' '}
              overrides, and <code className="text-[11px]">SecretResolver</code> (<code className="text-[11px]">${'{VAR}'}</code>)
              so secrets stay out of source control.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
