"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  ImagePlus,
  Lock,
  LogOut,
  Plus,
  ShieldCheck,
  Trash2,
  Upload,
} from "lucide-react";
import type { KnowledgeArticle, KnowledgeCategory } from "@/lib/knowledge";

const CATEGORY_OPTIONS: KnowledgeCategory[] = [
  "Direct tax",
  "Indirect tax",
  "Customs and International Trade Advisory",
];

const TAG_OPTIONS = [
  "Thought Leadership",
  "Tax Alert",
  "Regulatory Update",
  "Case Brief",
];

const IMAGE_PRESETS = [
  { label: "Tax Planning (Coins & Growth)", value: "/images/tax-planning.jpg" },
  { label: "Global Executive Strategy", value: "/images/global-strategy.jpg" },
  { label: "GST Financial Analytics", value: "/images/gst-analytics.jpg" },
  { label: "City & Global Commerce", value: "/images/city-globe.jpg" },
  { label: "Customs Port & Harbor", value: "/images/customs-harbor.jpg" },
  { label: "Cargo Vessel at Sea", value: "/images/customs-sea.jpg" },
  { label: "Digital Globe Network", value: "/images/vector-globe.jpg" },
  { label: "Clarity Lightbulb", value: "/images/hero-bulb.jpg" },
];

const SESSION_KEY = "atharva_admin_passphrase";

export function AdminPortal() {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [passphrase, setPassphrase] = useState("");
  const [authenticated, setAuthenticated] = useState(false);
  const [authError, setAuthError] = useState("");
  const [verifying, setVerifying] = useState(false);

  const [articles, setArticles] = useState<KnowledgeArticle[]>([]);
  const [loading, setLoading] = useState(false);
  const [filterCat, setFilterCat] = useState<string>("All");
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  // New Article Form State
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<KnowledgeCategory>("Direct tax");
  const [tag, setTag] = useState("Thought Leadership");
  const [author, setAuthor] = useState("Atharva Advisory Practice");
  const [publishedAt, setPublishedAt] = useState(() =>
    new Date().toISOString().slice(0, 10)
  );
  const [imageMode, setImageMode] = useState<"upload" | "library">("upload");
  const [image, setImage] = useState("");
  const [uploadingImage, setUploadingImage] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [summary, setSummary] = useState("");
  const [content, setContent] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const fetchArticles = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/knowledge", { cache: "no-store" });
      const data = await res.json();
      setArticles(data.articles || []);
    } catch {
      setStatusMessage({ type: "error", text: "Could not load Knowledge Centre articles." });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const saved = sessionStorage.getItem(SESSION_KEY);
    if (saved) {
      setPassphrase(saved);
      setAuthenticated(true);
      fetchArticles();
    }
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setVerifying(true);
    setAuthError("");
    try {
      const res = await fetch("/api/knowledge/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ passphrase }),
      });
      if (res.ok) {
        sessionStorage.setItem(SESSION_KEY, passphrase);
        setAuthenticated(true);
        fetchArticles();
      } else {
        setAuthError("Incorrect passphrase. Please try again.");
      }
    } catch {
      setAuthError("Verification failed. Please retry.");
    } finally {
      setVerifying(false);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem(SESSION_KEY);
    setAuthenticated(false);
    setPassphrase("");
  };

  const handleImageUpload = async (file: File) => {
    setUploadError("");
    setUploadingImage(true);
    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/knowledge/upload", {
        method: "POST",
        headers: {
          "x-admin-passphrase": passphrase,
        },
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        setUploadError(data.error || "Image upload failed.");
      } else {
        setImage(data.url);
      }
    } catch {
      setUploadError("Network error while uploading image.");
    } finally {
      setUploadingImage(false);
    }
  };

  const handlePublish = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMessage(null);

    const finalImage =
      image.trim() ||
      (imageMode === "library" ? IMAGE_PRESETS[0].value : "/images/tax-planning.jpg");

    if (imageMode === "upload" && !image.trim()) {
      setStatusMessage({
        type: "error",
        text: "Please upload a cover image or switch to 'Choose from Library'.",
      });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/knowledge", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-admin-passphrase": passphrase,
        },
        body: JSON.stringify({
          title,
          category,
          tag,
          author,
          publishedAt,
          image: finalImage,
          summary,
          content,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatusMessage({ type: "error", text: data.error || "Failed to publish article." });
      } else {
        setStatusMessage({
          type: "success",
          text: `Published "${data.article.title}" to ${data.article.category}.`,
        });
        setTitle("");
        setSummary("");
        setContent("");
        if (imageMode === "upload") setImage("");
        await fetchArticles();
      }
    } catch {
      setStatusMessage({ type: "error", text: "Network error while publishing." });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (article: KnowledgeArticle) => {
    if (!window.confirm(`Remove "${article.title}" from the Knowledge Centre?`)) {
      return;
    }
    setStatusMessage(null);
    try {
      const res = await fetch(`/api/knowledge/${encodeURIComponent(article.id)}`, {
        method: "DELETE",
        headers: {
          "x-admin-passphrase": passphrase,
        },
      });
      const data = await res.json();
      if (!res.ok) {
        setStatusMessage({ type: "error", text: data.error || "Failed to delete article." });
      } else {
        setStatusMessage({
          type: "success",
          text: `Removed "${article.title}" from Knowledge Centre.`,
        });
        setArticles((prev) => prev.filter((a) => a.id !== article.id));
      }
    } catch {
      setStatusMessage({ type: "error", text: "Network error while removing article." });
    }
  };

  const visibleArticles =
    filterCat === "All"
      ? articles
      : articles.filter((a) => a.category === filterCat);

  return (
    <div className="min-h-screen bg-[#F3F5F4]">
      {/* Dedicated Private Admin Header (separate from main public site) */}
      <header className="sticky top-0 z-40 border-b border-[#B3B5B4]/30 bg-[#162134] text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8 h-16">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white p-1">
              <img
                src="/images/logo-mark.png"
                alt="Atharva"
                className="h-full w-auto object-contain"
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-serif-display text-lg font-semibold">
                  Atharva Content Studio
                </span>
                <span className="rounded-full bg-[#B99665]/20 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#B99665]">
                  Private Admin
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/knowledge-centre"
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-3.5 py-1.5 text-xs font-medium text-white hover:border-[#B99665] hover:text-[#B99665]"
            >
              <span>View Public Site</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            {authenticated && (
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#B99665]"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Lock</span>
              </button>
            )}
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10">
        {!authenticated ? (
          <div className="mx-auto mt-10 max-w-md rounded-3xl border border-[#B3B5B4]/40 bg-white p-8 shadow-xl">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#162134] text-[#B99665]">
              <Lock className="h-5 w-5" />
            </div>
            <h1 className="mt-5 font-serif-display text-3xl font-semibold text-[#162134]">
              Content Admin Sign In
            </h1>
            <p className="mt-2 text-sm text-[#162134]/70">
              Private portal for managing Knowledge Centre articles across Direct Tax,
              Indirect Tax, and Customs & International Trade Advisory.
            </p>
            <p className="mt-3 rounded-xl bg-[#F3F5F4] px-3.5 py-2.5 text-xs text-[#342F59]">
              Default passphrase: <code className="font-bold">atharva2026</code> (set{" "}
              <code>ADMIN_PASSPHRASE</code> in environment variables for production).
            </p>

            <form onSubmit={handleLogin} className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#162134]">
                  Admin Passphrase
                </label>
                <input
                  type="password"
                  required
                  value={passphrase}
                  onChange={(e) => setPassphrase(e.target.value)}
                  placeholder="Enter passphrase"
                  className="mt-1.5 w-full rounded-xl border border-[#B3B5B4] px-4 py-2.5 text-sm outline-none focus:border-[#B99665]"
                />
              </div>

              {authError && (
                <div className="flex items-center gap-2 rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{authError}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={verifying}
                className="w-full rounded-full bg-[#162134] py-3 text-sm font-semibold text-white transition-colors hover:bg-[#B99665] disabled:opacity-60"
              >
                {verifying ? "Verifying..." : "Open Content Studio"}
              </button>
            </form>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="font-serif-display text-3xl font-semibold text-[#162134]">
                  Knowledge Centre Management
                </h1>
                <p className="mt-1 text-sm text-[#162134]/70">
                  Upload custom cover images, publish new alerts, or remove outdated posts.
                </p>
              </div>
              <div className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-medium text-[#342F59] border border-[#B3B5B4]/40">
                <ShieldCheck className="h-4 w-4 text-[#B99665]" />
                <span>Private Admin Session Active</span>
              </div>
            </div>

            {statusMessage && (
              <div
                className={`flex items-center gap-2.5 rounded-xl border px-4 py-3 text-sm ${
                  statusMessage.type === "success"
                    ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                    : "border-red-200 bg-red-50 text-red-800"
                }`}
              >
                {statusMessage.type === "success" ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                ) : (
                  <AlertCircle className="h-4 w-4 text-red-600 shrink-0" />
                )}
                <span>{statusMessage.text}</span>
              </div>
            )}

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              {/* Add New Article Form */}
              <div className="lg:col-span-5 rounded-2xl border border-[#B3B5B4]/35 bg-white p-6 shadow-sm">
                <div className="flex items-center gap-2.5 pb-4 border-b border-[#F3F5F4]">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#B99665]/15 text-[#B99665]">
                    <Plus className="h-4 w-4" />
                  </div>
                  <h2 className="font-serif-display text-xl font-semibold text-[#162134]">
                    Publish New Insight
                  </h2>
                </div>

                <form onSubmit={handlePublish} className="mt-5 space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#162134]">
                      Headline *
                    </label>
                    <input
                      type="text"
                      required
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="e.g. Customs Valuation Updates for Related Parties"
                      className="mt-1 w-full rounded-xl border border-[#B3B5B4]/70 px-3.5 py-2.5 text-sm outline-none focus:border-[#B99665]"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold text-[#162134]">
                        Category *
                      </label>
                      <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value as KnowledgeCategory)}
                        className="mt-1 w-full rounded-xl border border-[#B3B5B4]/70 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#B99665]"
                      >
                        {CATEGORY_OPTIONS.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#162134]">
                        Publication Tag
                      </label>
                      <select
                        value={tag}
                        onChange={(e) => setTag(e.target.value)}
                        className="mt-1 w-full rounded-xl border border-[#B3B5B4]/70 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#B99665]"
                      >
                        {TAG_OPTIONS.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold text-[#162134]">
                        Author / Desk
                      </label>
                      <input
                        type="text"
                        value={author}
                        onChange={(e) => setAuthor(e.target.value)}
                        className="mt-1 w-full rounded-xl border border-[#B3B5B4]/70 px-3.5 py-2 text-sm outline-none focus:border-[#B99665]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#162134]">
                        Publish Date
                      </label>
                      <input
                        type="date"
                        value={publishedAt}
                        onChange={(e) => setPublishedAt(e.target.value)}
                        className="mt-1 w-full rounded-xl border border-[#B3B5B4]/70 px-3.5 py-2 text-sm outline-none focus:border-[#B99665]"
                      />
                    </div>
                  </div>

                  {/* Cover Image Upload or Library Selection */}
                  <div className="rounded-xl border border-[#B3B5B4]/50 bg-[#F3F5F4]/60 p-3.5 space-y-3">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-semibold text-[#162134]">
                        Cover Image *
                      </label>
                      <div className="inline-flex rounded-full bg-white p-0.5 border border-[#B3B5B4]/40 text-[11px]">
                        <button
                          type="button"
                          onClick={() => {
                            setImageMode("upload");
                            if (image.startsWith("/images/")) setImage("");
                          }}
                          className={`rounded-full px-3 py-1 font-semibold transition-colors ${
                            imageMode === "upload"
                              ? "bg-[#162134] text-white"
                              : "text-[#162134]/70"
                          }`}
                        >
                          Upload Image
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setImageMode("library");
                            if (!image) setImage(IMAGE_PRESETS[0].value);
                          }}
                          className={`rounded-full px-3 py-1 font-semibold transition-colors ${
                            imageMode === "library"
                              ? "bg-[#162134] text-white"
                              : "text-[#162134]/70"
                          }`}
                        >
                          Library
                        </button>
                      </div>
                    </div>

                    {imageMode === "upload" ? (
                      <div>
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept="image/jpeg,image/png,image/webp,image/gif"
                          className="hidden"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f) handleImageUpload(f);
                          }}
                        />

                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          disabled={uploadingImage}
                          className="flex w-full flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-[#B99665]/60 bg-white px-4 py-5 text-center transition-colors hover:border-[#162134] disabled:opacity-60"
                        >
                          {uploadingImage ? (
                            <span className="text-xs font-semibold text-[#B99665]">
                              Uploading image...
                            </span>
                          ) : (
                            <>
                              <Upload className="h-5 w-5 text-[#B99665]" />
                              <span className="text-xs font-semibold text-[#162134]">
                                Click to upload JPG, PNG, or WebP (max 5 MB)
                              </span>
                            </>
                          )}
                        </button>

                        {uploadError && (
                          <p className="mt-1.5 text-xs text-red-600">{uploadError}</p>
                        )}
                      </div>
                    ) : (
                      <select
                        value={image || IMAGE_PRESETS[0].value}
                        onChange={(e) => setImage(e.target.value)}
                        className="w-full rounded-xl border border-[#B3B5B4]/70 bg-white px-3 py-2 text-sm outline-none focus:border-[#B99665]"
                      >
                        {IMAGE_PRESETS.map((img) => (
                          <option key={img.value} value={img.value}>
                            {img.label}
                          </option>
                        ))}
                      </select>
                    )}

                    {image && (
                      <div className="relative overflow-hidden rounded-lg border border-[#B3B5B4]/40 bg-[#162134]">
                        <img
                          src={image}
                          alt="Selected cover preview"
                          className="h-32 w-full object-cover"
                        />
                        <div className="flex items-center justify-between bg-[#162134]/90 px-3 py-1.5 text-[11px] text-white">
                          <span className="inline-flex items-center gap-1.5 truncate">
                            <ImagePlus className="h-3.5 w-3.5 text-[#B99665]" />
                            Cover ready
                          </span>
                          <button
                            type="button"
                            onClick={() => setImage("")}
                            className="text-[#B99665] hover:underline"
                          >
                            Clear
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#162134]">
                      Executive Summary *
                    </label>
                    <textarea
                      required
                      rows={2}
                      value={summary}
                      onChange={(e) => setSummary(e.target.value)}
                      placeholder="1-2 sentence overview shown on cards..."
                      className="mt-1 w-full rounded-xl border border-[#B3B5B4]/70 px-3.5 py-2 text-sm outline-none focus:border-[#B99665]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#162134]">
                      Full Article Body *
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={content}
                      onChange={(e) => setContent(e.target.value)}
                      placeholder="Write the full insight or update. Separate paragraphs with blank lines."
                      className="mt-1 w-full rounded-xl border border-[#B3B5B4]/70 px-3.5 py-2 text-sm outline-none focus:border-[#B99665]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting || uploadingImage}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#162134] py-3 text-sm font-semibold text-white transition-all hover:bg-[#B99665] disabled:opacity-60"
                  >
                    <Plus className="h-4 w-4" />
                    <span>{submitting ? "Publishing..." : "Publish to Knowledge Centre"}</span>
                  </button>
                </form>
              </div>

              {/* Existing Articles List with Remove Action */}
              <div className="lg:col-span-7 rounded-2xl border border-[#B3B5B4]/35 bg-white p-6 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#F3F5F4]">
                  <div className="flex items-center gap-2.5">
                    <BookOpen className="h-5 w-5 text-[#B99665]" />
                    <h2 className="font-serif-display text-xl font-semibold text-[#162134]">
                      Published Articles ({visibleArticles.length})
                    </h2>
                  </div>

                  <select
                    value={filterCat}
                    onChange={(e) => setFilterCat(e.target.value)}
                    className="rounded-full border border-[#B3B5B4]/70 bg-[#F3F5F4] px-3.5 py-1.5 text-xs font-semibold text-[#162134] outline-none"
                  >
                    <option value="All">All Categories</option>
                    {CATEGORY_OPTIONS.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                {loading ? (
                  <div className="py-16 text-center text-sm text-[#162134]/60">
                    Loading Knowledge Centre entries...
                  </div>
                ) : visibleArticles.length === 0 ? (
                  <div className="py-16 text-center text-sm text-[#162134]/60">
                    No articles in this category yet. Use the form on the left to add one.
                  </div>
                ) : (
                  <div className="mt-4 space-y-3">
                    {visibleArticles.map((article) => (
                      <div
                        key={article.id}
                        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-[#F3F5F4] bg-[#F3F5F4]/50 p-4 transition-colors hover:border-[#B99665]/50"
                      >
                        <div className="flex items-start gap-3.5">
                          <img
                            src={article.image}
                            alt={article.title}
                            className="h-16 w-20 shrink-0 rounded-lg object-cover bg-[#162134]"
                          />
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="rounded-full bg-[#162134] px-2.5 py-0.5 text-[10px] font-semibold text-[#B99665]">
                                {article.category}
                              </span>
                              <span className="text-[11px] text-[#162134]/60">
                                {article.publishedAt} • {article.tag}
                              </span>
                            </div>
                            <h3 className="mt-1 font-semibold text-sm text-[#162134]">
                              {article.title}
                            </h3>
                            <p className="mt-0.5 line-clamp-1 text-xs text-[#162134]/70">
                              {article.summary}
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleDelete(article)}
                          className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-red-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-red-700 transition-colors hover:bg-red-600 hover:text-white"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span>Remove</span>
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
