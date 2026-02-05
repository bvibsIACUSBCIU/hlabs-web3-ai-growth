/** 应用程序主入口，协调全局布局和上下文提供者 */
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BusinessModules from './components/BusinessModules';
import ComparisonSection from './components/ComparisonSection';
import Partners from './components/Partners';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import { LanguageProvider } from './contexts/LanguageContext';

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-cyber-black text-white font-sans selection:bg-hermes-orange/30 selection:text-white cursor-none">
        <CustomCursor />
        <Navbar />
        <main>
          <Hero />
          {/* New Module Section */}
          <BusinessModules />
          <ComparisonSection />
          {/* New Partners Section */}
          <Partners />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
};

export default App;