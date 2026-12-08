"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Cookie, Shield, SlidersHorizontal, X } from "lucide-react";

const STORAGE_KEY = "atharva_cookie_consent_v1";

interface CookiePreferences {
  essential: true;
  analytics: boolean;
  functional: boolean;
  updatedAt: string;
}

export function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const [showPrefs, setShowPrefs] = useState(false);
  const [analytics, setAnalytics] = useState(true);
  const [functional, setFunctional] = useState(true);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) {
        const timer = setTimeout(() => setVisible(true), 800);
        return () => clearTimeout(timer);
      } else {
        const parsed = JSON.parse(saved) as CookiePreferences;
        setAnalytics(Boolean(parsed.analytics));
        setFunctional(Boolean(parsed.functional));
      }
    } catch {
      setVisible(true);
    }
  }, []);

  useEffect(() => {
    const handleOpen = () => {
      setVisible(true);
      setShowPrefs(true);
    };
    window.addEventListener("open-cookie-settings", handleOpen);
    return () => window.removeEventListener("open-cookie-settings", handleOpen);
  }, []);

  const savePreferences = (prefs: Omit<CookiePreferences, "essential" | "updatedAt">) => {
    const payload: CookiePreferences = {
      essential: true,
      analytics: prefs.analytics,
      functional: prefs.functional,
      updatedAt: new Date().toISOString(),
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
    setAnalytics(prefs.analytics);
    setFunctional(prefs.functional);
    setVisible(false);
    setShowPrefs(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 z-[900] mx-auto max-w-4xl">
      <div className="rounded-2xl border border-[#B99665]/40 bg-[#162134]/95 p-5 sm:p-6 text-white shadow-[0_24px_60px_rgba(22,33,52,0.45)] backdrop-blur-xl">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="hidden sm:flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#B99665]/20 text-[#B99665]">
              <Cookie className="h-5 w-5" />
            </div>
            <div>
              <h4 className="font-serif-display text-lg font-semibold text-white">
                Your Privacy & Cookie Preferences
              </h4>
              <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#B3B5B4]">
                Atharva Advisors uses essential cookies to keep this site secure and functional,
                alongside optional analytics cookies to improve your browsing experience. Read our{" "}
                <Link
                  href="/cookie-policy"
                  className="text-[#B99665] underline underline-offset-4 hover:text-white"
                >
                  Cookie Policy
                </Link>{" "}
                to learn more.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setVisible(false)}
            aria-label="Close cookie banner"
            className="rounded-lg p-1.5 text-[#B3B5B4] hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {showPrefs && (
          <div className="mt-4 grid grid-cols-1 gap-3 rounded-xl border border-white/10 bg-[#342F59]/40 p-4 sm:grid-cols-3">
            <div className="rounded-lg bg-white/5 p-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-white flex items-center gap-1.5">
                  <Shield className="h-3.5 w-3.5 text-[#B99665]" /> Essential
                </span>
                <span className="rounded bg-[#B99665]/20 px-2 py-0.5 text-[10px] font-semibold text-[#B99665]">
                  Always On
                </span>
              </div>
              <p className="mt-1.5 text-[11px] text-[#B3B5B4]">
                Required for navigation, security, and Knowledge Centre administration.
              </p>
            </div>

            <label className="rounded-lg bg-white/5 p-3 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-white">Analytics</span>
                <input
                  type="checkbox"
                  checked={analytics}
                  onChange={(e) => setAnalytics(e.target.checked)}
                  className="h-4 w-4 accent-[#B99665]"
                />
              </div>
              <p className="mt-1.5 text-[11px] text-[#B3B5B4]">
                Helps us understand which regulatory alerts and services are most helpful.
              </p>
            </label>

            <label className="rounded-lg bg-white/5 p-3 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-white">Functional</span>
                <input
                  type="checkbox"
                  checked={functional}
                  onChange={(e) => setFunctional(e.target.checked)}
                  className="h-4 w-4 accent-[#B99665]"
                />
              </div>
              <p className="mt-1.5 text-[11px] text-[#B3B5B4]">
                Remembers your preferred Knowledge Centre practice filter.
              </p>
            </label>
          </div>
        )}

        <div className="mt-4 flex flex-wrap items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={() => setShowPrefs(!showPrefs)}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-xs font-medium text-white transition-colors hover:border-[#B99665] hover:text-[#B99665]"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span>{showPrefs ? "Hide Preferences" : "Manage Preferences"}</span>
          </button>

          <button
            type="button"
            onClick={() => savePreferences({ analytics: false, functional: false })}
            className="rounded-full border border-white/20 px-4 py-2 text-xs font-medium text-[#B3B5B4] transition-colors hover:bg-white/10 hover:text-white"
          >
            Essential Only
          </button>

          {showPrefs ? (
            <button
              type="button"
              onClick={() => savePreferences({ analytics, functional })}
              className="rounded-full bg-[#B99665] px-5 py-2 text-xs font-semibold text-white transition-all hover:bg-[#a68454]"
            >
              Save Selection
            </button>
          ) : (
            <button
              type="button"
              onClick={() => savePreferences({ analytics: true, functional: true })}
              className="rounded-full bg-[#B99665] px-5 py-2 text-xs font-semibold text-white transition-all hover:bg-[#a68454]"
            >
              Accept All
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
