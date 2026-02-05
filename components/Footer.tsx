/** 页面底部组件，包含版权信息、友情链接和动态神经背景 */
import React, { useEffect, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const NeuralBackground: React.FC = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  // Generate random nodes
  const nodes = Array.from({ length: 15 }).map((_, i) => ({
    cx: Math.random() * 100,
    cy: Math.random() * 100,
    r: Math.random() * 2 + 1,
    duration: Math.random() * 10 + 10,
    delay: Math.random() * 5
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20 z-0">
      <svg className="w-full h-full" preserveAspectRatio="none">
        {/* Connections */}
        <g stroke="#f37021" strokeWidth="0.5" strokeOpacity="0.3">
          {nodes.map((node, i) => (
            nodes.slice(i + 1, i + 3).map((target, j) => (
              <line
                key={`${i}-${j}`}
                x1={`${node.cx}%`}
                y1={`${node.cy}%`}
                x2={`${target.cx}%`}
                y2={`${target.cy}%`}
                className="animate-pulse"
              >
                <animate attributeName="opacity" values="0.1;0.5;0.1" dur={`${Math.random() * 3 + 2}s`} repeatCount="indefinite" />
              </line>
            ))
          ))}
        </g>

        {/* Nodes */}
        {nodes.map((node, i) => (
          <circle key={i} cx={`${node.cx}%`} cy={`${node.cy}%`} r={node.r} fill="#00f3ff">
            <animate
              attributeName="opacity"
              values="0.2;0.8;0.2"
              dur={`${Math.random() * 3 + 2}s`}
              repeatCount="indefinite"
            />
            <animateTransform
              attributeName="transform"
              type="translate"
              values="-2 -2; 2 2; -2 -2"
              dur={`${node.duration}s`}
              repeatCount="indefinite"
              additive="sum"
            />
          </circle>
        ))}
      </svg>
      {/* Gradient Fade Out */}
      <div className="absolute inset-0 bg-gradient-to-t from-cyber-black via-transparent to-transparent" />
    </div>
  );
};

const Footer: React.FC = () => {
  const { t, language } = useLanguage();

  return (
    <footer className="border-t border-white/5 bg-cyber-black py-12 relative overflow-hidden">
      <NeuralBackground />

      <div className="container mx-auto px-4 text-center relative z-10">
        <div className="mb-6 flex justify-center items-center gap-2 cursor-hover group">
          <div className="w-8 h-8 relative flex items-center justify-center">
            <div className="absolute inset-0 bg-hermes-orange/20 rounded-full animate-ping opacity-20 group-hover:opacity-40" />
            <div className="w-6 h-6 bg-slate-800 border border-white/10 rounded flex items-center justify-center font-bold text-xs text-slate-400 group-hover:border-hermes-orange/50 group-hover:text-hermes-orange transition-colors">H</div>
          </div>
          <span className="text-slate-300 font-bold text-lg tracking-tight group-hover:text-white transition-colors">HLabs</span>
        </div>

        <p className="text-slate-500 text-sm mb-6 max-w-md mx-auto">
          {language === 'zh' ? '由去中心化神经网络驱动' : 'Powered by Decentralized Neural Networks'}
        </p>

        <p className="text-slate-600 text-sm mb-6">
          © {new Date().getFullYear()} HLabs. {t.footer.rights}.
        </p>

        <div className="flex justify-center gap-8 text-xs text-slate-500 font-mono uppercase tracking-widest">
          {t.footer.links.map((link, i) => (
            <a key={i} href="#" className="hover:text-electric-blue transition-colors cursor-hover relative group">
              {link}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-electric-blue group-hover:w-full transition-all duration-300" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;