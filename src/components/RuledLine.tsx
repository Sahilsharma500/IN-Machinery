import React from "react";

interface RuledLineProps {
  label?: string;
  className?: string;
}

export default function RuledLine({ label, className = "" }: RuledLineProps) {
  return (
    <div className={`relative flex items-center my-8 ${className}`}>
      {/* Left crosshair tick */}
      <div className="absolute left-0 w-2.5 h-2.5 flex items-center justify-center">
        <div className="w-2.5 h-[1px] bg-brand-copper/50"></div>
        <div className="absolute w-[1px] h-2.5 bg-brand-copper/50"></div>
      </div>
      
      {/* Line itself */}
      <div className="w-full h-[1px] bg-tech-gray"></div>
      
      {/* Center Label (if provided) */}
      {label && (
        <span className="absolute left-10 bg-bg-warm px-3 font-mono text-[9px] uppercase tracking-[0.25em] text-brand-copper font-semibold border-x border-tech-gray">
          {label}
        </span>
      )}
      
      {/* Right crosshair tick */}
      <div className="absolute right-0 w-2.5 h-2.5 flex items-center justify-center">
        <div className="w-2.5 h-[1px] bg-brand-copper/50"></div>
        <div className="absolute w-[1px] h-2.5 bg-brand-copper/50"></div>
      </div>
    </div>
  );
}
