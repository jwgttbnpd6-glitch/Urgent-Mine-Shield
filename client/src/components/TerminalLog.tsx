import { useEffect, useRef, useState } from "react";
import { CyberCard } from "./CyberCard";

interface LogEntry {
  id: number;
  message: string;
  type: "info" | "success" | "warning";
  timestamp: string;
}

export function TerminalLog({ isMining }: { isMining: boolean }) {
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isMining) return;

    const messages = [
      { msg: "Calculating SHA-256 hash...", type: "info" },
      { msg: "Verifying block header...", type: "info" },
      { msg: "Valid share submitted", type: "success" },
      { msg: "New block detected on network", type: "warning" },
      { msg: "Optimizing GPU threads...", type: "info" },
      { msg: "Difficulty adjusted: +2.4%", type: "warning" },
    ] as const;

    const interval = setInterval(() => {
      const randomMsg = messages[Math.floor(Math.random() * messages.length)];
      const newLog: LogEntry = {
        id: Date.now(),
        message: randomMsg.msg,
        type: randomMsg.type,
        timestamp: new Date().toLocaleTimeString(),
      };

      setLogs(prev => [...prev.slice(-15), newLog]);
    }, 1500);

    return () => clearInterval(interval);
  }, [isMining]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <CyberCard title="System Log" className="h-full min-h-[300px] flex flex-col">
      <div className="flex-1 overflow-auto custom-scrollbar font-mono text-sm space-y-1 p-2 bg-black/50 border border-primary/20" ref={scrollRef}>
        {logs.length === 0 && (
          <div className="text-primary/30 italic">Waiting for process start...</div>
        )}
        {logs.map(log => (
          <div key={log.id} className="flex gap-3">
            <span className="text-primary/40 shrink-0">[{log.timestamp}]</span>
            <span className={
              log.type === 'success' ? 'text-primary' :
              log.type === 'warning' ? 'text-yellow-500' :
              'text-primary/70'
            }>
              {log.type === 'success' && '> '}
              {log.message}
            </span>
          </div>
        ))}
        {isMining && (
          <div className="animate-pulse text-primary">_</div>
        )}
      </div>
    </CyberCard>
  );
}
