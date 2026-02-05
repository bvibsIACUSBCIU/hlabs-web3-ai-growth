/** 包含项目中各种复杂的 SVG 动画和视觉组件（如核心、终端、雷达等） */
import React, { useEffect, useState, useRef } from 'react';

// --- Hero Visual: The Neural Core ---
export const HeroCoreVisual: React.FC = () => {
  return (
    <div className="relative w-full h-[400px] md:h-[600px] flex items-center justify-center select-none">
      {/* Background Tech Grid */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_#000_100%)] z-10" />
        <svg className="w-full h-full animate-[spin_60s_linear_infinite]" style={{ opacity: 0.1 }}>
          <defs>
            <pattern id="smallGrid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#00f3ff" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#smallGrid)" />
        </svg>
      </div>

      {/* Main Structure */}
      <div className="relative flex items-center justify-center z-10 scale-75 md:scale-100">

        {/* Ring 1: Clockwise (Data Ring) */}
        <div className="absolute w-[340px] h-[340px] md:w-[460px] md:h-[460px] rounded-full border border-slate-800 animate-spin-slow">
          <div className="absolute inset-0 rounded-full border-t border-electric-blue/30 w-full h-full" />
          <div className="absolute -top-1 left-1/2 w-1 h-1 bg-white shadow-[0_0_10px_white]" />
        </div>

        {/* Ring 2: Counter-Clockwise (Segmented) */}
        <div className="absolute w-[280px] h-[280px] md:w-[380px] md:h-[380px] rounded-full border-[1px] border-slate-800 animate-spin-reverse-slow">
          <div className="absolute inset-0 rounded-full border-l-[40px] border-l-transparent border-t-[1px] border-t-hermes-orange/50 border-r-[40px] border-r-transparent border-b-[1px] border-b-hermes-orange/50 rotate-45" />
        </div>

        {/* Orbiting Elements */}
        <div className="absolute w-[400px] h-[400px] animate-spin-slow" style={{ animationDuration: '30s' }}>
          <div className="absolute top-1/2 right-0 w-2 h-2 bg-hermes-orange rounded-full shadow-[0_0_15px_#f37021] blur-[1px]" />
        </div>

        {/* Center: HBOT Neural Core */}
        <div className="relative w-32 h-32 md:w-44 md:h-44 rounded-full bg-black/80 backdrop-blur-md border border-electric-blue/30 flex items-center justify-center shadow-[0_0_80px_rgba(0,243,255,0.1)] group overflow-hidden z-20">

          {/* Holographic Interference */}
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />

          {/* Central Glow */}
          <div className="absolute w-20 h-20 bg-electric-blue/20 rounded-full blur-xl animate-pulse" />

          {/* Text */}
          <div className="relative z-10 flex flex-col items-center">
            <span className="text-3xl md:text-4xl font-bold font-display text-white tracking-[0.15em] group-hover:text-electric-blue transition-colors duration-300 drop-shadow-[0_0_15px_rgba(0,243,255,0.8)]">
              HBOT
            </span>
            <span className="text-[9px] font-mono text-hermes-orange mt-1 tracking-widest opacity-80">
              AI KERNEL v2.5
            </span>
          </div>

          {/* Scanning Effect */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-electric-blue/10 to-transparent h-[40%] w-full animate-scan pointer-events-none" />

          {/* Tech Ring Overlay */}
          <svg className="absolute inset-0 w-full h-full animate-[spin_10s_linear_infinite]" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="48" stroke="rgba(0,243,255,0.1)" strokeWidth="1" strokeDasharray="10 5" fill="none" />
          </svg>
        </div>

        {/* Floating Data Nodes */}
        <div className="absolute top-0 right-10 flex flex-col gap-1 items-end">
          <div className="h-[1px] w-12 bg-electric-blue/40" />
          <div className="text-[10px] font-mono text-electric-blue/80">NET_HASH: 8842X</div>
        </div>
        <div className="absolute bottom-10 left-0 flex flex-col gap-1 items-start">
          <div className="h-[1px] w-8 bg-hermes-orange/40" />
          <div className="text-[10px] font-mono text-hermes-orange/80">PWR_LVL: 99.8%</div>
        </div>
      </div>
    </div>
  );
};

// --- Module Visuals with Code Overlay ---

export const HbotVisual: React.FC = () => {
  const [logs, setLogs] = useState<string[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const actions = [
      "ANALYZING_SENTIMENT...", "WHALE_ALERT_DETECTED [BTC]", "EXECUTING_ARBITRAGE...",
      "REBALANCING_PORTFOLIO...", "CHECKING_GAS_FEES...", "OPTIMIZING_YIELD_PATH...",
      "SYNCING_CROSS_CHAIN...", "UPDATING_STRATEGY_WEIGHTS...", "DETECTING_FRONT_RUN..."
    ];

    let interval = setInterval(() => {
      const action = actions[Math.floor(Math.random() * actions.length)];
      const timestamp = new Date().toISOString().split('T')[1].slice(0, 8);
      const newLog = `[${timestamp}] ${action}`;

      setLogs(prev => {
        const updated = [...prev, newLog];
        return updated.slice(-6); // Keep last 6 logs
      });
    }, 800);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-full min-h-[200px] bg-black/80 rounded border border-white/5 overflow-hidden relative font-mono text-[10px] p-4 flex flex-col justify-between group-hover:border-electric-blue/30 transition-colors duration-500">
      {/* Dynamic Binary Background - Animated */}
      <div className="absolute inset-0 opacity-10 pointer-events-none overflow-hidden">
        <div className="animate-[scan_10s_linear_infinite] text-[8px] leading-[10px] text-electric-blue whitespace-pre-wrap break-all">
          {Array(500).fill(0).map(() => Math.random() > 0.5 ? '1' : '0').join('')}
        </div>
      </div>

      {/* Header */}
      <div className="flex justify-between items-center border-b border-white/10 pb-2 mb-2 relative z-10">
        <div className="flex gap-1">
          <div className="w-2 h-2 rounded-full bg-red-500/50" />
          <div className="w-2 h-2 rounded-full bg-yellow-500/50" />
          <div className="w-2 h-2 rounded-full bg-green-500/50" />
        </div>
        <div className="text-electric-blue font-bold tracking-widest text-[9px]">TERMINAL_V2</div>
      </div>

      {/* Dynamic Log Feed */}
      <div className="flex-grow flex flex-col justify-end gap-1 relative z-10 overflow-hidden" ref={containerRef}>
        {logs.map((log, i) => (
          <div key={i} className="flex gap-2 animate-in fade-in slide-in-from-bottom-2 duration-300">
            <span className="text-slate-500">{log.split(' ')[0]}</span>
            <span className={log.includes('ALERT') ? 'text-hermes-orange font-bold' : 'text-electric-blue'}>
              {log.split(' ').slice(1).join(' ')}
            </span>
          </div>
        ))}
        <div className="flex gap-2 animate-pulse">
          <span className="text-hermes-orange">{'>'}</span>
          <span className="w-2 h-4 bg-hermes-orange/50 inline-block" />
        </div>
      </div>

      {/* Status Bar */}
      <div className="border-t border-white/10 pt-2 mt-2 flex justify-between text-[9px] text-slate-500 uppercase tracking-wider relative z-10">
        <span className="flex items-center gap-1">CPU: <span className="text-white">42%</span></span>
        <span className="text-green-500 flex items-center gap-1"><div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" /> ONLINE</span>
      </div>
    </div>
  );
};

export const KolVisual: React.FC = () => {
  return (
    <div className="w-full h-full min-h-[200px] bg-black/40 rounded border border-white/5 relative overflow-hidden flex items-center justify-center group-hover:border-hermes-orange/30 transition-colors duration-500">
      {/* Radar Background - Static or Subtle */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,rgba(0,0,0,0.8)_100%)] z-10" />
      <div className="absolute inset-0 border-[0.5px] border-white/5 rounded-full scale-[1.2] opacity-20" />
      <div className="absolute inset-0 border-[0.5px] border-white/5 rounded-full scale-[0.8] opacity-20" />

      {/* Nodes - NO ROTATION, Floating Animation */}
      <div className="relative z-10 w-full h-full p-4 animate-float">
        <svg className="w-full h-full overflow-visible">
          <defs>
            <filter id="glow-orange" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="2" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Connection Lines */}
          <g stroke="#f37021" strokeWidth="0.5" strokeOpacity="0.2">
            <line x1="50%" y1="50%" x2="20%" y2="30%" />
            <line x1="50%" y1="50%" x2="80%" y2="25%" />
            <line x1="50%" y1="50%" x2="20%" y2="70%" />
            <line x1="50%" y1="50%" x2="80%" y2="75%" />
            <line x1="50%" y1="50%" x2="50%" y2="15%" />
            <line x1="50%" y1="50%" x2="50%" y2="85%" />
            {/* Inter-node connections */}
            <line x1="20%" y1="30%" x2="50%" y2="15%" />
            <line x1="80%" y1="25%" x2="50%" y2="15%" />
            <line x1="20%" y1="70%" x2="50%" y2="85%" />
          </g>

          {/* Central Hub */}
          <circle cx="50%" cy="50%" r="12" fill="rgba(243,112,33,0.1)" className="animate-pulse" />
          <circle cx="50%" cy="50%" r="4" fill="#f37021" filter="url(#glow-orange)" />
          <text x="50%" y="65%" textAnchor="middle" fill="#f37021" fontSize="8" className="font-mono tracking-widest opacity-80">NEXUS</text>

          {/* Satellite Nodes */}
          {[
            { cx: '20%', cy: '30%', r: 2, delay: '0s', label: 'N_01' },
            { cx: '80%', cy: '25%', r: 3, delay: '1s', label: 'N_02' },
            { cx: '20%', cy: '70%', r: 3, delay: '2s', label: 'N_03' },
            { cx: '80%', cy: '75%', r: 2, delay: '1.5s', label: 'N_04' },
            { cx: '50%', cy: '15%', r: 2, delay: '0.5s', label: 'N_05' },
            { cx: '50%', cy: '85%', r: 2, delay: '2.5s', label: 'N_06' },
            { cx: '15%', cy: '50%', r: 1.5, delay: '1.2s' },
            { cx: '85%', cy: '50%', r: 1.5, delay: '3s' },
            { cx: '35%', cy: '20%', r: 1, delay: '0.8s' },
            { cx: '65%', cy: '80%', r: 1, delay: '1.8s' },
          ].map((node, i) => (
            <g key={i}>
              <circle cx={node.cx} cy={node.cy} r={node.r} fill="#fff" fillOpacity="0.8">
                <animate attributeName="opacity" values="0.4;1;0.4" dur={`${2 + Math.random()}s`} repeatCount="indefinite" begin={node.delay} />
              </circle>
              <circle cx={node.cx} cy={node.cy} r={Number(node.r) * 3} stroke="#f37021" strokeWidth="0.5" fill="none" opacity="0.3">
                <animate attributeName="r" values={`${Number(node.r) * 2};${Number(node.r) * 4};${Number(node.r) * 2}`} dur="3s" repeatCount="indefinite" />
              </circle>
              {node.label && (
                <text x={node.cx} y={node.cy} dx="8" dy="2" fill="white" fontSize="6" className="font-mono opacity-40">{node.label}</text>
              )}
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
};

export const TechVisual: React.FC = () => {
  const [code, setCode] = useState('');
  const [progress, setProgress] = useState(0);

  const fullCode = `contract Vault is Ownable {
    using SafeMath for uint256;
    
    function deposit(uint amount) external {
        require(amount > 0, "Zero");
        // AI Optimization Hook
        Strategy.optimize(amount);
        emit Deposited(msg.sender, amount);
    }
}`;

  useEffect(() => {
    let index = 0;
    const typeInterval = setInterval(() => {
      if (index <= fullCode.length) {
        setCode(fullCode.slice(0, index));
        index++;
      } else {
        // Reset typing occasionally
        setTimeout(() => { index = 0; }, 5000);
      }
    }, 30);

    return () => clearInterval(typeInterval);
  }, []);

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress(p => (p >= 100 ? 0 : p + 1));
    }, 100);
    return () => clearInterval(progressInterval);
  }, []);

  return (
    <div className="w-full h-full min-h-[200px] bg-black/90 rounded border border-white/5 font-mono text-xs overflow-hidden relative flex flex-col group-hover:border-purple-500/30 transition-colors duration-500 shadow-inner">

      {/* IDE Toolbar */}
      <div className="flex justify-between items-center px-4 py-2 bg-slate-900 border-b border-white/5">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500 opacity-80" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500 opacity-80" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-500 opacity-80" />
        </div>
        <div className="text-[10px] text-slate-500 flex items-center gap-2">
          <span className="opacity-50">src/contracts/</span>
          <span className="text-purple-400 font-bold">vault_v3.sol</span>
        </div>
      </div>

      {/* Editor Body */}
      <div className="flex-grow flex relative p-4">
        {/* Matrix Rain Background */}
        <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_0%,rgba(168,85,247,0.05)_50%,transparent_100%)] bg-[size:100%_200%] animate-[data-stream_3s_linear_infinite] pointer-events-none" />

        {/* Line Numbers */}
        <div className="flex flex-col text-[10px] text-slate-700 text-right pr-3 select-none border-r border-white/5 mr-3 font-mono leading-relaxed">
          {Array.from({ length: 8 }).map((_, i) => <div key={i}>{i + 1}</div>)}
        </div>

        {/* Code */}
        <div className="text-slate-400 leading-relaxed z-10 whitespace-pre overflow-hidden relative flex-grow font-mono">
          <div dangerouslySetInnerHTML={{
            __html: code
              .replace(/contract/g, '<span class="text-hermes-orange font-bold">contract</span>')
              .replace(/function/g, '<span class="text-purple-400 font-bold">function</span>')
              .replace(/uint/g, '<span class="text-electric-blue">uint</span>')
              .replace(/external/g, '<span class="text-hermes-orange">external</span>')
              .replace(/require/g, '<span class="text-yellow-400">require</span>')
              .replace(/\/\/.*/g, '<span class="text-slate-600 italic">$&</span>')
          }}
          />
          <span className="inline-block w-1.5 h-3.5 bg-purple-500 animate-pulse align-middle ml-0.5"></span>
        </div>
      </div>

      {/* Compilation Status */}
      <div className="px-4 py-2 border-t border-white/5 bg-slate-900/50 z-10">
        <div className="flex justify-between text-[9px] mb-1 font-mono uppercase tracking-wider">
          <span className="text-purple-400 flex items-center gap-1">
            <span className="w-1.5 h-1.5 bg-purple-500 rounded-full animate-pulse" />
            Compiling
          </span>
          <span className="text-slate-500">{progress}%</span>
        </div>
        <div className="w-full h-0.5 bg-slate-800 rounded overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-purple-500 to-electric-blue transition-all duration-100 ease-linear shadow-[0_0_5px_#a855f7]"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
};

// --- Comparison Visuals ---

export const ChaosVisual: React.FC = () => (
  <div className="w-full h-full min-h-[160px] bg-red-950/10 relative overflow-hidden flex items-center justify-center">
    <div className="absolute inset-0 flex flex-wrap gap-1 p-2 opacity-20">
      {Array.from({ length: 40 }).map((_, i) => (
        <div key={i} className="w-4 h-4 border border-red-500/40 rounded-sm" />
      ))}
    </div>
    <div className="z-10 text-center">
      <div className="text-red-500 font-mono text-xs mb-1"> SYSTEM OVERLOAD</div>
      <div className="text-[9px] text-red-400/60">MANUAL_INTERVENTION_REQUIRED</div>
    </div>
  </div>
);

export const OrderVisual: React.FC = () => (
  <div className="w-full h-full min-h-[160px] bg-electric-blue/5 relative overflow-hidden flex items-center justify-center border-l-2 border-electric-blue/30">
    {/* Animated Grid */}
    <div className="absolute inset-0 bg-[linear-gradient(rgba(0,243,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(0,243,255,0.05)_1px,transparent_1px)] bg-[size:20px_20px]" />

    <div className="z-10 w-3/4 border border-electric-blue/30 bg-black/50 p-3 rounded backdrop-blur-sm">
      <div className="flex justify-between items-center text-[9px] font-mono text-electric-blue mb-2">
        <span>AI_GOVERNANCE</span>
        <span className="animate-pulse">ACTIVE</span>
      </div>
      <div className="h-1 w-full bg-slate-800 rounded-full overflow-hidden">
        <div className="h-full bg-electric-blue w-[92%]" />
      </div>
      <div className="mt-2 text-[8px] text-slate-400 flex justify-between">
        <span>Efficiency</span>
        <span>99.9%</span>
      </div>
    </div>
  </div>
);