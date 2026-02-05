/** 展示战略合作伙伴及媒体机构的模块，带有动态科技感背景 */
import React, { useEffect, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const CyberNeuralBackground: React.FC = () => {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    // Create a mesh of nodes that span the width
    const nodes = Array.from({ length: 25 }).map((_, i) => ({
        cx: Math.random() * 100,
        cy: Math.random() * 80 + 10,
        r: Math.random() * 1.5 + 0.5,
    }));

    return (
        <div className="absolute inset-0 pointer-events-none overflow-hidden bg-[radial-gradient(ellipse_at_top,_#0b1221_0%,_#000000_100%)]">
            {/* Cyber Grid Perspective at Bottom */}
            <div className="absolute bottom-0 left-[-50%] w-[200%] h-[200px] bg-[linear-gradient(transparent_0%,rgba(0,243,255,0.05)_50%,rgba(0,243,255,0.02)_100%)]"
                style={{ transform: 'perspective(500px) rotateX(60deg)' }}>
                <div className="w-full h-full bg-[size:40px_40px] bg-[linear-gradient(to_right,rgba(0,243,255,0.1)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,243,255,0.1)_1px,transparent_1px)] animate-[data-stream_20s_linear_infinite]" />
            </div>

            {/* Random vertical data beams */}
            <div className="absolute inset-0 flex justify-around opacity-20">
                <div className="w-[1px] h-full bg-gradient-to-b from-transparent via-electric-blue to-transparent animate-[scan_5s_linear_infinite] delay-100" />
                <div className="w-[1px] h-full bg-gradient-to-b from-transparent via-electric-blue to-transparent animate-[scan_7s_linear_infinite] delay-500" />
                <div className="w-[1px] h-full bg-gradient-to-b from-transparent via-hermes-orange to-transparent animate-[scan_6s_linear_infinite] delay-1000" />
            </div>

            <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
                <defs>
                    <linearGradient id="cyber-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#00f3ff" stopOpacity="0" />
                        <stop offset="50%" stopColor="#00f3ff" stopOpacity="0.8" />
                        <stop offset="100%" stopColor="#00f3ff" stopOpacity="0" />
                    </linearGradient>
                    <filter id="glow">
                        <feGaussianBlur stdDeviation="2" result="coloredBlur" />
                        <feMerge>
                            <feMergeNode in="coloredBlur" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>
                </defs>

                {/* Dynamic Connecting Lines */}
                {nodes.map((node, i) => {
                    // Connect to nearby nodes to form a mesh
                    const targets = nodes.slice(i + 1, i + 4);
                    return targets.map((target, j) => (
                        <line
                            key={`l-${i}-${j}`}
                            x1={`${node.cx}%`}
                            y1={`${node.cy}%`}
                            x2={`${target.cx}%`}
                            y2={`${target.cy}%`}
                            stroke="url(#cyber-grad)"
                            strokeWidth={Math.random() > 0.5 ? "0.8" : "0.3"}
                            className="opacity-40"
                        >
                            <animate attributeName="stroke-opacity" values="0.1;0.6;0.1" dur={`${2 + Math.random() * 3}s`} repeatCount="indefinite" />
                        </line>
                    ));
                })}

                {/* Glowing Nodes */}
                {nodes.map((node, i) => (
                    <circle key={`n-${i}`} cx={`${node.cx}%`} cy={`${node.cy}%`} r={node.r} fill="#fff" filter="url(#glow)">
                        <animate attributeName="opacity" values="0.2;1;0.2" dur={`${Math.random() * 3 + 1}s`} repeatCount="indefinite" />
                    </circle>
                ))}
            </svg>
        </div>
    );
};

const Partners: React.FC = () => {
    const { t } = useLanguage();

    const partners = [
        'BINANCE LABS', 'POLYGON STUDIOS', 'CHAINLINK', 'ARBITRUM',
        'OPTIMISM', 'CONSENYSS', 'A16Z CRYPTO', 'SEQUOIA'
    ];

    const media = [
        'COINDESK', 'COINTELEGRAPH', 'BLOCKWORKS', 'THE BLOCK',
        'DECRYPT', 'TECHCRUNCH', 'BLOOMBERG', 'FORBES'
    ];

    return (
        <section className="py-20 border-t border-white/5 bg-black relative overflow-hidden">
            {/* New Dynamic Background */}
            <CyberNeuralBackground />

            {/* Decorative Top Scan Line */}
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-electric-blue/50 to-transparent shadow-[0_0_10px_#00f3ff]" />

            <div className="container mx-auto px-4 lg:px-8 relative z-10">

                {/* Strategic Partners */}
                <div className="mb-16">
                    <div className="flex items-center gap-4 mb-8">
                        <div className="h-[2px] w-8 bg-hermes-orange shadow-[0_0_8px_#f37021]" />
                        <h4 className="font-mono text-sm text-hermes-orange tracking-widest uppercase drop-shadow-[0_0_5px_rgba(243,112,33,0.5)]">{t.partners.strategic}</h4>
                        <div className="h-[1px] flex-grow bg-gradient-to-r from-white/20 to-transparent" />
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {partners.map((partner, idx) => (
                            <div key={idx} className="h-16 border border-white/5 bg-cyber-black/40 backdrop-blur-md flex items-center justify-center relative group overflow-hidden hover:bg-white/[0.02] transition-colors cursor-hover select-none z-10">
                                {/* Corner Accents - Cyber Style */}
                                <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-white/20 group-hover:border-electric-blue group-hover:shadow-[0_0_5px_#00f3ff] transition-all duration-300" />
                                <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-white/20 group-hover:border-electric-blue group-hover:shadow-[0_0_5px_#00f3ff] transition-all duration-300" />
                                <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-transparent group-hover:border-hermes-orange/50 transition-colors" />
                                <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-transparent group-hover:border-hermes-orange/50 transition-colors" />

                                <span className="font-display font-bold text-slate-500 group-hover:text-white transition-colors tracking-wide text-lg relative z-20 group-hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]">
                                    {partner}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Strategic Media */}
                <div>
                    <div className="flex items-center gap-4 mb-8">
                        <div className="h-[2px] w-8 bg-electric-blue shadow-[0_0_8px_#00f3ff]" />
                        <h4 className="font-mono text-sm text-electric-blue tracking-widest uppercase drop-shadow-[0_0_5px_rgba(0,243,255,0.5)]">{t.partners.media}</h4>
                        <div className="h-[1px] flex-grow bg-gradient-to-r from-white/20 to-transparent" />
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {media.map((item, idx) => (
                            <div key={idx} className="h-14 flex items-center justify-center opacity-60 hover:opacity-100 transition-opacity grayscale hover:grayscale-0 cursor-hover select-none relative group">
                                <span className="font-sans font-semibold text-slate-300 text-sm tracking-widest border-b border-transparent group-hover:border-electric-blue pb-1 transition-all z-10 group-hover:text-electric-blue group-hover:drop-shadow-[0_0_5px_rgba(0,243,255,0.4)]">
                                    {item}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Partners;