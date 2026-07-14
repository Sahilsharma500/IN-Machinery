"use client";

import React, { useState } from "react";
import { Article, CategorySlug } from "@/lib/types";
import ArticleCard from "./ArticleCard";
import { CATEGORIES } from "@/lib/constants";
import { ArrowRight, Cpu, Settings, Disc, Shield } from "lucide-react";
import Link from "next/link";

interface SectorSpotlightProps {
  articles: Article[];
}

export default function SectorSpotlight({ articles }: SectorSpotlightProps) {
  const [activeTab, setActiveTab] = useState<CategorySlug>("cnc-machining");

  // Get matching category description
  const activeCategory = CATEGORIES.find((cat) => cat.slug === activeTab);

  // Filter articles by active tab category
  const filteredArticles = articles
    .filter((article) => article.category === activeTab)
    .slice(0, 3); // Display top 3 latest in this category

  // Helper icons for categories
  const getCategoryIcon = (slug: CategorySlug) => {
    switch (slug) {
      case "cnc-machining":
        return <Settings className="w-4 h-4" />;
      case "pcb-electronics":
        return <Cpu className="w-4 h-4" />;
      case "automation":
        return <Disc className="w-4 h-4" />;
      case "made-in-india":
        return <Shield className="w-4 h-4" />;
      default:
        return <Settings className="w-4 h-4" />;
    }
  };

  return (
    <div className="w-full">
      {/* Category Tabs Container */}
      <div className="border border-tech-gray bg-white p-2 mb-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-1">
          {CATEGORIES.map((category) => {
            const isActive = activeTab === category.slug;
            return (
              <button
                key={category.slug}
                onClick={() => setActiveTab(category.slug)}
                className={`flex items-center justify-center gap-2 py-3 px-4 text-xs font-mono font-bold uppercase tracking-wider transition-all border ${
                  isActive
                    ? "bg-brand-blue text-brand-copper border-brand-blue"
                    : "bg-transparent text-brand-blue/70 border-transparent hover:bg-bg-warm hover:text-brand-blue"
                }`}
              >
                {getCategoryIcon(category.slug)}
                {category.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Tab Info Box */}
      <div className="border border-tech-gray border-t-0 bg-transparent py-4 px-6 mb-8 text-left relative">
        {/* Fine left colored accent line */}
        <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-brand-copper"></div>
        <p className="font-mono text-[10px] text-brand-copper uppercase tracking-widest font-semibold mb-1">
          SECTOR SPOTLIGHT // SCOPE_LOG
        </p>
        <h4 className="font-serif text-lg font-bold text-brand-blue mb-1">
          {activeCategory?.name}
        </h4>
        <p className="text-xs text-brand-blue/70 max-w-3xl leading-relaxed">
          {activeCategory?.description}
        </p>
      </div>

      {/* Articles Grid */}
      {filteredArticles.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredArticles.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      ) : (
        <div className="border border-dashed border-tech-gray py-12 text-center text-sm font-mono text-brand-blue/50">
          DATA_LOG: NO_ARTICLES_REGISTERED_FOR_CATEGORY: {activeTab.toUpperCase()}
        </div>
      )}

      {/* View All CTA */}
      <div className="mt-8 flex justify-end">
        <Link
          href={`/${activeTab}`}
          className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-brand-blue hover:text-brand-copper transition-colors py-2.5 px-5 border border-tech-gray hover:border-brand-copper bg-white"
        >
          Explore All {activeCategory?.name} Articles
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
