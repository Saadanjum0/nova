import React, { useEffect, useState } from "react";
import Spline from '@splinetool/react-spline';
import { ArrowRight, Zap, Brain } from "lucide-react";

const HeroSection = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="min-h-screen flex items-center bg-black pt-20">
      <div className="dark-full-container">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
            
            {/* Left Content */}
            <div className={`space-y-8 ${isLoaded ? 'animate-fade-in' : 'opacity-0'}`}>
              <div className="space-y-4">
                <div className="flex items-center space-x-2 text-brand-primary">
                  <Brain size={24} />
                  <span className="nav-text">AI-Powered Solutions</span>
                </div>
                
                <h1 className="display-huge text-white leading-tight">
                  The Future of 
                  <span className="text-brand-primary block">AI-Powered</span>
                  Business Solutions
                </h1>
                
                <p className="body-large text-gray-300 max-w-lg">
                  Where Artificial Intelligence meets real results. Transform your business with our cutting-edge social media automation and intelligent voice agents.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <button className="btn-primary flex items-center justify-center gap-2">
                  Start Your AI Journey
                  <ArrowRight size={20} />
                </button>
                <button className="btn-secondary flex items-center justify-center gap-2">
                  <Zap size={20} />
                  See Demo
                </button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-8 pt-8 border-t border-gray-800">
                <div>
                  <div className="display-medium text-brand-primary">24/7</div>
                  <div className="body-small text-gray-400">AI Operations</div>
                </div>
                <div>
                  <div className="display-medium text-brand-primary">500%</div>
                  <div className="body-small text-gray-400">Growth Average</div>
                </div>
                <div>
                  <div className="display-medium text-brand-primary">∞</div>
                  <div className="body-small text-gray-400">Scalability</div>
                </div>
              </div>
            </div>

            {/* Right 3D Content */}
            <div className="flex justify-center items-center">
              <div className="w-full max-w-[700px] h-[700px] relative overflow-visible">
                <Spline 
                  scene="https://prod.spline.design/NbVmy6DPLhY-5Lvg/scene.splinecode"
                  className="w-full h-full"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;