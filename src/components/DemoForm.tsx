"use client";

import { useState } from "react";

const WEBHOOK_URL = "https://n8n.srv1454795.hstgr.cloud/webhook/dental-clinic-demo";

const services = [
  "General Checkup",
  "Teeth Cleaning",
  "Teeth Whitening",
  "Emergency Visit",
  "Other",
];

export default function DemoForm() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", service: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setError("");

    try {
      const res = await fetch(WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone,
          service: form.service || "General Checkup",
        }),
      });

      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
    } catch {
      setStatus("error");
      setError("Something went wrong. Please try again.");
    }
  };

  if (status === "success") {
    return (
      <div
        className="rounded-2xl border border-green-500/30 p-8 text-center"
        style={{ background: "rgba(5,150,105,0.08)" }}
      >
        <div className="text-5xl mb-4">✅</div>
        <h3 className="text-2xl font-bold text-white mb-3">Check your inbox!</h3>
        <p className="text-slate-400 mb-8 leading-relaxed">
          Your first email arrives within 60 seconds. Over the next 30 minutes,
          you&apos;ll experience the exact follow-up sequence your patients would get.
        </p>

        {/* Timeline card */}
        <div
          className="rounded-xl border border-white/10 p-6 text-left"
          style={{ background: "rgba(255,255,255,0.04)" }}
        >
          <p className="text-white font-semibold mb-4">Here&apos;s what to expect:</p>
          <div className="space-y-3">
            {[
              { emoji: "📧", label: "Welcome email", time: "Right now" },
              { emoji: "💡", label: "Helpful dental tip", time: "In 5 minutes" },
              { emoji: "🎁", label: "Special offer", time: "In 15 minutes" },
              { emoji: "⏰", label: "Final reminder", time: "In 30 minutes" },
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between">
                <span className="text-slate-300">
                  {item.emoji} {item.label}
                </span>
                <span className="text-sm font-mono text-green-400">{item.time}</span>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs text-slate-500">
            Keep an eye on your inbox (and check spam just in case!)
          </p>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-white/10 p-8"
      style={{ background: "rgba(255,255,255,0.04)" }}
    >
      <div className="space-y-5">
        {/* Name */}
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            First Name <span className="text-red-400">*</span>
          </label>
          <input
            type="text"
            name="name"
            required
            value={form.name}
            onChange={handleChange}
            placeholder="Jane"
            className="w-full px-4 py-3 rounded-xl border border-white/10 text-white placeholder-slate-600 focus:outline-none focus:border-blue-500/60 focus:ring-1 focus:ring-blue-500/30 transition-colors"
            style={{ background: "rgba(255,255,255,0.06)" }}
          />
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Email <span className="text-red-400">*</span>
          </label>
          <input
            type="email"
            name="email"
            required
            value={form.email}
            onChange={handleChange}
            placeholder="jane@example.com"
            className="w-full px-4 py-3 rounded-xl border border-white/10 text-white placeholder-slate-600 focus:outline-none focus:border-blue-500/60 focus:ring-1 focus:ring-blue-500/30 transition-colors"
            style={{ background: "rgba(255,255,255,0.06)" }}
          />
        </div>

        {/* Phone */}
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Phone <span className="text-slate-500">(optional)</span>
          </label>
          <input
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="+1 555 000 0000"
            className="w-full px-4 py-3 rounded-xl border border-white/10 text-white placeholder-slate-600 focus:outline-none focus:border-blue-500/60 focus:ring-1 focus:ring-blue-500/30 transition-colors"
            style={{ background: "rgba(255,255,255,0.06)" }}
          />
        </div>

        {/* Service */}
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Service Interested In
          </label>
          <select
            name="service"
            value={form.service}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-white/10 text-white focus:outline-none focus:border-blue-500/60 focus:ring-1 focus:ring-blue-500/30 transition-colors appearance-none cursor-pointer"
            style={{ background: "rgba(255,255,255,0.06)" }}
          >
            <option value="" style={{ background: "#0d1a2e" }}>Select a service...</option>
            {services.map((s) => (
              <option key={s} value={s} style={{ background: "#0d1a2e" }}>{s}</option>
            ))}
          </select>
        </div>

        {error && (
          <p className="text-red-400 text-sm">{error}</p>
        )}

        <button
          type="submit"
          disabled={status === "loading"}
          className="w-full py-4 rounded-xl font-semibold text-white text-lg transition-all duration-200 hover:scale-[1.02] hover:shadow-2xl disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100"
          style={{ background: "linear-gradient(135deg, #2563eb, #1d4ed8)", boxShadow: "0 0 30px rgba(37,99,235,0.3)" }}
        >
          {status === "loading" ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Sending...
            </span>
          ) : (
            "Start the Demo Sequence →"
          )}
        </button>

        <p className="text-center text-xs text-slate-600">
          You&apos;ll receive real emails demonstrating the automated follow-up system. Unsubscribe anytime.
        </p>
      </div>
    </form>
  );
}
