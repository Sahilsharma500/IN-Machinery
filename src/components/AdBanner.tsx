import Image from "next/image";

interface AdBannerProps {
  type: "leaderboard" | "sidebar" | "in-article";
  className?: string;
}

export default function AdBanner({ type, className = "" }: AdBannerProps) {
  let width = 728;
  let height = 90;
  let src = "/images/ads/leaderboard-ad.svg";
  let containerClass = "max-w-[728px] mx-auto";

  if (type === "sidebar") {
    width = 300;
    height = 250;
    src = "/images/ads/sidebar-ad.svg";
    containerClass = "max-w-[300px] mx-auto";
  } else if (type === "in-article") {
    width = 600;
    height = 120;
    src = "/images/ads/in-article-ad.svg";
    containerClass = "max-w-[600px] mx-auto";
  }

  return (
    <div className={`my-8 text-center ${containerClass} ${className}`}>
      {/* Sponsor label */}
      <div className="flex items-center justify-between mb-1.5 px-1">
        <span className="font-mono text-[8px] uppercase tracking-widest text-brand-blue/50">
          SPONSOR LINK // ADVERTISEMENT
        </span>
        <span className="font-mono text-[8px] text-brand-copper/70">
          SECURE_ID: BM_AD_{type.toUpperCase()}
        </span>
      </div>
      
      {/* Graphic Container with technical borders */}
      <div className="relative p-1 bg-white border border-tech-gray shadow-xs tech-border-corner tech-border-corner-tl tech-border-corner-tr tech-border-corner-bl tech-border-corner-br">
        <div className="relative overflow-hidden bg-brand-blue">
          <Image
            src={src}
            alt={`Sponsor banner - ${type}`}
            width={width}
            height={height}
            className="w-full h-auto object-cover hover:opacity-95 transition-opacity"
            unoptimized // SVGs do not need image optimization
          />
        </div>
      </div>
    </div>
  );
}
