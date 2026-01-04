import { CyberCard } from "@/components/CyberCard";
import { CyberButton } from "@/components/CyberButton";
import { Shield, Lock } from "lucide-react";
import { useUser } from "@/hooks/use-user";
import { useLocation } from "wouter";
import { useEffect } from "react";

export default function AuthPage() {
  const { data: user, isLoading } = useUser();
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (user) {
      setLocation("/");
    }
  }, [user, setLocation]);

  if (isLoading) return null;

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4 relative overflow-hidden font-mono">
      {/* Matrix-like background effect */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1920&q=80')] bg-cover bg-center opacity-10 pointer-events-none" />
      <div className="absolute inset-0 bg-black/80 pointer-events-none" />
      <div className="scanline" />

      <CyberCard className="w-full max-w-md relative z-10 border-primary/30 shadow-[0_0_50px_rgba(0,255,0,0.1)]">
        <div className="text-center space-y-6">
          <div className="flex justify-center mb-8">
            <div className="relative">
              <div className="absolute inset-0 bg-primary blur-xl opacity-30 animate-pulse" />
              <Shield className="w-20 h-20 text-primary relative z-10" />
            </div>
          </div>
          
          <div className="space-y-2">
            <h1 className="text-3xl font-display font-bold text-primary text-glow">ACCESS CONTROL</h1>
            <p className="text-primary/60 text-sm">SECURE ENVIRONMENT // AUTHORIZED PERSONNEL ONLY</p>
          </div>

          <div className="p-4 border border-primary/20 bg-primary/5 rounded text-left space-y-2 mb-8">
            <div className="flex items-center gap-2 text-xs text-primary/80">
              <Lock className="w-3 h-3" />
              <span>ENCRYPTION: AES-256</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-primary/80">
              <Shield className="w-3 h-3" />
              <span>CONNECTION: SECURE</span>
            </div>
            <div className="text-xs text-primary/40 mt-2 typing-effect">
              &gt; Waiting for credentials...
            </div>
          </div>

          <CyberButton 
            className="w-full text-lg py-6 animate-pulse" 
            onClick={() => window.location.href = '/api/login'}
          >
            INITIALIZE LOGIN SEQUENCE
          </CyberButton>
          
          <div className="text-xs text-primary/30 mt-4">
            UNAUTHORIZED ACCESS IS A FELONY. IP LOGGED.
          </div>
        </div>
      </CyberCard>
    </div>
  );
}
