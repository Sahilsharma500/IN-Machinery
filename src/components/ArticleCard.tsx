import Link from "next/link";
import Image from "next/image";
import { Article } from "@/lib/types";
import { Clock, Calendar } from "lucide-react";
import { getCategoryBySlug } from "@/lib/constants";

interface ArticleCardProps {
  article: Article;
  featured?: boolean;
}

export default function ArticleCard({ article, featured = false }: ArticleCardProps) {
  const category = getCategoryBySlug(article.category);

  if (featured) {
    return (
      <article className="group relative grid grid-cols-1 lg:grid-cols-12 gap-6 p-4 border border-tech-gray bg-white tech-border-corner tech-border-corner-tl tech-border-corner-tr tech-border-corner-bl tech-border-corner-br hover:shadow-md transition-shadow">
        {/* Cover Image */}
        <div className="lg:col-span-7 relative aspect-16/10 w-full overflow-hidden bg-brand-blue border border-tech-gray">
          <Image
            src={article.coverImage}
            alt={article.title}
            fill
            sizes="(max-width: 1024px) 100vw, 55vw"
            priority
            className="object-cover object-center group-hover:scale-103 transition-transform duration-500 ease-out"
            unoptimized // Allow custom SVGs to render sharp and without layout shifts
          />
          {/* Category overlay */}
          <div className="absolute top-3 left-3 bg-brand-blue/95 border border-brand-copper/50 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-brand-copper font-bold z-10">
            {category?.name || article.category}
          </div>
        </div>

        {/* Content */}
        <div className="lg:col-span-5 flex flex-col justify-between py-2">
          <div>
            {/* Meta */}
            <div className="flex flex-wrap items-center gap-4 font-mono text-[10px] text-brand-blue/60 mb-2">
              <span className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-brand-copper/80" />
                {article.date}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-brand-copper/80" />
                {article.readTime}
              </span>
            </div>

            {/* Headline */}
            <h3 className="font-serif font-bold text-xl md:text-2xl lg:text-3xl text-brand-blue group-hover:text-brand-copper transition-colors leading-tight mb-3">
              <Link href={`/articles/${article.slug}`}>
                {article.title}
              </Link>
            </h3>

            {/* Excerpt */}
            <p className="text-sm text-brand-blue/70 mb-4 line-clamp-3 leading-relaxed">
              {article.excerpt}
            </p>
          </div>

          {/* Author info */}
          <div className="flex items-center gap-3 pt-4 border-t border-dashed border-tech-gray">
            <div className="relative w-8 h-8 rounded-full overflow-hidden flex-shrink-0 border border-brand-blue/20">
              <Image
                src={article.authorImage}
                alt={article.author}
                fill
                sizes="32px"
                className="object-cover"
                unoptimized
              />
            </div>
            <div className="text-left leading-tight">
              <p className="font-mono text-xs font-semibold text-brand-blue">{article.author}</p>
              <p className="text-[10px] text-brand-blue/60 font-medium">{article.authorRole}</p>
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex flex-col justify-between h-full p-4 border border-tech-gray bg-white tech-border-corner tech-border-corner-tl tech-border-corner-tr tech-border-corner-bl tech-border-corner-br hover:shadow-md transition-shadow">
      <div>
        {/* Cover Image */}
        <div className="relative aspect-16/10 w-full overflow-hidden bg-brand-blue border border-tech-gray mb-4">
          <Image
            src={article.coverImage}
            alt={article.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 30vw"
            className="object-cover object-center group-hover:scale-103 transition-transform duration-500 ease-out"
            unoptimized
          />
          {/* Category pill */}
          <div className="absolute top-2.5 left-2.5 bg-brand-blue/95 border border-brand-copper/50 px-2 py-0.5 font-mono text-[8px] uppercase tracking-wider text-brand-copper font-bold z-10">
            {category?.name || article.category}
          </div>
        </div>

        {/* Meta */}
        <div className="flex items-center gap-4 font-mono text-[9px] text-brand-blue/60 mb-2">
          <span className="flex items-center gap-1">
            <Calendar className="w-3 h-3 text-brand-copper/80" />
            {article.date}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3 text-brand-copper/80" />
            {article.readTime}
          </span>
        </div>

        {/* Headline */}
        <h3 className="font-serif font-bold text-lg text-brand-blue group-hover:text-brand-copper transition-colors leading-snug mb-2 line-clamp-2">
          <Link href={`/articles/${article.slug}`}>
            {article.title}
          </Link>
        </h3>

        {/* Excerpt */}
        <p className="text-xs text-brand-blue/70 mb-4 line-clamp-3 leading-relaxed">
          {article.excerpt}
        </p>
      </div>

      {/* Author info */}
      <div className="flex items-center gap-2.5 pt-3 border-t border-dashed border-tech-gray">
        <div className="relative w-7 h-7 rounded-full overflow-hidden flex-shrink-0 border border-brand-blue/20">
          <Image
            src={article.authorImage}
            alt={article.author}
            fill
            sizes="28px"
            className="object-cover"
            unoptimized
          />
        </div>
        <div className="text-left leading-none">
          <p className="font-mono text-[11px] font-semibold text-brand-blue">{article.author}</p>
          <p className="text-[9px] text-brand-blue/50 mt-0.5 font-medium">{article.authorRole}</p>
        </div>
      </div>
    </article>
  );
}
