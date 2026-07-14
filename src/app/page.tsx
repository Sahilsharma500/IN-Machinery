import { getArticles, getFeaturedArticles, getLatestArticles } from "@/lib/articles";
import ArticleCard from "@/components/ArticleCard";
import SectorSpotlight from "@/components/SectorSpotlight";
import AdBanner from "@/components/AdBanner";
import NewsletterForm from "@/components/NewsletterForm";
import RuledLine from "@/components/RuledLine";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Calendar, MapPin, Quote, ExternalLink } from "lucide-react";
import { IndustrialEvent } from "@/lib/types";

// Static data for Industry Voices
const INDUSTRY_VOICES = [
  {
    name: "Rajesh Patel",
    company: "Saurashtra Foundry Association",
    role: "President",
    quote: "Indian foundries are no longer about just sand and raw coal. We are delivering casting columns with advanced microstructures that match European engineering tolerances.",
    image: "/images/authors/rajesh.svg"
  },
  {
    name: "Kavitha Rao",
    company: "Indus Microsystems",
    role: "Director of Microelectronics",
    quote: "Backend packaging (OSAT) is the crucial link in our silicon supply chain. By assembling advanced FC-BGA modules in Bengaluru, we secure complete hardware independence.",
    image: "/images/authors/kavitha.svg"
  },
  {
    name: "K. Srinivasan",
    company: "Apex Precision Machinery",
    role: "Chief Engineer",
    quote: "Thermal drift was the traditional hurdle for Indian CNC builders. Our liquid-cooled 12,000 RPM spindles have brought deflection down to under 3 microns over constant shifts.",
    image: "/images/authors/rakesh.svg"
  }
];

// Static data for Events & Expos
const EVENTS_DATA: IndustrialEvent[] = [
  {
    title: "IMTEX 2027",
    date: "Jan 21 - Jan 27, 2027",
    location: "BIEC, Bengaluru",
    description: "South Asia's largest exhibition showcasing metal cutting machine tools, advanced machining centers, and CAD/CAM technologies.",
    status: "upcoming",
    link: "#"
  },
  {
    title: "Automation Expo 2026",
    date: "Aug 19 - Aug 22, 2026",
    location: "BEC, Mumbai",
    description: "The primary regional trade fair for industrial robotics, PLCs, instrumentation, SCADA networks, and smart factory tools.",
    status: "upcoming",
    link: "#"
  },
  {
    title: "electronica India 2026",
    date: "Sep 23 - Sep 25, 2026",
    location: "IEML, Greater Noida",
    description: "International trade fair for electronic components, SMT machinery, soldering assemblies, and semiconductor packaging tools.",
    status: "upcoming",
    link: "#"
  },
  {
    title: "INTEC 2026",
    date: "Jun 04 - Jun 08, 2026",
    location: "CODISSIA, Coimbatore",
    description: "Coimbatore's premium industrial exhibition highlighting MSME retrofits, lathe indigenization, and precision foundry parts.",
    status: "past",
    link: "#"
  }
];

export default function Home() {
  const articles = getArticles();
  const { featured, secondary } = getFeaturedArticles();
  
  // Exclude featured stories from "Latest Articles" grid to avoid duplicates
  const excludedSlugs = [
    ...(featured ? [featured.slug] : []),
    ...secondary.map((art) => art.slug)
  ];
  const latestArticles = getLatestArticles(4, excludedSlugs);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      
      {/* Top Leaderboard Ad */}
      <AdBanner type="leaderboard" className="mb-8" />
      
      {/* ================= HERO SECTION ================= */}
      <section className="mb-12">
        <div className="flex items-center gap-2 mb-4">
          <span className="h-[2px] w-6 bg-brand-copper"></span>
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-brand-blue">
            FEATURED STORIES // DISPATCH_MAIN
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Featured (Left) */}
          <div className="lg:col-span-8">
            {featured ? (
              <ArticleCard article={featured} featured={true} />
            ) : (
              <div className="border border-dashed border-tech-gray py-24 text-center text-sm font-mono text-brand-blue/50">
                DATA_LOG: NO_FEATURED_ARTICLE_LOADED
              </div>
            )}
          </div>

          {/* Secondary Featured (Right Sidebar Column) */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <div className="border border-tech-gray bg-white p-4 tech-border-corner tech-border-corner-tl tech-border-corner-tr tech-border-corner-bl tech-border-corner-br flex-grow flex flex-col justify-between">
              <div>
                <div className="border-b border-tech-gray pb-2 mb-4 flex justify-between items-center">
                  <span className="font-mono text-[10px] font-bold text-brand-copper uppercase tracking-wider">
                    SECTOR REPORTS
                  </span>
                  <span className="font-mono text-[9px] text-brand-blue/40">SYS_INDEX</span>
                </div>
                
                <div className="flex flex-col gap-6">
                  {secondary.map((article, idx) => (
                    <div 
                      key={article.slug}
                      className={`text-left group ${
                        idx < secondary.length - 1 ? "border-b border-dashed border-tech-gray pb-5" : ""
                      }`}
                    >
                      <span className="inline-block bg-brand-blue/5 border border-brand-blue/20 text-brand-blue font-mono text-[8px] uppercase tracking-wider px-2 py-0.5 mb-2 font-semibold">
                        {article.category.replace('-', ' ')}
                      </span>
                      <h4 className="font-serif font-bold text-sm text-brand-blue group-hover:text-brand-copper transition-colors leading-snug mb-1">
                        <Link href={`/articles/${article.slug}`}>
                          {article.title}
                        </Link>
                      </h4>
                      <p className="text-xs text-brand-blue/60 line-clamp-2 mt-1">
                        {article.excerpt}
                      </p>
                      <div className="flex items-center gap-3 font-mono text-[9px] text-brand-blue/40 mt-2">
                        <span>{article.date}</span>
                        <span>•</span>
                        <span>{article.readTime}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <RuledLine label="LATEST DISPATCHES" />

      {/* ================= LATEST ARTICLES SECTION ================= */}
      <section className="mb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {latestArticles.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
        
        {/* Ad block inline in latest news */}
        <AdBanner type="in-article" className="my-10" />
      </section>

      <RuledLine label="SECTOR SPOTLIGHT" />

      {/* ================= SECTOR SPOTLIGHT (TABS) ================= */}
      <section className="mb-12">
        <SectorSpotlight articles={articles} />
      </section>

      <RuledLine label="INDUSTRY VOICES" />

      {/* ================= INDUSTRY VOICES SECTION ================= */}
      <section className="mb-12 bg-white border border-tech-gray p-8 tech-dot-grid relative tech-border-corner tech-border-corner-tl tech-border-corner-tr tech-border-corner-bl tech-border-corner-br">
        <div className="max-w-3xl mx-auto text-center mb-10">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 border border-brand-copper/30 bg-bg-warm mb-3">
            <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-brand-copper font-bold">
              OPINIONS &amp; EXECUTIVE INQUIRIES
            </span>
          </div>
          <h3 className="font-serif text-2xl md:text-3xl font-bold text-brand-blue">
            Industry Voices
          </h3>
          <p className="text-sm text-brand-blue/70 mt-2">
            Direct viewpoints, technical strategies, and indigenization updates from engineers and organizers leading Indian industrial clusters.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {INDUSTRY_VOICES.map((voice, idx) => (
            <div 
              key={voice.name}
              className="flex flex-col justify-between p-6 bg-bg-warm border border-tech-gray relative"
            >
              {/* Quote marks icon */}
              <Quote className="absolute top-4 right-4 w-8 h-8 text-brand-copper/15" />
              
              <div className="text-left">
                <p className="font-serif text-sm italic text-brand-blue/80 leading-relaxed mb-6">
                  "{voice.quote}"
                </p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-dashed border-tech-gray">
                <div className="relative w-10 h-10 rounded-full overflow-hidden flex-shrink-0 border border-brand-blue/10">
                  <Image
                    src={voice.image}
                    alt={voice.name}
                    fill
                    sizes="40px"
                    className="object-cover"
                    unoptimized
                  />
                </div>
                <div className="text-left leading-tight">
                  <h5 className="font-mono text-xs font-bold text-brand-blue">{voice.name}</h5>
                  <p className="text-[10px] text-brand-copper font-semibold mt-0.5">{voice.company}</p>
                  <p className="text-[9px] text-brand-blue/50 font-medium">{voice.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <RuledLine label="EVENTS &amp; EXPOS" />

      {/* ================= EVENTS SECTION ================= */}
      <section className="mb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {EVENTS_DATA.map((event) => (
            <div 
              key={event.title} 
              className={`p-4 border border-tech-gray bg-white text-left flex flex-col justify-between h-full ${
                event.status === 'past' ? 'opacity-70' : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className={`font-mono text-[8px] font-bold uppercase tracking-wider px-2 py-0.5 border ${
                    event.status === 'upcoming' 
                      ? 'text-emerald-600 border-emerald-500/20 bg-emerald-50' 
                      : 'text-gray-500 border-gray-400/20 bg-gray-50'
                  }`}>
                    {event.status}
                  </span>
                  <span className="font-mono text-[8px] text-brand-blue/40">EXPO_NET</span>
                </div>
                
                <h4 className="font-serif font-bold text-base text-brand-blue mb-1">
                  {event.title}
                </h4>
                
                <div className="flex items-center gap-1.5 font-mono text-[10px] text-brand-copper font-semibold mb-2">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{event.date}</span>
                </div>
                
                <div className="flex items-start gap-1 font-mono text-[10px] text-brand-blue/60 mb-3">
                  <MapPin className="w-3.5 h-3.5 mt-0.5 flex-shrink-0 text-brand-blue/40" />
                  <span>{event.location}</span>
                </div>
                
                <p className="text-xs text-brand-blue/70 line-clamp-3 leading-relaxed mb-4">
                  {event.description}
                </p>
              </div>

              <a
                href={event.link}
                className="inline-flex items-center justify-center gap-2 w-full py-2 border border-tech-gray font-mono text-[10px] uppercase font-bold text-brand-blue hover:text-brand-copper hover:border-brand-copper transition-colors bg-bg-warm"
              >
                Register / Details
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* ================= NEWSLETTER SECTION ================= */}
      <div id="newsletter-section">
        <NewsletterForm />
      </div>

    </div>
  );
}
