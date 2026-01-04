import { useUser } from "@/hooks/use-user";
import { useWallet } from "@/hooks/use-wallet";
import { useMiningStatus, useStartMining, useStopMining } from "@/hooks/use-mining";
import { CyberButton } from "@/components/CyberButton";
import { CyberCard } from "@/components/CyberCard";
import { MinerChart } from "@/components/MinerChart";
import { TerminalLog } from "@/components/TerminalLog";
import { TransferModal } from "@/components/TransferModal";
import { Shield, Zap, Cpu, Activity, LogOut, Wallet, Lock } from "lucide-react";
import { useLocation } from "wouter";
import { format } from "date-fns";

export default function Dashboard() {
  const [, setLocation] = useLocation();
  const { data: user, isLoading: userLoading } = useUser();
  const { data: wallet, isLoading: walletLoading } = useWallet();
  const { data: miningStatus } = useMiningStatus();
  
  const { mutate: startMining, isPending: isStarting } = useStartMining();
  const { mutate: stopMining, isPending: isStopping } = useStopMining();

  // Redirect if not logged in
  if (!userLoading && !user) {
    setLocation("/auth");
    return null;
  }

  if (userLoading || walletLoading) {
    return (
      <div className="min-h-screen bg-black flex flex-col items-center justify-center text-primary font-mono">
        <div className="animate-spin mb-4 text-4xl">
          <Activity className="w-12 h-12" />
        </div>
        <div className="text-xl animate-pulse">ESTABLISHING SECURE CONNECTION...</div>
      </div>
    );
  }

  const isMining = miningStatus?.isMining || false;

  return (
    <div className="min-h-screen bg-black text-primary font-mono relative overflow-hidden">
      {/* Background CRT scanline */}
      <div className="scanline" />
      
      {/* Header */}
      <header className="border-b border-primary/20 bg-black/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="w-6 h-6 animate-pulse" />
            <span className="font-display text-2xl font-bold tracking-widest text-glow">PRO MINER</span>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="hidden md:flex items-center gap-2 text-xs text-primary/60">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              SECURE CONNECTION
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm hidden sm:inline-block">USER: {user?.username}</span>
              <button 
                onClick={() => window.location.href = '/api/logout'}
                className="hover:text-red-500 transition-colors"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-4 md:p-6 lg:p-8 space-y-6 relative z-10">
        
        {/* Top Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <CyberCard className="flex flex-col justify-between h-32">
            <div className="flex justify-between items-start">
              <span className="text-primary/60 text-xs uppercase">Network Difficulty</span>
              <Activity className="w-4 h-4 text-primary/60" />
            </div>
            <div className="text-2xl font-display font-bold">48.2 T</div>
            <div className="w-full bg-primary/10 h-1 mt-2">
              <div className="bg-primary h-full w-[75%]" />
            </div>
          </CyberCard>

          <CyberCard className="flex flex-col justify-between h-32">
            <div className="flex justify-between items-start">
              <span className="text-primary/60 text-xs uppercase">Active Workers</span>
              <Cpu className="w-4 h-4 text-primary/60" />
            </div>
            <div className="text-2xl font-display font-bold">{isMining ? "1" : "0"} / 1</div>
            <div className="text-xs text-primary/40">GPU: RTX 4090 OPTIMIZED</div>
          </CyberCard>

          <CyberCard className="flex flex-col justify-between h-32" glow={isMining}>
            <div className="flex justify-between items-start">
              <span className="text-primary/60 text-xs uppercase">Current Hashrate</span>
              <Zap className={`w-4 h-4 ${isMining ? 'text-yellow-400 animate-pulse' : 'text-primary/60'}`} />
            </div>
            <div className="text-2xl font-display font-bold">
              {isMining ? Math.round(miningStatus?.hashrate || 0) : 0} <span className="text-sm font-normal text-primary/60">MH/s</span>
            </div>
            <div className="text-xs text-primary/40">
              Efficiency: {isMining ? "98.4%" : "0%"}
            </div>
          </CyberCard>

          <CyberCard className="flex flex-col justify-between h-32 border-primary">
            <div className="flex justify-between items-start">
              <span className="text-primary/60 text-xs uppercase">Total Mined</span>
              <Lock className="w-4 h-4 text-primary/60" />
            </div>
            <div className="text-2xl font-display font-bold truncate" title={miningStatus?.totalMined}>
              {parseFloat(miningStatus?.totalMined || "0").toFixed(6)}
            </div>
            <div className="text-xs text-primary/40">Session Rewards</div>
          </CyberCard>
        </div>

        {/* Main Control Center */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Mining Control & Chart */}
          <div className="lg:col-span-2 space-y-6">
            <CyberCard title="Mining Operations" className="min-h-[400px]">
              <div className="flex flex-col h-full">
                <div className="flex flex-wrap gap-4 items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${isMining ? "bg-green-500 shadow-[0_0_10px_#0f0]" : "bg-red-500 shadow-[0_0_10px_#f00]"}`} />
                    <span className="font-bold tracking-wider">
                      STATUS: {isMining ? "MINING IN PROGRESS" : "SYSTEM IDLE"}
                    </span>
                  </div>
                  
                  {isMining ? (
                    <CyberButton 
                      variant="destructive" 
                      onClick={() => stopMining()} 
                      isLoading={isStopping}
                      className="w-full sm:w-auto"
                    >
                      ABORT MINING SEQUENCE
                    </CyberButton>
                  ) : (
                    <CyberButton 
                      onClick={() => startMining()} 
                      isLoading={isStarting}
                      className="w-full sm:w-auto animate-pulse"
                    >
                      INITIATE MINING SEQUENCE
                    </CyberButton>
                  )}
                </div>

                <div className="flex-1 bg-black/40 border border-primary/10 rounded p-4 relative overflow-hidden">
                  <div className="absolute top-2 right-2 text-xs text-primary/40">LIVE HASHRATE MONITOR</div>
                  <MinerChart 
                    isMining={isMining} 
                    currentHashrate={miningStatus?.hashrate || 0} 
                  />
                </div>
              </div>
            </CyberCard>

            {/* Wallet Section */}
            <CyberCard title="Secure Wallet" className="relative overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div>
                    <div className="text-xs text-primary/60 uppercase mb-1">Total Balance</div>
                    <div className="text-4xl font-display font-bold text-glow">
                      {parseFloat(wallet?.balance || "0").toFixed(8)} <span className="text-lg">REPL</span>
                    </div>
                  </div>
                  
                  <div>
                    <div className="text-xs text-primary/60 uppercase mb-1">Wallet Address</div>
                    <div className="flex items-center gap-2 bg-primary/5 p-2 rounded border border-primary/20">
                      <Wallet className="w-4 h-4 shrink-0" />
                      <code className="text-xs sm:text-sm truncate select-all">{wallet?.address}</code>
                    </div>
                  </div>

                  <TransferModal />
                </div>

                <div className="space-y-2">
                  <div className="text-xs text-primary/60 uppercase mb-2">Recent Transactions</div>
                  <div className="space-y-2 max-h-[160px] overflow-y-auto custom-scrollbar pr-2">
                    {wallet?.transactions && wallet.transactions.length > 0 ? (
                      wallet.transactions.map((tx) => (
                        <div key={tx.id} className="flex justify-between items-center text-xs p-2 bg-primary/5 border-l-2 border-primary">
                          <span className="opacity-70">{tx.type === 'mining_reward' ? 'MINING REWARD' : tx.type.toUpperCase().replace('_', ' ')}</span>
                          <span className={tx.type === 'transfer_out' ? 'text-red-400' : 'text-primary'}>
                            {tx.type === 'transfer_out' ? '-' : '+'}{parseFloat(tx.amount).toFixed(6)}
                          </span>
                        </div>
                      ))
                    ) : (
                      <div className="text-center text-primary/30 py-8 text-xs italic">
                        NO TRANSACTION DATA FOUND
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </CyberCard>
          </div>

          {/* Terminal Log */}
          <div className="lg:col-span-1 h-full">
            <TerminalLog isMining={isMining} />
          </div>
        </div>
      </main>
    </div>
  );
}
