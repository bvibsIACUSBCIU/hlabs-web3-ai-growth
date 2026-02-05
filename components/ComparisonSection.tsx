/** 传统模式与 HLabs AI 治理方案的对比展示组件 */
import React from 'react';
import { XCircle, CheckCircle } from 'lucide-react';
import { ChaosVisual, OrderVisual } from './Visuals';
import { useLanguage } from '../contexts/LanguageContext';

const ComparisonSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="py-24 relative bg-black">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-2xl md:text-3xl font-bold mb-2">{t.comparison.title}</h2>
          <div className="w-20 h-1 bg-hermes-orange mx-auto rounded"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Left: Pain Point */}
          <div className="relative rounded-2xl border border-red-500/20 bg-slate-900/50 p-1 overflow-hidden group hover:border-red-500/40 transition-colors">
            <div className="absolute top-4 right-4 z-10">
              <XCircle className="w-8 h-8 text-red-500" />
            </div>
            <div className="p-6 h-full flex flex-col">
              <h3 className="text-xl font-bold text-slate-200 mb-4">{t.comparison.pain.title}</h3>
              <p className="text-slate-400 text-sm mb-6">{t.comparison.pain.desc}</p>
              <div className="flex-grow rounded-xl overflow-hidden border border-red-500/10 relative">
                <ChaosVisual />
                <div className="absolute bottom-2 left-2 px-2 py-0.5 bg-red-900/80 text-red-300 text-[9px] font-mono border border-red-500/30 rounded">
                  {t.comparison.pain.label}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Solution */}
          <div className="relative rounded-2xl border border-electric-blue/50 bg-slate-900/50 p-1 overflow-hidden shadow-[0_0_30px_rgba(0,243,255,0.1)] group hover:shadow-[0_0_50px_rgba(0,243,255,0.2)] transition-shadow">
            <div className="absolute top-4 right-4 z-10">
              <CheckCircle className="w-8 h-8 text-green-400" />
            </div>
            <div className="p-6 h-full flex flex-col">
              <h3 className="text-xl font-bold text-white mb-4">{t.comparison.solution.title}</h3>
              <p className="text-slate-300 text-sm mb-6">{t.comparison.solution.desc}</p>
              <div className="flex-grow rounded-xl overflow-hidden border border-electric-blue/30 relative">
                <OrderVisual />
                <div className="absolute bottom-2 left-2 px-2 py-0.5 bg-green-900/80 text-green-300 text-[9px] font-mono border border-green-500/30 rounded">
                  {t.comparison.solution.label}
                </div>
              </div>
            </div>
            {/* Active glow border effect */}
            <div className="absolute inset-0 border border-electric-blue/20 rounded-2xl pointer-events-none" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ComparisonSection;