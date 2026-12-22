import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Github, Menu, Moon, Sun, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

const SOLUTIONS_SUBMENU = [
  { href: '#solutions', label: 'All Enterprise Solutions', description: 'Accelerators & tools' },
  { href: '#aegis-framework', label: 'AegisFramework', description: 'Playwright BDD automation library' },
  { href: '#sre-unified-quality-app', label: 'SRE Unified Quality App', description: 'STLC, SDLC & DORA telemetry' },
  { href: '#aegis-platform', label: 'Aegis Platform', description: 'AI quality & release governance UI' },
];

const NAV_LINKS_BEFORE = [{ href: '#leadership', label: 'Leadership' }];
const NAV_LINKS_AFTER = [
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
];

export function Navbar({ isDark, onToggleTheme }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [mobileSolutionsOpen, setMobileSolutionsOpen] = useState(true);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setSolutionsOpen(false);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setSolutionsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/80 backdrop-blur-md dark:border-slate-800/80 dark:bg-[#080c15]/80">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight text-slate-900 dark:text-slate-100"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-cyan-500 text-xs font-extrabold text-white shadow-sm transition-transform group-hover:scale-105">
            {PROFILE.monogram}
          </span>
          <span className="hidden sm:inline">Pavan Hitesh</span>
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary Navigation">
          {NAV_LINKS_BEFORE.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-1.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/70 dark:hover:text-slate-100"
            >
              {link.label}
            </a>
          ))}

          {/* Solutions Dropdown Submenu */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setSolutionsOpen(true)}
            onMouseLeave={() => setSolutionsOpen(false)}
          >
            <button
              type="button"
              onClick={() => setSolutionsOpen((prev) => !prev)}
              aria-expanded={solutionsOpen}
              aria-haspopup="menu"
              className={`inline-flex cursor-pointer items-center gap-1 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                solutionsOpen
                  ? 'bg-slate-100 text-slate-900 dark:bg-slate-800/70 dark:text-slate-100'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/70 dark:hover:text-slate-100'
              }`}
            >
              Solutions
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-150 ${solutionsOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {solutionsOpen && (
              <div className="absolute left-0 top-full w-72 pt-2" role="menu" aria-label="Solutions submenu">
                <div className="overflow-hidden rounded-xl border border-slate-200 bg-white p-1.5 shadow-lg shadow-slate-900/10 dark:border-slate-800 dark:bg-slate-950 dark:shadow-black/40">
                  {SOLUTIONS_SUBMENU.map((item, idx) => (
                    <a
                      key={item.href}
                      href={item.href}
                      role="menuitem"
                      onClick={() => setSolutionsOpen(false)}
                      className={`block rounded-lg px-3 py-2 transition-colors hover:bg-indigo-50 dark:hover:bg-slate-800/80 ${
                        idx === 0 ? 'mb-1 border-b border-slate-100 pb-2.5 dark:border-slate-800/80' : ''
                      }`}
                    >
                      <span className="block text-sm font-semibold text-slate-900 dark:text-slate-100">
                        {item.label}
                      </span>
                      <span className="block text-xs text-slate-500 dark:text-slate-400">{item.description}</span>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          {NAV_LINKS_AFTER.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-1.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/70 dark:hover:text-slate-100"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-slate-300 hover:text-slate-900 dark:border-slate-800 dark:text-slate-400 dark:hover:border-slate-700 dark:hover:text-slate-100"
          >
            <Github className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-slate-300 hover:text-slate-900 dark:border-slate-800 dark:text-slate-400 dark:hover:border-slate-700 dark:hover:text-slate-100"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-600 md:hidden dark:border-slate-800 dark:text-slate-400"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-slate-200 bg-white px-4 py-3 md:hidden dark:border-slate-800 dark:bg-[#080c15]">
          <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
            {NAV_LINKS_BEFORE.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/70"
              >
                {link.label}
              </a>
            ))}

            <button
              type="button"
              onClick={() => setMobileSolutionsOpen((prev) => !prev)}
              aria-expanded={mobileSolutionsOpen}
              className="flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/70"
            >
              <span>Solutions</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-150 ${mobileSolutionsOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {mobileSolutionsOpen && (
              <div className="ml-3 flex flex-col gap-1 border-l border-slate-200 pl-3 dark:border-slate-800">
                {SOLUTIONS_SUBMENU.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="rounded-lg px-2.5 py-1.5 text-sm text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/70 dark:hover:text-slate-100"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            )}

            {NAV_LINKS_AFTER.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/70"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
