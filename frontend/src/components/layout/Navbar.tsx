import React, { useEffect, useState } from "react";
import {
  Sun,
  Moon,
  ArrowRight,
  LogOut,
  LayoutDashboard,
  PenTool,
} from "lucide-react";
import { useTheme } from "../../lib/ThemeContext";
import { useAuth } from "../../lib/AuthContext";
import { BrandLogo } from "../common/BrandLogo";

interface NavbarProps {
  onOpenAuth: (mode?: "signin" | "signup") => void;
  onLaunchStudio: () => void;
  onGoToDashboard: () => void;
}

const LINKS = [
  ["Templates", "#gallery"],
  ["Studio", "#studio"],
  ["Photos", "#photos"],
  ["Pricing", "#pricing"],
  ["FAQ", "#faq"],
];

export const Navbar: React.FC<NavbarProps> = ({
  onOpenAuth,
  onLaunchStudio,
  onGoToDashboard,
}) => {
  const { theme, toggleTheme } = useTheme();
  const { user, signout } = useAuth();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:px-5">
      <div
        className={`pointer-events-auto flex w-full max-w-6xl items-center justify-between rounded-2xl border px-3 py-2 transition-all duration-500 sm:px-4 ${
          scrolled
            ? "border-gray-200/80 bg-white/80 shadow-[0_18px_50px_-20px_rgba(15,23,42,0.35)] backdrop-blur-xl dark:border-white/10 dark:bg-[#0B0D14]/80"
            : "border-transparent bg-transparent"
        }`}
      >
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          aria-label="SnapBrand home"
        >
          <BrandLogo size="sm" />
        </a>

        <nav className="hidden items-center gap-1 md:flex">
          {LINKS.map(([l, h]) => (
            <a
              key={h}
              href={h}
              className="rounded-lg px-3.5 py-2 text-[13px] font-semibold text-gray-600 transition-colors hover:bg-gray-950/5 hover:text-gray-950 dark:text-gray-400 dark:hover:bg-white/10 dark:hover:text-white"
            >
              {l}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleTheme}
            className="rounded-xl border border-gray-200 bg-white/60 p-2 text-gray-600 transition-colors hover:text-gray-950 dark:border-white/10 dark:bg-white/5 dark:text-gray-300 dark:hover:text-white"
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4 text-amber-400" />
            ) : (
              <Moon className="h-4 w-4 text-sky-600" />
            )}
          </button>

          {user ? (
            <>
              <button
                onClick={onGoToDashboard}
                className="hidden items-center gap-1.5 rounded-xl border border-gray-200 px-3.5 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-100 dark:border-white/10 dark:text-gray-200 dark:hover:bg-white/10 sm:inline-flex"
              >
                <LayoutDashboard className="h-3.5 w-3.5 text-sky-500" />
                Dashboard
              </button>
              <button
                onClick={onLaunchStudio}
                className="inline-flex items-center gap-1.5 rounded-xl bg-gray-950 px-4 py-2 text-xs font-semibold text-white dark:bg-white dark:text-gray-950"
              >
                <PenTool className="h-3.5 w-3.5" />
                Open Studio
              </button>
              <button
                onClick={signout}
                className="p-2 text-gray-400 hover:text-rose-500"
                aria-label="Sign out"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => onOpenAuth("signin")}
                className="px-3 py-2 text-xs font-semibold text-gray-700 hover:text-gray-950 dark:text-gray-300 dark:hover:text-white"
              >
                Sign in
              </button>
              <button
                onClick={() => onOpenAuth("signup")}
                className="group inline-flex items-center gap-1.5 rounded-xl bg-gray-950 px-4 py-2 text-xs font-semibold text-white transition-transform hover:-translate-y-0.5 dark:bg-white dark:text-gray-950"
              >
                Start free
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
};
