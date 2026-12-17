"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Briefcase,
  CheckCircle2,
  Compass,
  Send,
  Sparkles,
  Users,
} from "lucide-react";

const DOMAIN_OPTIONS = [
  "Direct tax",
  "Indirect",
  "Customs & International trade",
] as const;

const CULTURE_PILLARS = [
  {
    icon: Sparkles,
    title: "Intellectual Rigour",
    desc: "Work directly on complex corporate structuring, GST supply-chain reviews, and cross-border customs advisory.",
  },
  {
    icon: Compass,
    title: "Accelerated Ownership",
    desc: "Collaborate closely with senior advisors and client leadership from day one—no rigid silos.",
  },
  {
    icon: Users,
    title: "Collaborative Meritocracy",
    desc: "A culture built on integrity, continuous learning, and measurable impact across every engagement.",
  },
];

export default function CareersPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [domain, setDomain] = useState<string>(DOMAIN_OPTIONS[0]);
  const [experience, setExperience] = useState("");
  const [linkedinUrl, setLinkedinUrl] = useState("");
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [resumeName, setResumeName] = useState("");
  const [note, setNote] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const formData = new FormData();
      formData.append("fullName", fullName);
      formData.append("email", email);
      formData.append("phone", phone);
      formData.append("domain", domain);
      formData.append("experience", experience);
      formData.append("linkedinUrl", linkedinUrl);
      formData.append("note", note);
      if (resumeFile) {
        formData.append("resume", resumeFile);
      }

      const res = await fetch("/api/careers", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not submit application. Please try again.");
      } else {
        setSubmitted(true);
      }
    } catch {
      setError("Network error while submitting application.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white">
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-[#04185A] py-20 text-white">
        <img
          src="/images/global-strategy.jpg"
          alt="Careers at Atharva Advisors"
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#04185A] via-[#04185A]/90 to-[#006AA2]/85"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#0098BB] hover:text-white mb-6"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Home
          </Link>
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#0098BB]">
            Careers at Atharva Advisors
          </p>
          <h1 className="mt-3 text-4xl sm:text-5xl font-bold tracking-tight">
            Build Your Advisory Career With Purpose
          </h1>
          <p className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-[#B3B5B4]">
            We bring together sharp analytical minds across Direct Tax, Indirect Tax, and
            Customs &amp; International Trade to solve high-stakes regulatory challenges.
          </p>
        </div>
      </section>

      {/* Why Atharva */}
      <section className="bg-[#F3F5F4] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {CULTURE_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-[#B3B5B4]/35 bg-white p-6 shadow-sm"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#04185A] text-[#0098BB]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h2 className="mt-4 text-xl font-bold text-[#04185A]">{pillar.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#04185A]/75">
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="rounded-3xl border border-[#B3B5B4]/40 bg-white p-6 sm:p-10 shadow-xl">
          {submitted ? (
            <div className="py-12 text-center space-y-4">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                <CheckCircle2 className="h-7 w-7" />
              </div>
              <h2 className="text-3xl font-bold text-[#04185A]">Application Submitted</h2>
              <p className="mx-auto max-w-md text-sm text-[#04185A]/75">
                Thank you, <span className="font-semibold">{fullName}</span>. Your
                application for <span className="font-semibold">{domain}</span> has been
                received. Our team will review your profile and reach out shortly.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setFullName("");
                  setEmail("");
                  setPhone("");
                  setExperience("");
                  setLinkedinUrl("");
                  setResumeName("");
                  setNote("");
                }}
                className="mt-4 rounded-full bg-[#04185A] px-6 py-2.5 text-xs font-semibold text-white hover:bg-[#0098BB]"
              >
                Submit Another Application
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="flex items-start gap-3 border-b border-[#F3F5F4] pb-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0098BB]/15 text-[#0098BB]">
                  <Briefcase className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#04185A]">
                    Apply to Join Our Team
                  </h2>
                  <p className="mt-1 text-sm text-[#04185A]/70">
                    Share your details and domain of interest below.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#04185A]">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your full name"
                    className="mt-1.5 w-full rounded-xl border border-[#B3B5B4]/60 bg-[#F3F5F4]/60 px-4 py-3 text-sm outline-none transition-colors focus:border-[#0098BB] focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#04185A]">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-xl border border-[#B3B5B4]/60 bg-[#F3F5F4]/60 px-4 py-3 text-sm outline-none transition-colors focus:border-[#0098BB] focus:bg-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#04185A]">
                    Mobile Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 9XXXXXXXXX"
                    className="mt-1.5 w-full rounded-xl border border-[#B3B5B4]/60 bg-[#F3F5F4]/60 px-4 py-3 text-sm outline-none transition-colors focus:border-[#0098BB] focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#04185A]">
                    Domain of Interest *
                  </label>
                  <select
                    value={domain}
                    onChange={(e) => setDomain(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#B3B5B4]/60 bg-[#F3F5F4]/60 px-4 py-3 text-sm outline-none transition-colors focus:border-[#0098BB] focus:bg-white"
                  >
                    {DOMAIN_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#04185A]">
                    Years of Experience
                  </label>
                  <input
                    type="text"
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                    placeholder="e.g. 3 years / Fresher"
                    className="mt-1.5 w-full rounded-xl border border-[#B3B5B4]/60 bg-[#F3F5F4]/60 px-4 py-3 text-sm outline-none transition-colors focus:border-[#0098BB] focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#04185A]">
                    LinkedIn Profile URL
                  </label>
                  <input
                    type="url"
                    value={linkedinUrl}
                    onChange={(e) => setLinkedinUrl(e.target.value)}
                    placeholder="https://linkedin.com/in/..."
                    className="mt-1.5 w-full rounded-xl border border-[#B3B5B4]/60 bg-[#F3F5F4]/60 px-4 py-3 text-sm outline-none transition-colors focus:border-[#0098BB] focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#04185A]">
                  Resume / CV (PDF or DOCX) *
                </label>
                <input
                  type="file"
                  required
                  accept=".pdf,.doc,.docx"
                  onChange={(e) => {
                    const file = e.target.files?.[0] || null;
                    setResumeFile(file);
                    setResumeName(file?.name || "");
                  }}
                  className="mt-1.5 block w-full rounded-xl border border-[#B3B5B4]/60 bg-[#F3F5F4]/60 px-4 py-2.5 text-sm text-[#04185A] file:mr-4 file:rounded-full file:border-0 file:bg-[#04185A] file:px-4 file:py-1.5 file:text-xs file:font-semibold file:text-white hover:file:bg-[#0098BB]"
                />
                {resumeName && (
                  <p className="mt-1 text-xs text-[#006AA2]">Selected: {resumeName}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#04185A]">
                  Brief Note / Cover Message
                </label>
                <textarea
                  rows={4}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Tell us about your tax or regulatory experience and what excites you about Atharva Advisors..."
                  className="mt-1.5 w-full rounded-xl border border-[#B3B5B4]/60 bg-[#F3F5F4]/60 px-4 py-3 text-sm outline-none transition-colors focus:border-[#0098BB] focus:bg-white"
                />
              </div>

              {error && (
                <p className="rounded-xl bg-red-50 px-4 py-2.5 text-xs text-red-700">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#04185A] py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#0098BB] hover:shadow-lg disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                <span>{submitting ? "Submitting..." : "Submit Application"}</span>
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
