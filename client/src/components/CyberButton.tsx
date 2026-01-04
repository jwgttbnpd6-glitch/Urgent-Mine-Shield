import { ButtonHTMLAttributes, ReactNode } from "react";
import { Loader2 } from "lucide-react";
import clsx from "clsx";
import { twMerge } from "tailwind-merge";

interface CyberButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "destructive" | "outline" | "ghost";
  isLoading?: boolean;
  size?: "sm" | "md" | "lg";
}

export function CyberButton({
  children,
  className,
  variant = "primary",
  isLoading = false,
  size = "md",
  disabled,
  ...props
}: CyberButtonProps) {
  
  const baseStyles = "relative group overflow-hidden font-mono uppercase tracking-wider transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-black disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-primary/10 text-primary border border-primary hover:bg-primary hover:text-black hover:shadow-[0_0_20px_rgba(0,255,0,0.5)]",
    destructive: "bg-red-500/10 text-red-500 border border-red-500 hover:bg-red-500 hover:text-black hover:shadow-[0_0_20px_rgba(255,0,0,0.5)]",
    outline: "bg-transparent text-primary/80 border border-primary/50 hover:border-primary hover:text-primary hover:bg-primary/5",
    ghost: "bg-transparent text-muted-foreground hover:text-primary hover:bg-primary/5",
  };

  const sizes = {
    sm: "px-3 py-1 text-xs",
    md: "px-6 py-2 text-sm",
    lg: "px-8 py-4 text-base font-bold",
  };

  return (
    <button
      className={twMerge(baseStyles, variants[variant], sizes[size], className)}
      disabled={disabled || isLoading}
      {...props}
    >
      <div className="flex items-center justify-center gap-2 relative z-10">
        {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
        {children}
      </div>
      
      {/* Glitch/Scanline effect on hover for primary/destructive */}
      {(variant === "primary" || variant === "destructive") && (
        <div className="absolute inset-0 translate-y-full group-hover:translate-y-0 bg-gradient-to-t from-white/10 to-transparent transition-transform duration-300 pointer-events-none" />
      )}
    </button>
  );
}
