import React from "react";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getArticleBySlug, getArticles, getLatestArticles, getCategoryBySlug } from "@/lib/articles";
import ArticleCard from "@/components/ArticleCard";
import RuledLine from "@/components/RuledLine";
import AdBanner from "@/components/AdBanner";
import { Calendar, Clock, ChevronLeft, Share2, MessageSquare } from "lucide-react";
import type { Metadata } from "next";

interface ArticlePageProps {
  params: Promise<{
    slug: string;
  }>;
}

// SSG static routes generator
export async function generateStaticParams() {
  const articles = getArticles();
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

// Dynamic SEO metadata generator
export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const article = getArticleBySlug(resolvedParams.slug);

  if (!article) {
    return {
      title: "Article Not Found",
    };
  }

  return {
    title: article.title,
    description: article.excerpt,
    keywords: article.tags,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: "article",
      publishedTime: article.date,
      authors: [article.author],
      tags: article.tags,
      images: [
        {
          url: `https://bharatmachinist.com${article.coverImage}`,
          alt: article.title,
        },
      ],
    },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const resolvedParams = await params;
  const { slug } = resolvedParams;
  
  const article = getArticleBySlug(slug);
  if (!article) {
    notFound();
  }

  const category = getCategoryBySlug(article.category);
  
  // Find related articles (same category, excluding current)
  const allRelated = getArticles()
    .filter((art) => art.category === article.category && art.slug !== slug)
    .slice(0, 2);
    
  // If not enough related in same category, pad with latest dispatches
  const related = allRelated.length >= 2 
    ? allRelated 
    : [...allRelated, ...getLatestArticles(3, [slug, ...allRelated.map((a) => a.slug)])].slice(0, 2);

  return (
    <article className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-left">
      
      {/* Back button and Category pill */}
      <div className="flex items-center justify-between mb-6">
        <Link
          href={`/${article.category}`}
          className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-brand-blue/60 hover:text-brand-copper transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          BACK TO {category?.name.toUpperCase()}
        </Link>
        
        <span className="font-mono text-[9px] text-brand-blue/40 font-semibold">
          REF_ID: BM_NODE_{article.slug.toUpperCase().replace(/-/g, '_')}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Main Article Content (Left) */}
        <div className="lg:col-span-8">
          
          {/* Article Header */}
          <header className="mb-6">
            <Link 
              href={`/${article.category}`}
              className="inline-block bg-brand-copper/10 border border-brand-copper/30 text-brand-copper font-mono text-[10px] uppercase tracking-wider px-2.5 py-0.5 mb-3 font-semibold"
            >
              {category?.name || article.category}
            </Link>
            
            <h1 className="font-serif font-black text-2xl sm:text-4xl md:text-5xl text-brand-blue tracking-tight leading-tight mb-4">
              {article.title}
            </h1>
            
            <p className="text-base text-brand-blue/70 mb-6 leading-relaxed">
              {article.excerpt}
            </p>

            {/* Author Bylines and Meta */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-4 border-y border-tech-gray">
              
              {/* Author Card */}
              <div className="flex items-center gap-3">
                <div className="relative w-10 h-10 rounded-full overflow-hidden flex-shrink-0 border border-brand-blue/20">
                  <Image
                    src={article.authorImage}
                    alt={article.author}
                    fill
                    sizes="40px"
                    className="object-cover"
                    unoptimized
                  />
                </div>
                <div className="text-left leading-tight">
                  <p className="font-mono text-sm font-semibold text-brand-blue">{article.author}</p>
                  <p className="text-xs text-brand-blue/60 font-medium">{article.authorRole}</p>
                </div>
              </div>

              {/* Meta Date & Read Time */}
              <div className="flex items-center gap-4 font-mono text-xs text-brand-blue/50">
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-brand-copper" />
                  {article.date}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-brand-copper" />
                  {article.readTime}
                </span>
              </div>

            </div>
          </header>

          {/* Hero Banner image with CAD corners */}
          <div className="relative aspect-16/9 w-full overflow-hidden bg-brand-blue border border-tech-gray my-6 tech-border-corner tech-border-corner-tl tech-border-corner-tr tech-border-corner-bl tech-border-corner-br">
            <Image
              src={article.coverImage}
              alt={article.title}
              fill
              sizes="(max-width: 1024px) 100vw, 750px"
              priority
              className="object-cover object-center"
              unoptimized
            />
          </div>

          {/* Rendered MDX Content Body */}
          <div className="prose mx-auto my-8">
            <MDXRemote source={article.content} />
          </div>

          {/* Inline In-Article Sponsor space */}
          <AdBanner type="in-article" className="my-10" />

          {/* Social Share UI Panel */}
          <div className="border border-tech-gray bg-white p-4 my-8 flex items-center justify-between font-mono text-xs text-brand-blue/70">
            <span className="flex items-center gap-1.5 font-bold">
              <Share2 className="w-4 h-4 text-brand-copper" />
              SHARE INTEL
            </span>
            <div className="flex gap-2">
              <button className="flex items-center gap-1.5 px-3 py-1.5 border border-tech-gray hover:border-brand-copper hover:text-brand-copper bg-bg-warm transition-colors text-brand-blue font-mono text-[11px] font-bold">
                <svg className="w-3.5 h-3.5 fill-current text-brand-copper" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
                Twitter
              </button>
              <button className="flex items-center gap-1.5 px-3 py-1.5 border border-tech-gray hover:border-brand-copper hover:text-brand-copper bg-bg-warm transition-colors text-brand-blue font-mono text-[11px] font-bold">
                <svg className="w-3.5 h-3.5 fill-current text-brand-copper" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
                LinkedIn
              </button>
              <button className="flex items-center gap-1.5 px-3 py-1.5 border border-tech-gray hover:border-brand-copper hover:text-brand-copper bg-bg-warm transition-colors text-brand-blue font-mono text-[11px] font-bold">
                <MessageSquare className="w-3.5 h-3.5 text-brand-copper" />
                WhatsApp
              </button>
            </div>
          </div>

        </div>

        {/* Sidebar (Right) */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <AdBanner type="sidebar" />

          {/* Metadata Specs Box */}
          <div className="border border-tech-gray bg-white p-5 text-left tech-border-corner tech-border-corner-tl tech-border-corner-tr tech-border-corner-bl tech-border-corner-br">
            <h4 className="font-mono text-xs font-bold text-brand-copper uppercase tracking-wider border-b border-tech-gray pb-2 mb-3">
              Document Specs
            </h4>
            <div className="flex flex-col gap-2.5 font-mono text-[11px] text-brand-blue/70">
              <div className="flex justify-between border-b border-dashed border-tech-gray pb-1">
                <span>AUTHOR ENTITY</span>
                <span className="font-semibold text-brand-blue">{article.author}</span>
              </div>
              <div className="flex justify-between border-b border-dashed border-tech-gray pb-1">
                <span>SECTOR NODE</span>
                <span className="font-semibold text-brand-blue">{category?.name}</span>
              </div>
              <div className="flex justify-between border-b border-dashed border-tech-gray pb-1">
                <span>COMPILED_AT</span>
                <span className="font-semibold text-brand-blue">{article.date}</span>
              </div>
              <div>
                <span className="block mb-1.5">DOCUMENT_TAGS:</span>
                <div className="flex flex-wrap gap-1.5">
                  {article.tags.map((tag) => (
                    <span 
                      key={tag}
                      className="bg-bg-warm border border-tech-gray text-[9px] px-2 py-0.5 text-brand-blue/80 font-bold"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>

      <RuledLine label="RELATED INDUSTRIAL DISPATCHES" />

      {/* ================= RELATED ARTICLES SECTION ================= */}
      <section className="mb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {related.map((art) => (
            <ArticleCard key={art.slug} article={art} />
          ))}
        </div>
      </section>

    </article>
  );
}
