import React from "react";
import RuledLine from "@/components/RuledLine";
import AdBanner from "@/components/AdBanner";
import { Shield, PenTool, CheckCircle, Globe } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Our Mission",
  description: "Learn about Bharat Machinist's editorial standards, independent reporting structure, and commitment to documenting Indian manufacturing breakthroughs.",
};

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 text-left">
      
      {/* Editorial Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-2.5 py-1 border border-brand-copper/30 bg-bg-warm mb-3">
          <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-brand-copper font-bold">
            MISSION STATEMENT // INDEX_REF: BM_ABOUT
          </span>
        </div>
        <h1 className="font-serif text-3xl md:text-5xl font-bold text-brand-blue tracking-tight mb-4">
          Independent Industrial Journalism
        </h1>
        <p className="font-mono text-xs uppercase tracking-wider text-brand-blue/50">
          DOCUMENTING THE MADE IN INDIA INDUSTRIAL AGE
        </p>
      </div>

      <RuledLine label="EDITORIAL MISSION" />

      {/* Main Body */}
      <div className="prose mx-auto">
        <p className="text-lg text-brand-blue/80 leading-relaxed mb-6 font-serif italic">
          "Bharat Machinist was founded on a simple premise: the engineers, foundrymen, CAM programmers, and systems integrators driving India's manufacturing renaissance deserve credible, technical, and deep-dive trade journalism."
        </p>
        
        <p className="mb-6">
          We reject the modern clickbait model. We do not write generic blog posts about "what is a CNC machine." Instead, we write for the engineering veteran in Coimbatore, the SMT shop floor manager in Noida, and the automotive systems integrator in Pune. Our focus is on volumetric tolerances, real-time networking speeds, metallurgic microstructures, and raw engineering metrics.
        </p>

        <h3 className="font-serif text-xl font-bold text-brand-blue mt-8 mb-4">Our Core Pillars</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
          <div className="p-5 border border-tech-gray bg-white relative">
            <div className="absolute top-3 right-3 text-brand-copper/30">
              <Shield className="w-6 h-6" />
            </div>
            <h4 className="font-serif font-bold text-base text-brand-blue mb-2">100% Independent</h4>
            <p className="text-xs text-brand-blue/70 leading-relaxed">
              We are not owned by any machine tool manufacturer or industrial conglomerate. Our reporting on machinery performance, software integrations, and foundry outputs is strictly objective.
            </p>
          </div>

          <div className="p-5 border border-tech-gray bg-white relative">
            <div className="absolute top-3 right-3 text-brand-copper/30">
              <PenTool className="w-6 h-6" />
            </div>
            <h4 className="font-serif font-bold text-base text-brand-blue mb-2">Engineering First</h4>
            <p className="text-xs text-brand-blue/70 leading-relaxed">
              Every article we publish is either written or reviewed by an engineer. If we write about toolpaths, we explain the constant tool engagement angle and radial chips thinning in detail.
            </p>
          </div>

          <div className="p-5 border border-tech-gray bg-white relative">
            <div className="absolute top-3 right-3 text-brand-copper/30">
              <CheckCircle className="w-6 h-6" />
            </div>
            <h4 className="font-serif font-bold text-base text-brand-blue mb-2">Cluster-Based Focus</h4>
            <p className="text-xs text-brand-blue/70 leading-relaxed">
              We cover regional manufacturing hubs. Our reporters visit the foundries in Rajkot, the lathe shops in Ludhiana, the SMT lines in Chennai, and the automation corridors of Pune.
            </p>
          </div>

          <div className="p-5 border border-tech-gray bg-white relative">
            <div className="absolute top-3 right-3 text-brand-copper/30">
              <Globe className="w-6 h-6" />
            </div>
            <h4 className="font-serif font-bold text-base text-brand-blue mb-2">The Indigenization Push</h4>
            <p className="text-xs text-brand-blue/70 leading-relaxed">
              We catalog India’s push for hardware self-reliance. We cover OSAT facility setups, spindle manufacturing localization, and domestic casting breakthroughs.
            </p>
          </div>
        </div>

        <h3 className="font-serif text-xl font-bold text-brand-blue mt-8 mb-4">Our Publication Metrics</h3>
        <p className="mb-4">
          To maintain transparency, we publish our operations roadmap:
        </p>

        <table className="w-full border-collapse border border-tech-gray my-6 text-sm">
          <thead>
            <tr className="bg-bg-warm">
              <th className="border border-tech-gray p-2 text-left font-mono text-xs font-bold text-brand-blue">Target Area</th>
              <th className="border border-tech-gray p-2 text-left font-mono text-xs font-bold text-brand-blue">Current Status</th>
              <th className="border border-tech-gray p-2 text-left font-mono text-xs font-bold text-brand-blue">Q4 Goal</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border border-tech-gray p-2">Monthly Active Readership</td>
              <td className="border border-tech-gray p-2 font-mono">15,000 Engineers</td>
              <td className="border border-tech-gray p-2 font-mono">45,000 Engineers</td>
            </tr>
            <tr>
              <td className="border border-tech-gray p-2">Technical Contributors List</td>
              <td className="border border-tech-gray p-2 font-mono">24 Industry Advisors</td>
              <td className="border border-tech-gray p-2 font-mono">60 Industry Advisors</td>
            </tr>
            <tr>
              <td className="border border-tech-gray p-2">Regional Chapters Tracked</td>
              <td className="border border-tech-gray p-2 font-mono">4 Major Clusters</td>
              <td className="border border-tech-gray p-2 font-mono">8 Major Clusters</td>
            </tr>
          </tbody>
        </table>
      </div>

      <AdBanner type="leaderboard" className="mt-12" />
      
    </div>
  );
}
