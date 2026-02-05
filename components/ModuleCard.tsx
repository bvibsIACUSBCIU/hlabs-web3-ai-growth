/** 用于展示业务模块信息的卡片组件，包含视觉效果和简要说明 */
import React from 'react';
import { ArrowRight, Minus } from 'lucide-react';
import { ModuleData } from '../types';
import { HbotVisual, KolVisual, TechVisual } from './Visuals';

interface ModuleCardProps {
  data: ModuleData;
}

const ModuleCard: React.FC<ModuleCardProps> = ({ data }) => {
  const Icon = data.icon;

  const renderVisual = () => {
    switch (data.id) {
      case 'hbot': return <HbotVisual />;
      case 'kol': return <KolVisual />;
      case 'htech': return <TechVisual />;
      default: return null;
    }
  };

  return (
    <div className="group relative rounded-xl bg-black/60 border border-electric-blue/30 overflow-hidden transition-all duration-300 hover:border-electric-blue hover:shadow-[0_0_20px_rgba(0,243,255,0.2)]">
      {/* Header Bar */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-electric-blue/20 bg-electric-blue/5">
        <div className="text-sm font-bold text-white tracking-wide">{data.title}</div>
        <Minus className="w-4 h-4 text-electric-blue/50" />
      </div>

      <div className="p-5 flex flex-col h-full">
        {/* Visual */}
        <div className="mb-5 w-full shadow-inner">
          {renderVisual()}
        </div>

        {/* Subtitle */}
        <p className="text-xs font-mono text-electric-blue mb-4 uppercase tracking-wider">{data.subtitle}</p>

        {/* Value Prop */}
        <div className="mb-4 text-sm text-slate-300 leading-relaxed"
          dangerouslySetInnerHTML={{ __html: data.valueProp }} />

        {/* Features - Compact */}
        <ul className="mb-6 space-y-2 flex-grow">
          {data.highlights.slice(0, 3).map((item, idx) => (
            <li key={idx} className="flex items-start text-xs text-slate-400">
              <span className="text-electric-blue mr-2">›</span>
              {item}
            </li>
          ))}
        </ul>

        {/* Glow Line at bottom */}
        <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-electric-blue to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>
    </div>
  );
};

export default ModuleCard;