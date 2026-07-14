"use client";

import React, { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
    setEmail("");
  };

  return (
    <section className="relative overflow-hidden bg-brand-blue text-white py-12 px-6 md:px-12 my-12 border border-brand-copper/30 tech-dot-grid">
      {/* Decorative Corner Ticks */}
      <div className="absolute top-3 left-3 w-3 h-3 border-t border-l border-brand-copper/60"></div>
      <div className="absolute top-3 right-3 w-3 h-3 border-t border-r border-brand-copper/60"></div>
      <div className="absolute bottom-3 left-3 w-3 h-3 border-b border-l border-brand-copper/60"></div>
      <div className="absolute bottom-3 right-3 w-3 h-3 border-b border-r border-brand-copper/60"></div>

      <div className="max-w-3xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 relative z-10">
        <div className="flex-1 text-left">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 border border-brand-copper/40 bg-brand-blue/90 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-copper animate-pulse"></span>
            <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-brand-copper font-bold">
              SUBSCRIPTION INTERFACE // BM_NEWS_v1.0
            </span>
          </div>
          <h3 className="font-serif text-2xl md:text-3xl font-bold tracking-tight text-white mb-2">
            Get the Engineering Intelligence
          </h3>
          <p className="text-sm text-gray-300 max-w-md">
            Technical analysis, industrial clusters reporting, and policy updates sent directly to your inbox. No clickbait, just manufacturing insights.
          </p>
        </div>

        <div className="w-full md:w-auto flex-1 max-w-md">
          {submitted ? (
            <div className="flex items-center gap-3 p-4 border border-emerald-500/30 bg-emerald-950/20 text-emerald-300 rounded-xs">
              <CheckCircle2 className="w-5 h-5 flex-shrink-0 text-emerald-400" />
              <div className="text-left">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider">
                  Registration Successful
                </p>
                <p className="text-xs text-emerald-300/80">
                  Welcome to Bharat Machinist. Your inbox node is registered.
                </p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2.5">
              <div className="relative flex-grow">
                <input
                  type="email"
                  required
                  placeholder="Enter engineering email address..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-brand-blue/70 border border-brand-copper/30 text-white placeholder-gray-400 px-4 py-3 text-sm focus:outline-none focus:border-brand-copper focus:ring-1 focus:ring-brand-copper transition-all font-mono"
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2 text-[8px] font-mono text-brand-copper/50">
                  INPUT_MAIL
                </div>
              </div>
              <button
                type="submit"
                className="bg-brand-copper hover:bg-brand-copper/90 text-brand-blue font-mono font-bold text-xs uppercase tracking-wider py-3 px-6 transition-colors flex items-center justify-center gap-2 border border-brand-copper hover:border-white"
              >
                Subscribe
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
