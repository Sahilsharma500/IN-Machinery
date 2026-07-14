import React from "react";
import { notFound } from "next/navigation";
import { getArticlesByCategory, getCategoryBySlug, CATEGORIES } from "@/lib/articles";
import ArticleCard from "@/components/ArticleCard";
import RuledLine from "@/components/RuledLine";
import AdBanner from "@/components/AdBanner";
import type { Metadata } from "next";

interface CategoryPageProps {
  params: Promise<{
    category: string;
  }>;
}

// SSG static routes generator
export async function generateStaticParams() {
  return CATEGORIES.map((cat) => ({
    category: cat.slug,
  }));
}

// Dynamic SEO metadata generator
export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const catInfo = getCategoryBySlug(resolvedParams.category);
  
  if (!catInfo) {
    return {
      title: "Category Not Found",
    };
  }

  return {
    title: catInfo.name,
    description: catInfo.description,
    openGraph: {
      title: `${catInfo.name} | Bharat Machinist`,
      description: catInfo.description,
    },
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const resolvedParams = await params;
  const { category } = resolvedParams;
  
  const catInfo = getCategoryBySlug(category);
  if (!catInfo) {
    notFound();
  }

  const categoryArticles = getArticlesByCategory(catInfo.slug);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Category Header */}
      <div className="text-left mb-6">
        <div className="inline-flex items-center gap-2 px-2.5 py-1 border border-brand-copper/30 bg-bg-warm mb-3">
          <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-brand-copper font-bold">
            ARCHIVE // INDEX_REF: BM_CAT_{category.toUpperCase().replace('-', '_')}
          </span>
        </div>
        <h1 className="font-serif text-3xl md:text-5xl font-bold text-brand-blue tracking-tight mb-2">
          {catInfo.name}
        </h1>
        <p className="text-sm text-brand-blue/70 max-w-3xl leading-relaxed">
          {catInfo.description}
        </p>
      </div>

      <RuledLine label="FILTERED ARCHIVE LIST" />

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 my-8">
        
        {/* Articles List Column */}
        <div className="lg:col-span-8 flex flex-col gap-8">
          {categoryArticles.length > 0 ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {categoryArticles.map((article) => (
                  <ArticleCard key={article.slug} article={article} />
                ))}
              </div>
              
              {/* Pagination UI */}
              <div className="border-t border-tech-gray pt-6 mt-6 flex justify-between items-center font-mono text-xs">
                <span className="text-brand-blue/50">SHOWING 1-{categoryArticles.length} OF {categoryArticles.length} DISPATCHES</span>
                <div className="flex gap-1">
                  <button className="px-3 py-1.5 border border-tech-gray bg-white text-brand-blue/40 cursor-not-allowed" disabled>
                    &lt; PREV
                  </button>
                  <button className="px-3 py-1.5 border border-brand-blue bg-brand-blue text-white">
                    1
                  </button>
                  <button className="px-3 py-1.5 border border-tech-gray bg-white text-brand-blue/40 cursor-not-allowed" disabled>
                    NEXT &gt;
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="border border-dashed border-tech-gray py-24 text-center text-sm font-mono text-brand-blue/50">
              LOG: NO_DISPATCHES_FOUND_IN_NODE: {category.toUpperCase()}
            </div>
          )}
        </div>

        {/* Sidebar Column */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          {/* Ad banner spot */}
          <AdBanner type="sidebar" />
          
          {/* Sector Stats Panel */}
          <div className="border border-tech-gray bg-white p-5 text-left tech-border-corner tech-border-corner-tl tech-border-corner-tr tech-border-corner-bl tech-border-corner-br">
            <h4 className="font-mono text-xs font-bold text-brand-copper uppercase tracking-wider border-b border-tech-gray pb-2 mb-3">
              Sector Specifications
            </h4>
            <div className="flex flex-col gap-2 font-mono text-xs text-brand-blue/70">
              <div className="flex justify-between border-b border-dashed border-tech-gray pb-1">
                <span>TOTAL DISPATCHES</span>
                <span className="font-semibold text-brand-blue">{categoryArticles.length}</span>
              </div>
              <div className="flex justify-between border-b border-dashed border-tech-gray pb-1">
                <span>REGIONAL HUBS</span>
                <span className="font-semibold text-brand-blue">
                  {category === "cnc-machining" ? "Chennai, Faridabad" : 
                   category === "pcb-electronics" ? "Noida, Bengaluru" :
                   category === "automation" ? "Pune, Ludhiana" : "Coimbatore, Rajkot"}
                </span>
              </div>
              <div className="flex justify-between pb-1">
                <span>STATUS_CODE</span>
                <span className="font-semibold text-emerald-600">SYS_OK_200</span>
              </div>
            </div>
          </div>
        </div>

      </div>

      <AdBanner type="leaderboard" className="mt-8" />
    </div>
  );
}
