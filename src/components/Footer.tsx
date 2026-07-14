import Link from "next/link";
import { CircleDot, Mail, MapPin, Globe } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const sections = [
    {
      title: "SECTORS COVERED",
      links: [
        { name: "CNC & Machine Tools", href: "/cnc-machining" },
        { name: "PCB & Electronics", href: "/pcb-electronics" },
        { name: "Industrial Automation", href: "/automation" },
        { name: "Made in India", href: "/made-in-india" },
      ],
    },
    {
      title: "PUBLICATION",
      links: [
        { name: "About Portal", href: "/about" },
        { name: "Contact Editorial", href: "/contact" },
        { name: "Sponsor / Media Kit", href: "/contact#sponsor" },
        { name: "Ad Spec Guidelines", href: "/contact#specs" },
      ],
    },
    {
      title: "LEGAL & COMPLIANCE",
      links: [
        { name: "Terms of Service", href: "#" },
        { name: "Privacy Policy", href: "#" },
        { name: "Disclaimer", href: "#" },
        { name: "Sitemap INDEX", href: "/sitemap.xml" },
      ],
    },
  ];

  return (
    <footer className="bg-brand-blue text-white pt-16 pb-8 border-t border-brand-copper/30 mt-auto tech-grid">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 pb-12 border-b border-white/10">

          {/* Brand Col */}
          <div className="lg:col-span-2 text-left">
            <Link href="/" className="flex items-center gap-3 mb-5 select-none">
              <div className="relative w-9 h-9 flex items-center justify-center border border-brand-copper bg-brand-blue/80">
                <CircleDot className="w-4 h-4 text-brand-copper" />
                <div className="absolute inset-0 border border-dashed border-white/20 m-0.5"></div>
              </div>
              <h2 className="font-serif font-black text-lg uppercase tracking-tight text-white">
                BHARAT <span className="text-brand-copper">MACHINIST</span>
              </h2>
            </Link>
            <p className="text-xs text-gray-300 leading-relaxed max-w-sm mb-6">
              Bharat Machinist is an independent digital trade publication documenting the engineering breakthroughs, SMT localization, and automated factory floor technologies driving India's industrial sector.
            </p>
            <div className="flex flex-col gap-3 font-mono text-[10px] text-gray-400">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-brand-copper" />
                <span>HQ: Coimbatore Cluster, Tamil Nadu, India</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-brand-copper" />
                <span>Contact: editor@bharatmachinist.com</span>
              </div>
            </div>
          </div>

          {/* Links Cols */}
          {sections.map((section) => (
            <div key={section.title} className="text-left">
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-brand-copper mb-4">
                {section.title}
              </h3>
              <ul className="flex flex-col gap-2.5">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-xs text-gray-300 hover:text-white hover:underline transition-colors font-mono"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Technical Footer Seal */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-left">
            <p className="font-mono text-[9px] text-gray-400 tracking-wider">
              &copy; {currentYear} BHARAT MACHINIST. CODEN: BHMAC // ISSN: pending
            </p>
            <p className="text-[9px] text-gray-500 mt-0.5">
              Made in India. Statically compiled with Next.js &amp; Tailwind CSS.
            </p>
          </div>

          <div className="flex items-center gap-4 font-mono text-[9px] text-gray-400 border border-white/10 py-1.5 px-3 bg-brand-blue/60">
            <span className="flex items-center gap-1">
              <Globe className="w-3 h-3 text-emerald-400" />
              <span>SERVER_NODE: STATIC_SSG_ACTIVE</span>
            </span>
            <span className="text-white/20">|</span>
            <span>VER: 1.2.0-PROD</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
