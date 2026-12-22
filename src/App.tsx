import { useEffect, useState } from 'react';
import { Activity, ArrowDownRight, Cpu, Layers, Mail, MapPin } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { TestingLeadershipSection } from './components/TestingLeadershipSection';
import { EnterpriseSolutionsSection } from './components/EnterpriseSolutionsSection';
import { EcosystemExplorer } from './components/EcosystemExplorer';
import { AegisFrameworkSection } from './components/AegisFrameworkSection';
import { AegisPlatformSection } from './components/AegisPlatformSection';
import { ExperienceSection } from './components/ExperienceSection';
import { SkillsSection } from './components/SkillsSection';
import { ContactFooter } from './components/ContactFooter';
import { IMPACT_METRICS, PROFILE } from './data/portfolio';

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof document === 'undefined') return true;
    return document.documentElement.classList.contains('dark');
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  }, [isDark]);

  return (
    <div id="top" className="min-h-screen transition-colors duration-200">
      <Navbar isDark={isDark} onToggleTheme={() => setIsDark((prev) => !prev)} />

      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden py-16 sm:py-24 lg:py-28">
          <div className="bg-grid-pattern mask-radial-fade pointer-events-none absolute inset-0" />
          <div className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-indigo-500/15 blur-3xl dark:bg-indigo-500/20" />
          <div className="pointer-events-none absolute right-1/4 top-12 h-64 w-64 rounded-full bg-cyan-500/10 blur-3xl dark:bg-cyan-500/15" />

          <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl">
              <div className="inline-flex flex-col gap-1 rounded-2xl border border-slate-200 bg-white/80 px-3.5 py-2 text-xs font-medium text-slate-700 shadow-sm backdrop-blur sm:flex-row sm:items-center sm:gap-2 sm:rounded-full sm:py-1 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-block h-2 w-2 rounded-full bg-emerald-500" />
                  <MapPin className="h-3.5 w-3.5 text-indigo-500" />
                  <span>{PROFILE.location}</span>
                </span>
                <span className="hidden text-slate-300 sm:inline dark:text-slate-700">•</span>
                <span className="text-slate-500 sm:text-inherit dark:text-slate-400">
                  Banking, FinTech &amp; Enterprise GenAI Systems
                </span>
              </div>

              <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
                {PROFILE.name}
              </h1>

              <p className="mt-3 bg-gradient-to-r from-indigo-600 via-indigo-500 to-cyan-500 bg-clip-text text-xl font-bold tracking-tight text-transparent sm:text-2xl lg:text-3xl dark:from-indigo-400 dark:via-indigo-300 dark:to-cyan-300">
                {PROFILE.headline}
              </p>

              <p className="mt-6 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
                {PROFILE.summary}
              </p>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-500 sm:text-base dark:text-slate-400">
                {PROFILE.subSummary}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#leadership"
                  className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-indigo-500"
                >
                  Testing &amp; Leadership
                  <ArrowDownRight className="h-4 w-4" />
                </a>
                <a
                  href="#aegis-framework"
                  className="inline-flex items-center gap-2 rounded-xl border border-cyan-300 bg-cyan-50 px-5 py-2.5 text-sm font-semibold text-cyan-800 transition-colors hover:bg-cyan-100 dark:border-cyan-500/40 dark:bg-cyan-500/10 dark:text-cyan-300 dark:hover:bg-cyan-500/20"
                >
                  <Cpu className="h-4 w-4" />
                  aegis-framework
                </a>
                <a
                  href="#aegis-platform"
                  className="inline-flex items-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50 px-5 py-2.5 text-sm font-semibold text-indigo-800 transition-colors hover:bg-indigo-100 dark:border-indigo-500/40 dark:bg-indigo-500/10 dark:text-indigo-300 dark:hover:bg-indigo-500/20"
                >
                  <Layers className="h-4 w-4" />
                  Aegis Platform
                </a>
                <a
                  href="#sre-unified-quality-app"
                  className="inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-5 py-2.5 text-sm font-semibold text-emerald-800 transition-colors hover:bg-emerald-100 dark:border-emerald-500/40 dark:bg-emerald-500/10 dark:text-emerald-300 dark:hover:bg-emerald-500/20"
                >
                  <Activity className="h-4 w-4" />
                  SRE App
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <Mail className="h-4 w-4" />
                  Get in Touch
                </a>
              </div>
            </div>

            {/* 4 Impact Metrics */}
            <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {IMPACT_METRICS.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-2xl border border-slate-200/90 bg-white/90 p-5 shadow-sm backdrop-blur transition-colors hover:border-indigo-300 dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-indigo-500/40"
                >
                  <p className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                    {metric.value}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-indigo-600 dark:text-indigo-400">{metric.label}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">{metric.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <TestingLeadershipSection />
        <EnterpriseSolutionsSection />
        <EcosystemExplorer />
        <AegisFrameworkSection />
        <AegisPlatformSection />
        <ExperienceSection />
        <SkillsSection />
      </main>

      <ContactFooter />
    </div>
  );
}
