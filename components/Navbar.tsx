/** 顶部导航栏，支持滚动透明效果、多语言切换和移动端菜单 */
import React, { useState, useEffect } from 'react';
import { Menu, X, Globe, Terminal, ChevronDown } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleLanguage = () => {
    setLanguage(language === 'zh' ? 'en' : 'zh');
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${isScrolled
        ? 'bg-cyber-black/95 backdrop-blur-md border-white/10 py-3 shadow-lg'
        : 'bg-transparent border-transparent py-6'
      }`}>
      <div className="container mx-auto px-4 lg:px-8 flex items-center justify-between">
        {/* Logo - Enhanced with Hermes Orange */}
        <div className="flex items-center gap-3 cursor-pointer group cursor-hover">
          <div className="w-9 h-9 relative flex items-center justify-center">
            {/* The Logo Background - Now predominantly Hermes Orange */}
            <div className="absolute inset-0 bg-gradient-to-tr from-hermes-orange via-hermes-orange to-amber-500 rounded transform rotate-45 group-hover:rotate-0 transition-transform duration-500 opacity-90 shadow-[0_0_15px_rgba(243,112,33,0.4)]" />
            <div className="absolute inset-[2px] bg-black rounded transform rotate-45 group-hover:rotate-0 transition-transform duration-500" />
            {/* The H - Orange */}
            <span className="relative font-display font-bold text-hermes-orange text-lg">H</span>
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-lg font-display font-bold tracking-tight text-white group-hover:text-hermes-orange transition-colors">HLabs</span>
            <span className="text-[9px] font-mono text-slate-500 tracking-widest uppercase group-hover:text-white transition-colors">Intelligence</span>
          </div>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-10">
          <div className="flex gap-8 text-xs font-mono font-medium text-slate-400 uppercase tracking-widest">
            {t.nav.items.map((item, idx) => (
              <a key={idx} href="#" className="hover:text-white transition-colors relative group/link cursor-hover">
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-hermes-orange group-hover/link:w-full transition-all duration-300" />
              </a>
            ))}
          </div>

          <div className="h-4 w-[1px] bg-white/20" />

          <div className="flex gap-4">
            {/* Language Toggle */}
            <button
              onClick={toggleLanguage}
              className="text-slate-400 hover:text-white transition-colors flex items-center gap-1 font-mono text-xs cursor-hover"
            >
              <Globe className="w-3 h-3" />
              <span>{language === 'zh' ? 'EN' : 'CN'}</span>
            </button>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white cursor-hover"
          onClick={() => setIsMobileOpen(!isMobileOpen)}
        >
          {isMobileOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileOpen && (
        <div className="absolute top-full left-0 w-full bg-cyber-black border-b border-white/10 p-6 flex flex-col gap-4 md:hidden">
          {t.nav.items.map((item, idx) => (
            <a key={idx} href="#" className="text-slate-300 hover:text-hermes-orange py-2 font-mono uppercase cursor-hover">{item}</a>
          ))}
          <div className="flex items-center gap-4 py-2 border-t border-white/10 mt-2 pt-4">
            <button onClick={toggleLanguage} className="text-slate-300 flex items-center gap-2 cursor-hover">
              <Globe className="w-4 h-4" /> {language === 'zh' ? 'Switch to English' : '切换中文'}
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;