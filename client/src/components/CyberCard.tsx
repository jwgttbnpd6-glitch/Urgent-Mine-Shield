import { ReactNode } from "react";
import { twMerge } from "tailwind-merge";

interface CyberCardProps {
  children: ReactNode;
  className?: string;
  title?: string;
  glow?: boolean;
}

export function CyberCard({ children, className, title, glow = false }: CyberCardProps) {
  return (
    <div 
      className={twMerge(
        "relative bg-black/80 border border-border p-6 backdrop-blur-sm",
        glow && "border-primary/50 shadow-[0_0_15px_rgba(0,255,0,0.1)]",
        className
      )}
    >
      {/* Corner accents */}
      <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-primary" />
      <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-primary" />
      <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-primary" />
      <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-primary" />

      {title && (
        <div className="mb-6 flex items-center gap-2">
          <div className="h-4 w-1 bg-primary animate-pulse" />
          <h3 className="text-xl font-display text-primary uppercase tracking-widest text-glow">
            {title}
          </h3>
          <div className="flex-1 h-[1px] bg-gradient-to-r from-primary/50 to-transparent" />
        </div>
      )}

      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}
