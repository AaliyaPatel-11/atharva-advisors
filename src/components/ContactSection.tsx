"use client";

import { useState } from "react";
import { CheckCircle2, Mail, MapPin, Phone, Send } from "lucide-react";
import { siteConfig } from "@/config/site";

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState("Direct Tax & Regulatory");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, service, message }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not send inquiry. Please try again.");
      } else {
        setSubmitted(true);
      }
    } catch {
      setError("Network error while sending inquiry.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden bg-[#04185A] py-20 sm:py-24 text-white">
      <img
        src="/images/city-globe.jpg"
        alt="Global Business Hubs"
        className="absolute inset-0 h-full w-full object-cover opacity-20"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-br from-[#04185A]/95 via-[#04185A]/90 to-[#006AA2]/90"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
          {/* Left Contact Info */}
          <div className="lg:col-span-5 space-y-6">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#0098BB]">
              Get In Touch
            </p>
            <h2 className="font-serif-display text-3xl sm:text-5xl font-semibold leading-tight">
              Let&apos;s Converse About Your Next Decision
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#B3B5B4]">
              Whether you are structuring a transaction, optimising GST credits, or navigating
              customs and international trade regulations, our advisory team is ready to help.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
                <Mail className="h-5 w-5 text-[#0098BB] mt-0.5 shrink-0" />
                <div>
                  <div className="text-xs uppercase tracking-wider text-[#B3B5B4]">Email</div>
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="text-sm font-semibold text-white hover:text-[#0098BB]"
                  >
                    {siteConfig.contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
                <Phone className="h-5 w-5 text-[#0098BB] mt-0.5 shrink-0" />
                <div>
                  <div className="text-xs uppercase tracking-wider text-[#B3B5B4]">Mobile</div>
                  <div className="text-sm font-semibold text-white">
                    {siteConfig.contact.phone}
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-1 pt-2">
              {siteConfig.contact.offices.map((office) => (
                <div
                  key={office.city}
                  className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3.5"
                >
                  <MapPin className="h-4 w-4 text-[#0098BB] mt-0.5 shrink-0" />
                  <div>
                    <div className="text-xs font-bold text-white">
                      {office.city} — <span className="text-[#0098BB]">{office.label}</span>
                    </div>
                    <div className="mt-0.5 text-xs text-[#B3B5B4]">{office.address}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-white/15 bg-white p-6 sm:p-10 text-[#04185A] shadow-2xl">
              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <h3 className="font-serif-display text-3xl font-semibold text-[#04185A]">
                    Inquiry Received
                  </h3>
                  <p className="mx-auto max-w-md text-sm text-[#04185A]/75">
                    Thank you, <span className="font-semibold">{name}</span>. Your consultation
                    request regarding <span className="font-semibold">{service}</span> has been
                    logged (demo form).
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName("");
                      setEmail("");
                      setMessage("");
                    }}
                    className="mt-4 rounded-full bg-[#04185A] px-6 py-2.5 text-xs font-semibold text-white hover:bg-[#0098BB]"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <h3 className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#04185A]">
                      Request an Advisory Consultation
                    </h3>
                    <p className="mt-1 text-sm text-[#04185A]/65">
                      Share your focus area and our practice specialists will connect with you.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#04185A]">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="mt-1.5 w-full rounded-xl border border-[#B3B5B4]/60 bg-[#F3F5F4]/60 px-4 py-3 text-sm outline-none transition-colors focus:border-[#0098BB] focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#04185A]">
                        Work Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="mt-1.5 w-full rounded-xl border border-[#B3B5B4]/60 bg-[#F3F5F4]/60 px-4 py-3 text-sm outline-none transition-colors focus:border-[#0098BB] focus:bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#04185A]">
                      Service Area
                    </label>
                    <select
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#B3B5B4]/60 bg-[#F3F5F4]/60 px-4 py-3 text-sm outline-none transition-colors focus:border-[#0098BB] focus:bg-white"
                    >
                      <option>Direct Tax & Regulatory</option>
                      <option>Goods and Services Tax (GST)</option>
                      <option>Customs & International Trade Advisory</option>
                      <option>Transaction & Multi-Disciplinary Advisory</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#04185A]">
                      How Can We Assist? *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Briefly describe your transaction, regulatory question, or advisory need..."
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
                    <span>{submitting ? "Sending..." : "Submit Inquiry"}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
