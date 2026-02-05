/** 展示核心协议（自动化、分发、基建）三位一体结构的模块 */
import React from 'react';
import ModuleCard from './ModuleCard';
import { useLanguage } from '../contexts/LanguageContext';

const TrinitySection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="relative py-24 bg-cyber-black">
      {/* Grid Background Overlay */}
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            The <span className="text-transparent bg-clip-text bg-gradient-to-r from-electric-blue to-white">Trinity</span> Protocol
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto font-mono text-sm">
            /// AUTOMATION • DISTRIBUTION • INFRASTRUCTURE
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {t.modules.list.map((module) => (
            <ModuleCard key={module.id} data={module} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrinitySection;