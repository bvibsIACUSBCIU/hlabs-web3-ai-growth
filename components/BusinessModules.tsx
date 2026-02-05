/** 展示核心业务模块（HBOT, KOL 矩阵, H-Tech）的详细信息和视觉效果 */
import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { HbotVisual, KolVisual, TechVisual } from './Visuals';
import { useLanguage } from '../contexts/LanguageContext';

const BusinessModules: React.FC = () => {
    const { t } = useLanguage();
    const modules = t.modules.list;

    const Module1Icon = modules[0].icon;
    const Module2Icon = modules[1].icon;
    const Module3Icon = modules[2].icon;

    return (
        <section className="relative py-32 bg-cyber-black overflow-hidden">
            {/* Background Neural Line (The "Spine") */}
            <div className="absolute left-[20px] md:left-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-white/20 to-transparent hidden md:block" />

            {/* Moving Data Packet on Spine */}
            <div className="absolute left-[20px] md:left-1/2 top-0 w-[2px] h-[100px] bg-gradient-to-b from-transparent via-electric-blue to-transparent animate-data-stream hidden md:block" />

            <div className="container mx-auto px-4 lg:px-8 relative z-10">
                <div className="text-center mb-24 relative">
                    <div className="inline-block px-4 py-1 mb-4 border border-electric-blue/30 rounded-full bg-electric-blue/5 backdrop-blur-md">
                        <span className="text-xs font-mono text-electric-blue tracking-[0.2em] uppercase">Core Architecture</span>
                    </div>
                    <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-6">
                        {t.modules.title}
                    </h2>
                    <p className="max-w-xl mx-auto text-slate-400 font-light font-mono text-xs tracking-wider">
                        {t.modules.subtitle}
                    </p>
                </div>

                <div className="space-y-32">
                    {/* MODULE 1: HBOT (Left Aligned) */}
                    <div className="relative group">
                        <div className="absolute left-[20px] md:left-1/2 top-1/2 -translate-y-1/2 -translate-x-1/2 w-4 h-4 bg-black border border-electric-blue rounded-full z-20 hidden md:block">
                            <div className="absolute inset-0 bg-electric-blue rounded-full animate-ping opacity-20" />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 items-center">
                            <div className="text-right md:text-right order-2 md:order-1 relative">
                                <div className="absolute top-1/2 -right-12 w-12 h-[1px] bg-electric-blue/30 hidden md:block" />

                                <div className="mb-4 flex items-center justify-end gap-3">
                                    <span className="text-electric-blue font-mono text-sm tracking-widest">MODULE_01</span>
                                    <Module1Icon className="w-6 h-6 text-electric-blue" />
                                </div>
                                <h3 className="text-3xl lg:text-4xl font-bold text-white mb-4 group-hover:text-electric-blue transition-colors duration-300">{modules[0].title}</h3>
                                <p className="text-slate-400 mb-6 text-lg leading-relaxed" dangerouslySetInnerHTML={{ __html: modules[0].valueProp }} />
                                <ul className="inline-flex flex-col items-end gap-2 text-sm text-slate-300 font-mono mb-8">
                                    {modules[0].highlights.map((item, i) => (
                                        <li key={i}>{item} <span className="text-electric-blue">///</span></li>
                                    ))}
                                </ul>
                                <div>
                                    <button className="text-white hover:text-electric-blue border-b border-transparent hover:border-electric-blue transition-all pb-1 flex items-center gap-2 ml-auto cursor-hover">
                                        {modules[0].ctaText} <ArrowUpRight className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                            <div className="order-1 md:order-2">
                                <div className="h-[300px] w-full rounded-2xl bg-slate-900/50 border border-white/5 p-2 backdrop-blur-sm relative overflow-hidden group-hover:border-electric-blue/30 transition-all duration-500 shadow-2xl">
                                    <div className="absolute top-0 right-0 w-20 h-20 bg-electric-blue/10 blur-2xl rounded-full" />
                                    <HbotVisual />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* MODULE 2: KOL MATRIX (Right Aligned) */}
                    <div className="relative group">
                        <div className="absolute left-[20px] md:left-1/2 top-1/2 -translate-y-1/2 -translate-x-1/2 w-4 h-4 bg-black border border-hermes-orange rounded-full z-20 hidden md:block">
                            <div className="absolute inset-0 bg-hermes-orange rounded-full animate-ping opacity-20" />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 items-center">
                            <div className="order-1">
                                <div className="h-[300px] w-full rounded-2xl bg-slate-900/50 border border-white/5 p-2 backdrop-blur-sm relative overflow-hidden group-hover:border-hermes-orange/30 transition-all duration-500 shadow-2xl">
                                    <div className="absolute bottom-0 left-0 w-20 h-20 bg-hermes-orange/10 blur-2xl rounded-full" />
                                    <KolVisual />
                                </div>
                            </div>
                            <div className="text-left order-2 relative">
                                <div className="absolute top-1/2 -left-12 w-12 h-[1px] bg-hermes-orange/30 hidden md:block" />

                                <div className="mb-4 flex items-center gap-3">
                                    <Module2Icon className="w-6 h-6 text-hermes-orange" />
                                    <span className="text-hermes-orange font-mono text-sm tracking-widest">MODULE_02</span>
                                </div>
                                <h3 className="text-3xl lg:text-4xl font-bold text-white mb-4 group-hover:text-hermes-orange transition-colors duration-300">{modules[1].title}</h3>
                                <p className="text-slate-400 mb-6 text-lg leading-relaxed" dangerouslySetInnerHTML={{ __html: modules[1].valueProp }} />
                                <ul className="flex flex-col gap-2 text-sm text-slate-300 font-mono mb-8">
                                    {modules[1].highlights.map((item, i) => (
                                        <li key={i}><span className="text-hermes-orange">///</span> {item}</li>
                                    ))}
                                </ul>
                                <div>
                                    <button className="text-white hover:text-hermes-orange border-b border-transparent hover:border-hermes-orange transition-all pb-1 flex items-center gap-2 cursor-hover">
                                        {modules[1].ctaText} <ArrowUpRight className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* MODULE 3: H-TECH (Left Aligned) */}
                    <div className="relative group">
                        <div className="absolute left-[20px] md:left-1/2 top-1/2 -translate-y-1/2 -translate-x-1/2 w-4 h-4 bg-black border border-purple-500 rounded-full z-20 hidden md:block">
                            <div className="absolute inset-0 bg-purple-500 rounded-full animate-ping opacity-20" />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 items-center">
                            <div className="text-right md:text-right order-2 md:order-1 relative">
                                <div className="absolute top-1/2 -right-12 w-12 h-[1px] bg-purple-500/30 hidden md:block" />

                                <div className="mb-4 flex items-center justify-end gap-3">
                                    <span className="text-purple-400 font-mono text-sm tracking-widest">MODULE_03</span>
                                    <Module3Icon className="w-6 h-6 text-purple-400" />
                                </div>
                                <h3 className="text-3xl lg:text-4xl font-bold text-white mb-4 group-hover:text-purple-400 transition-colors duration-300">{modules[2].title}</h3>
                                <p className="text-slate-400 mb-6 text-lg leading-relaxed" dangerouslySetInnerHTML={{ __html: modules[2].valueProp }} />
                                <ul className="inline-flex flex-col items-end gap-2 text-sm text-slate-300 font-mono mb-8">
                                    {modules[2].highlights.map((item, i) => (
                                        <li key={i}>{item} <span className="text-purple-400">///</span></li>
                                    ))}
                                </ul>
                                <div>
                                    <button className="text-white hover:text-purple-400 border-b border-transparent hover:border-purple-400 transition-all pb-1 flex items-center gap-2 ml-auto cursor-hover">
                                        {modules[2].ctaText} <ArrowUpRight className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                            <div className="order-1 md:order-2">
                                <div className="h-[300px] w-full rounded-2xl bg-slate-900/50 border border-white/5 p-2 backdrop-blur-sm relative overflow-hidden group-hover:border-purple-500/30 transition-all duration-500 shadow-2xl">
                                    <div className="absolute top-0 right-0 w-20 h-20 bg-purple-500/10 blur-2xl rounded-full" />
                                    <TechVisual />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default BusinessModules;