import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Spline from '@splinetool/react-spline';
import { ArrowRight, Play, Brain } from "lucide-react";

const HeroSection = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="min-h-screen flex items-center bg-bg-primary pt-20">
      <div className="dark-full-container">
        <div className="max-w-7xl mx-auto">
          <div className="hero-grid">
            
            {/* Left Content - Professional and focused */}
            <div className={`space-y-8 pr-8 ${isLoaded ? 'animate-fade-in' : 'opacity-0'}`}>
              <div className="space-y-6">
                <div className="flex items-center space-x-3 text-brand-primary">
                  <Brain size={24} />
                  <span className="body-small uppercase tracking-wider">
                    AI-Powered Solutions
                  </span>
                </div>
                
                <h1 className="display-huge text-text-primary leading-tight">
                  AI That Actually Works
                  <span className="text-brand-primary block">for Your Business</span>
                </h1>
                
                <p className="body-large text-text-secondary max-w-lg leading-relaxed">
                  Automate social media management and customer calls with intelligent AI agents.
                </p>
              </div>

              {/* CTAs - Clean and focused */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link to="/services" className="btn-primary flex items-center justify-center gap-3">
                  View Services
                  <ArrowRight size={18} />
                </Link>
                <Link to="/about#contact" className="btn-secondary flex items-center justify-center gap-3">
                  <Play size={18} />
                  Book Demo
                </Link>
              </div>

              {/* Key Metrics - Professional presentation */}
              <div className="metrics-grid pt-12 border-t border-border-subtle">
                <div className="metric-item">
                  <div className="metric-value">127%</div>
                  <div className="metric-label">Avg Engagement Increase</div>
                </div>
                <div className="metric-item">
                  <div className="metric-value">2,847</div>
                  <div className="metric-label">Calls Handled Weekly</div>
                </div>
                <div className="metric-item">
                  <div className="metric-value">24/7</div>
                  <div className="metric-label">Automated Operations</div>
                </div>
              </div>
            </div>

            {/* Right 3D Content - Neural Network ONLY */}
            <div className="flex justify-center items-center relative">
              {!isLoaded && (
                <div className="absolute inset-0 flex items-center justify-center z-10">
                  <div className="text-text-muted text-center">
                    <div className="loading-professional">Loading neural network</div>
                  </div>
                </div>
              )}
              
              <div className="spline-container w-full max-w-[650px] h-[650px] md:max-w-[650px] md:h-[650px] relative overflow-visible">
                <Spline 
                  scene="https://prod.spline.design/NbVmy6DPLhY-5Lvg/scene.splinecode"
                  className="w-full h-full"
                  onLoad={() => setIsLoaded(true)}
                  style={{
                    width: '100%',
                    height: '100%',
                    touchAction: 'auto' // Enable touch interactions
                  }}
                />
              </div>

              {/* Neural Activity indicator */}
              <div className="absolute -bottom-6 -left-6 bg-bg-secondary border border-border-subtle p-4 hidden md:block">
                <div className="text-xs text-text-muted uppercase tracking-wider">Neural Activity</div>
                <div className="text-brand-primary font-semibold text-lg">98.7%</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;