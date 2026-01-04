import { CyberCard } from "@/components/CyberCard";
import { Link } from "wouter";
import { AlertTriangle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-black p-4 font-mono">
      <CyberCard className="max-w-md w-full text-center border-red-500/50 shadow-[0_0_30px_rgba(255,0,0,0.2)]">
        <div className="flex justify-center mb-6">
          <AlertTriangle className="w-24 h-24 text-red-500 animate-pulse" />
        </div>
        <h1 className="text-4xl font-display font-bold text-red-500 mb-2">ERROR 404</h1>
        <p className="text-red-500/80 mb-8 uppercase tracking-widest">
          Data Segment Not Found
        </p>
        <div className="text-xs text-red-500/40 mb-8 text-left p-4 border border-red-900 bg-red-950/20 font-mono">
          &gt; Scanning memory address...<br/>
          &gt; Segment 0x404 is corrupted or missing.<br/>
          &gt; Rerouting to safe sector...
        </div>
        <Link href="/" className="inline-block w-full py-3 bg-red-900/20 border border-red-500 text-red-500 hover:bg-red-500 hover:text-black transition-colors uppercase tracking-widest font-bold">
          Return to Dashboard
        </Link>
      </CyberCard>
    </div>
  );
}
