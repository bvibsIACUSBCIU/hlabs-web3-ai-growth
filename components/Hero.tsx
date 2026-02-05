/** 首页首屏组件，包含动效背景、系统日志、关键指标和核心视觉效果 */
import React, { useEffect, useState } from 'react';
import { ArrowRight, Activity, Zap, Server, ChevronRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { HeroCoreVisual } from './Visuals';

// --- System Log Component ---
const SystemLog = () => {
  const { t } = useLanguage();
  const [logs, setLogs] = useState<string[]>([]);

  useEffect(() => {
    // Initialize with translated logs
    setLogs(t.hero.logs.slice(0, 1));

    let i = 1;
    const interval = setInterval(() => {
      if (i < t.hero.logs.length) {
        setLogs(prev => [...prev.slice(-4), t.hero.logs[i]]);
        i++;
      } else {
        // Random updates
        const updates = ['PING: 14ms', 'BLOCK_HEIGHT: 1948201', 'NEW_PEER_CONNECTED', 'AI_TASK_EXECUTED', 'MEM_POOL: OK'];
        setLogs(prev => [...prev.slice(-4), updates[Math.floor(Math.random() * updates.length)]]);
      }
    }, 1500);
    return () => clearInterval(interval);
  }, [t.hero.logs]);

  return (
    <div className="font-mono text-[10px] text-electric-blue/70 border-l border-electric-blue/20 pl-4 py-2 h-24 flex flex-col justify-end overflow-hidden select-none">
      {logs.map((log, idx) => (
        <div key={idx} className="opacity-70 animate-pulse">
          <span className="text-hermes-orange mr-2">{'>'}</span>{log}
        </div>
      ))}
    </div>
  );
};

// --- Live Metrics Bar ---
const MetricsBar = () => {
  const { t } = useLanguage();
  return (
    <div className="mt-12 pt-6 border-t border-white/5 grid grid-cols-3 gap-4 lg:gap-12 backdrop-blur-sm bg-black/20">
      <div className="flex flex-col group cursor-default">
        <span className="text-[10px] text-slate-500 uppercase tracking-wider mb-1 flex items-center gap-1 group-hover:text-electric-blue transition-colors">
          <Activity className="w-3 h-3 text-electric-blue" /> {t.hero.metrics.load}
        </span>
        <span className="text-xl font-display font-bold text-white group-hover:text-electric-blue transition-colors">42%</span>
      </div>
      <div className="flex flex-col group cursor-default">
        <span className="text-[10px] text-slate-500 uppercase tracking-wider mb-1 flex items-center gap-1 group-hover:text-hermes-orange transition-colors">
          <Zap className="w-3 h-3 text-hermes-orange" /> {t.hero.metrics.tps}
        </span>
        <span className="text-xl font-display font-bold text-white group-hover:text-hermes-orange transition-colors">12,402</span>
      </div>
      <div className="flex flex-col group cursor-default">
        <span className="text-[10px] text-slate-500 uppercase tracking-wider mb-1 flex items-center gap-1 group-hover:text-purple-400 transition-colors">
          <Server className="w-3 h-3 text-purple-400" /> {t.hero.metrics.nodes}
        </span>
        <span className="text-xl font-display font-bold text-white group-hover:text-purple-400 transition-colors">8,991</span>
      </div>
    </div>
  )
}

const Hero: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-12 overflow-hidden bg-cyber-black selection:bg-electric-blue/30">
      {/* Dynamic Background Grid */}
      <div className="absolute inset-0 bg-[size:50px_50px] bg-grid-pattern opacity-[0.03] pointer-events-none" />
      <div className="absolute top-0 right-0 w-2/3 h-2/3 bg-electric-blue/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-24">

          {/* Left: Content */}
          <div className="flex-1 text-left relative">
            {/* Decorative Top Line */}
            <div className="absolute -top-10 left-0 w-20 h-[1px] bg-electric-blue/50 shadow-[0_0_10px_#00f3ff]" />

            {/* Cyber Badge */}
            <div className="inline-flex items-center gap-3 px-3 py-1.5 rounded bg-white/[0.03] border border-white/10 backdrop-blur-sm mb-8 group cursor-default hover:border-hermes-orange/50 transition-colors">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              <span className="text-xs font-mono text-slate-300 tracking-wider uppercase group-hover:text-white transition-colors">{t.hero.status}</span>
              <div className="h-3 w-[1px] bg-white/20 mx-1" />
              <span className="text-xs font-mono text-electric-blue shadow-electric-blue">v2.5.0</span>
            </div>

            {/* Liquid Metal Gradient Text */}
            <h1 className="text-4xl lg:text-6xl font-display font-bold tracking-tight mb-4 text-white leading-[1.1]">
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-slate-500 drop-shadow-sm">
                {t.hero.subtitle}
              </span>
            </h1>

            <p className="text-lg lg:text-xl text-slate-400 mb-2 font-light border-l-2 border-hermes-orange pl-4 max-w-2xl">
              {t.hero.microCopy}
            </p>

            <p className="text-xs font-mono text-electric-blue/60 mb-10 uppercase tracking-[0.2em] pl-4.5">
              {t.hero.englishSubtitle}
            </p>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mb-12">
              {/* High-End Cyber Button */}
              <button className="relative group px-8 py-4 bg-transparent font-bold font-mono rounded-sm transition-all cursor-hover overflow-hidden">
                {/* Button Borders */}
                <div className="absolute inset-0 border border-white/20 group-hover:border-hermes-orange/80 transition-colors duration-300" />

                {/* Fill Effect */}
                <div className="absolute inset-0 bg-white group-hover:bg-hermes-orange/10 transition-all duration-300 transform scale-x-0 group-hover:scale-x-100 origin-left" />

                {/* Corner Accents */}
                <div className="absolute top-0 left-0 w-1 h-1 bg-white group-hover:bg-hermes-orange transition-colors" />
                <div className="absolute bottom-0 right-0 w-1 h-1 bg-white group-hover:bg-hermes-orange transition-colors" />

                <span className="relative flex items-center gap-3 z-10 text-white group-hover:text-hermes-orange transition-colors">
                  {t.hero.cta}
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </button>

              <div className="hidden md:block">
                <SystemLog />
              </div>
            </div>

            <MetricsBar />
          </div>

          {/* Right: Visual */}
          <div className="flex-1 w-full max-w-[600px] lg:max-w-none relative perspective-[1000px]">
            <div className="transform transition-transform duration-500 hover:rotate-y-2 hover:rotate-x-2">
              <HeroCoreVisual />
            </div>

            {/* Decorative Corner Brackets */}
            <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-electric-blue/30" />
            <div className="absolute bottom-0 left-0 w-8 h-8 border-b border-l border-electric-blue/30" />
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;