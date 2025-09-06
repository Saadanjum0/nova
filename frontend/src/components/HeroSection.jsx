import React, { useEffect, useState } from "react";
import Spline from '@splinetool/react-spline';
import { ArrowRight, Zap, Brain, Play } from "lucide-react";
import InteractiveVoiceWave from "./InteractiveVoiceWave";

const HeroSection = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [logoClickCount, setLogoClickCount] = useState(0);
  const [showEasterEgg, setShowEasterEgg] = useState(false);

  useEffect(() => {
    // Staggered loading for more human feel
    const timer = setTimeout(() => setIsLoaded(true), 650);
    return () => clearTimeout(timer);
  }, []);

  // Easter egg: Click logo 5 times
  const handleLogoClick = () => {
    setLogoClickCount(prev => prev + 1);
    if (logoClickCount >= 4) {
      setShowEasterEgg(true);
      setTimeout(() => setShowEasterEgg(false), 3000);
      setLogoClickCount(0);
    }
  };

  return (
    <section className="min-h-screen flex items-center bg-bg-primary pt-20">
      <div className="dark-full-container">
        <div className="max-w-7xl mx-auto">
          {/* Intentional 65/35 split for authenticity */}
          <div className="hero-grid">
            
            {/* Left Content - Slightly larger for asymmetry */}
            <div className={`space-y-8 pr-8 ${isLoaded ? 'animate-fade-in' : 'opacity-0'}`}>
              <div className="space-y-6">
                {/* Brand indicator with interactive element */}
                <div 
                  className="flex items-center space-x-3 text-brand-primary cursor-pointer"
                  onClick={handleLogoClick}
                >
                  <Brain size={24} />
                  <span className="nav-text">
                    {showEasterEgg ? "🤖 AI that doesn't sleep (so you can)" : "AI-Powered Solutions"}
                  </span>
                </div>
                
                {/* Hero headline - conversational, not corporate */}
                <h1 className="display-huge text-text-primary leading-tight">
                  Meet the AI that doesn't 
                  <span className="text-brand-primary block">sleep (so you can)</span>
                </h1>
                
                {/* Subheadline - specific and conversational */}
                <p className="body-large text-text-secondary max-w-lg leading-relaxed">
                  We build AI agents that handle your social media and customer calls while you focus on what actually grows your business.
                </p>

                {/* Specific metrics - not generic percentages */}
                <div className="flex items-center space-x-6 pt-4">
                  <div className="text-sm text-text-muted">
                    <span className="text-brand-primary font-semibold">127%</span> average engagement increase
                  </div>
                  <div className="text-sm text-text-muted">
                    <span className="text-brand-primary font-semibold">2,847</span> calls handled last week
                  </div>
                </div>
              </div>

              {/* CTAs - personality instead of generic */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button className="btn-primary flex items-center justify-center gap-3 group">
                  <Play size={18} className="group-hover:scale-110 transition-transform" />
                  See the magic in action
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="btn-secondary flex items-center justify-center gap-3 group">
                  <Zap size={18} />
                  Talk to a human first
                </button>
              </div>

              {/* Voice Wave Visualizer - New interactive element */}
              <div className="pt-8">
                <InteractiveVoiceWave />
              </div>

              {/* Stats - Irregular spacing and personality */}
              <div className="grid grid-cols-3 gap-6 pt-12 border-t border-border-subtle">
                <div className="text-center">
                  <div className="display-medium text-brand-primary font-bold">24/7</div>
                  <div className="body-small text-text-muted">Zero coffee breaks</div>
                </div>
                <div className="text-center transform translate-y-2">
                  <div className="display-medium text-brand-primary font-bold">4min</div>
                  <div className="body-small text-text-muted">Content creation time</div>
                </div>
                <div className="text-center">
                  <div className="display-medium text-brand-primary font-bold">∞</div>
                  <div className="body-small text-text-muted">Patience level</div>
                </div>
              </div>
            </div>

            {/* Right 3D Content - Neural Network */}
            <div className="flex justify-center items-center relative">
              {/* Loading state with personality */}
              {!isLoaded && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-text-muted text-center">
                    <div className="loading-dots">Teaching AI to be less robotic</div>
                  </div>
                </div>
              )}
              
              {/* Main 3D Element */}
              <div className="w-full max-w-[650px] h-[650px] relative overflow-visible">
                <Spline 
                  scene="https://prod.spline.design/NbVmy6DPLhY-5Lvg/scene.splinecode"
                  className="w-full h-full"
                  onLoad={() => setIsLoaded(true)}
                />
              </div>

              {/* Floating metrics overlay - adds depth */}
              <div className="absolute -bottom-8 -left-8 bg-bg-secondary border border-border-subtle p-4 backdrop-blur-sm">
                <div className="text-xs text-text-muted">Neural Activity</div>
                <div className="text-brand-primary font-semibold">98.7% efficiency</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;