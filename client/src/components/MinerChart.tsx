import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { useState, useEffect } from 'react';

const generateData = (isMining: boolean) => {
  return Array.from({ length: 20 }).map((_, i) => ({
    time: i,
    hashrate: isMining ? 40 + Math.random() * 20 : 0, // Simulate fluctuations
  }));
};

interface MinerChartProps {
  isMining: boolean;
  currentHashrate: number;
}

export function MinerChart({ isMining, currentHashrate }: MinerChartProps) {
  const [data, setData] = useState(generateData(isMining));

  useEffect(() => {
    const interval = setInterval(() => {
      setData(prev => {
        const newData = [...prev.slice(1)];
        newData.push({
          time: prev[prev.length - 1].time + 1,
          hashrate: isMining ? currentHashrate + (Math.random() * 5 - 2.5) : 0
        });
        return newData;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isMining, currentHashrate]);

  return (
    <div className="h-[250px] w-full mt-4">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#003300" vertical={false} />
          <XAxis dataKey="time" hide />
          <YAxis 
            domain={[0, 100]} 
            stroke="#005500" 
            tick={{ fill: '#005500', fontSize: 10, fontFamily: 'Share Tech Mono' }}
            tickLine={false}
            axisLine={false}
          />
          <Tooltip 
            contentStyle={{ backgroundColor: '#000', border: '1px solid #0f0', color: '#0f0' }}
            itemStyle={{ color: '#0f0' }}
            labelStyle={{ display: 'none' }}
          />
          <Line 
            type="monotone" 
            dataKey="hashrate" 
            stroke="#00ff41" 
            strokeWidth={2} 
            dot={false}
            activeDot={{ r: 4, fill: '#fff', stroke: '#0f0' }}
            isAnimationActive={false}
          />
        </LineChart>
      </ResponsiveContainer>
      <div className="flex justify-between text-xs text-primary/50 font-mono mt-2 uppercase">
        <span>T-20s</span>
        <span>Realtime</span>
      </div>
    </div>
  );
}
