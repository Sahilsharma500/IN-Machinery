"use client";

import React, { useState } from "react";
import RuledLine from "@/components/RuledLine";
import AdBanner from "@/components/AdBanner";
import { Mail, Phone, MapPin, Send, CheckCircle2 } from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    inquiryType: "editorial",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({
      name: "",
      email: "",
      company: "",
      inquiryType: "editorial",
      message: "",
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 text-left">
      
      {/* Page Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-2.5 py-1 border border-brand-copper/30 bg-bg-warm mb-3">
          <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-brand-copper font-bold">
            COMMUNICATION INTERFACE // INDEX_REF: BM_CONTACT
          </span>
        </div>
        <h1 className="font-serif text-3xl md:text-5xl font-bold text-brand-blue tracking-tight mb-4">
          Contact the Editors
        </h1>
        <p className="font-mono text-xs uppercase tracking-wider text-brand-blue/50">
          SUBMIT PRESS RELEASES, TECHNICAL PAPERS, AND SPONSOR INQUIRIES
        </p>
      </div>

      <RuledLine label="CONTACT GATEWAY" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
        {/* Contact Info (Left Column) */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <div className="p-6 border border-tech-gray bg-white tech-border-corner tech-border-corner-tl tech-border-corner-tr tech-border-corner-bl tech-border-corner-br">
            <h3 className="font-serif font-bold text-lg text-brand-blue border-b border-tech-gray pb-2 mb-4">
              Office HQ (Coimbatore)
            </h3>
            
            <div className="flex flex-col gap-5">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-copper mt-0.5 flex-shrink-0" />
                <div className="text-sm text-brand-blue/80 leading-relaxed">
                  <p className="font-semibold">Bharat Machinist Media Group</p>
                  <p>12, Avinashi Road, CODISSIA Trade Center Cluster,</p>
                  <p>Coimbatore, Tamil Nadu - 641014</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-brand-copper flex-shrink-0" />
                <span className="text-sm font-mono text-brand-blue/80">+91 (422) 555-8941</span>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-brand-copper flex-shrink-0" />
                <span className="text-sm font-mono text-brand-blue/80">editor@bharatmachinist.com</span>
              </div>
            </div>
          </div>

          <div id="specs" className="p-6 border border-tech-gray bg-white tech-border-corner tech-border-corner-tl tech-border-corner-tr tech-border-corner-bl tech-border-corner-br">
            <h3 className="font-serif font-bold text-lg text-brand-blue border-b border-tech-gray pb-2 mb-4">
              Sponsor Banner Specs
            </h3>
            <p className="text-xs text-brand-blue/70 leading-relaxed mb-3">
              We offer standard IAB banner spaces matching trade layouts:
            </p>
            <ul className="text-xs font-mono flex flex-col gap-2 text-brand-blue/80">
              <li>• Header Leaderboard: 728 x 90 px</li>
              <li>• Sidebar Box: 300 x 250 px</li>
              <li>• Inline Banner: 600 x 120 px</li>
              <li>• Supported format: SVG, PNG</li>
            </ul>
            <p className="text-[10px] text-brand-copper/80 mt-4 font-semibold">
              *All sponsor graphics are loaded directly via SSG.
            </p>
          </div>
        </div>

        {/* Contact Form (Right Column) */}
        <div className="lg:col-span-8">
          <div className="p-6 border border-tech-gray bg-white tech-border-corner tech-border-corner-tl tech-border-corner-tr tech-border-corner-bl tech-border-corner-br">
            <h3 className="font-serif font-bold text-xl text-brand-blue border-b border-tech-gray pb-2 mb-6">
              Inquiry Form
            </h3>

            {submitted ? (
              <div className="flex items-start gap-4 p-5 border border-emerald-500/30 bg-emerald-50 text-emerald-800 my-4">
                <CheckCircle2 className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-0.5" />
                <div className="text-left">
                  <h4 className="font-mono text-sm font-bold uppercase tracking-wider text-emerald-800">
                    TRANSMISSION SUCCESSFUL
                  </h4>
                  <p className="text-xs text-emerald-700 mt-1">
                    Your inquiry has been cataloged under code <strong>BM_INQ_{Math.floor(Math.random() * 90000) + 10000}</strong>. Our editorial team will review and reply within 48 operational hours.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="name" className="font-mono text-xs font-bold text-brand-blue/80">
                      FULL NAME *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Anand Mahindra"
                      className="bg-bg-warm/50 border border-tech-gray px-4 py-2.5 text-sm focus:outline-none focus:border-brand-copper focus:ring-1 focus:ring-brand-copper font-mono"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="email" className="font-mono text-xs font-bold text-brand-blue/80">
                      BUSINESS EMAIL *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. anand@mahindra.com"
                      className="bg-bg-warm/50 border border-tech-gray px-4 py-2.5 text-sm focus:outline-none focus:border-brand-copper focus:ring-1 focus:ring-brand-copper font-mono"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="company" className="font-mono text-xs font-bold text-brand-blue/80">
                      COMPANY NAME
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="e.g. Mahindra Advanced Tech"
                      className="bg-bg-warm/50 border border-tech-gray px-4 py-2.5 text-sm focus:outline-none focus:border-brand-copper focus:ring-1 focus:ring-brand-copper font-mono"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="inquiryType" className="font-mono text-xs font-bold text-brand-blue/80">
                      INQUIRY GATEWAY *
                    </label>
                    <select
                      id="inquiryType"
                      name="inquiryType"
                      value={formData.inquiryType}
                      onChange={handleChange}
                      className="bg-bg-warm/50 border border-tech-gray px-4 py-2.5 text-sm focus:outline-none focus:border-brand-copper focus:ring-1 focus:ring-brand-copper font-mono"
                    >
                      <option value="editorial">Editorial / Press Release Submission</option>
                      <option value="technical">Technical Paper Submission</option>
                      <option value="sponsor">Sponsor / Advertising Inquiry</option>
                      <option value="general">General Office Inquiry</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="message" className="font-mono text-xs font-bold text-brand-blue/80">
                    MESSAGE / INQUIRY BODY *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Enter detailed inquiry text..."
                    className="bg-bg-warm/50 border border-tech-gray px-4 py-2.5 text-sm focus:outline-none focus:border-brand-copper focus:ring-1 focus:ring-brand-copper font-mono resize-y"
                  />
                </div>

                <div className="flex justify-end pt-2">
                  <button
                    type="submit"
                    className="bg-brand-copper hover:bg-brand-copper/90 text-brand-blue font-mono font-bold text-xs uppercase tracking-wider py-3 px-8 transition-colors flex items-center gap-2 border border-brand-copper hover:border-brand-blue"
                  >
                    Transmit Inquiry
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>

      <AdBanner type="leaderboard" />
      
    </div>
  );
}
