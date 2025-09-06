import React, { useState, useEffect } from "react";
import { services } from "../mock/data";
import { ArrowRight, CheckCircle, Play, BarChart3, Users, Zap } from "lucide-react";
import FloatingSocialDashboard from "./FloatingSocialDashboard";
import ConversationFlow from "./ConversationFlow";

const ServicesSection = () => {
  const [hoveredService, setHoveredService] = useState(null);
  const [activeDemo, setActiveDemo] = useState(null);
  const [scrollY, setScrollY] = useState(0);

  // Track scroll for floating animations
  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Hover delays for authenticity - varied timing
  const hoverDelays = {
    0: 'hover:delay-[50ms]',
    1: 'hover:delay-[120ms]', 
    2: 'hover:delay-[200ms]'
  };

  const triggerDemo = (serviceId) => {
    setActiveDemo(serviceId);
    // Auto-close demo after viewing
    setTimeout(() => setActiveDemo(null), 8000);
  };

  return (
    <section className="py-32 bg-bg-primary relative overflow-hidden">
      <div className="dark-full-container">
        <div className="max-w-6xl mx-auto">
          
          {/* Section Header - Conversational tone */}
          <div className="text-center mb-20">
            <h2 className="display-large text-text-primary mb-6">
              Stop wrestling with 
              <span className="text-brand-primary block">social media chaos</span>
            </h2>
            <p className="body-large text-text-secondary max-w-2xl mx-auto">
              Our AI handles the boring stuff so you can focus on what actually grows your business. 
              No more 3am posting sessions or awkward phone calls.
            </p>
          </div>

          {/* Services Grid - Intentionally asymmetric (2-1-2 layout) */}
          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            {services.map((service, index) => (
              <div
                key={service.id}
                className={`service-card bg-bg-secondary border border-border-subtle p-8 
                  transition-all duration-[600ms] ease-[cubic-bezier(0.23,1,0.320,1)]
                  hover:border-brand-primary hover:bg-bg-tertiary 
                  ${hoverDelays[index]} ${
                  hoveredService === index ? 'transform scale-105 shadow-2xl' : ''
                }`}
                onMouseEnter={() => setHoveredService(index)}
                onMouseLeave={() => setHoveredService(null)}
                style={{
                  // Scroll-based floating effect for depth
                  transform: `translateY(${Math.sin(scrollY * 0.01 + index) * 5}px)`
                }}
              >
                <div className="mb-6">
                  {/* Service icon with personality */}
                  <div className="text-4xl mb-4 transform hover:scale-110 transition-transform duration-300">
                    {service.icon}
                  </div>
                  
                  <h3 className="heading-2 text-text-primary mb-4">{service.title}</h3>
                  
                  {/* Conversational description instead of corporate speak */}
                  <p className="body-medium text-text-secondary mb-6 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Real metrics instead of generic percentages */}
                  <div className="mb-6 p-3 bg-bg-primary border border-border-subtle">
                    <div className="text-xs text-text-muted mb-1">Real Results</div>
                    <div className="text-brand-primary font-semibold text-sm">{service.stats}</div>
                  </div>
                </div>

                {/* Features List - More conversational */}
                <div className="space-y-3 mb-8">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start space-x-3">
                      <CheckCircle 
                        size={16} 
                        className="text-brand-primary flex-shrink-0 mt-0.5" 
                      />
                      <span className="body-small text-text-secondary leading-relaxed">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Demo trigger with personality */}
                <div className="space-y-3">
                  <button 
                    onClick={() => triggerDemo(service.id)}
                    className="btn-secondary w-full flex items-center justify-center gap-2 group"
                    disabled={activeDemo === service.id}
                  >
                    {activeDemo === service.id ? (
                      <>
                        <div className="w-4 h-4 border-2 border-brand-primary border-t-transparent rounded-full animate-spin" />
                        Running Demo...
                      </>
                    ) : (
                      <>
                        <Play size={16} />
                        {service.demo}
                        <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-200" />
                      </>
                    )}
                  </button>
                  
                  {/* Secondary action */}
                  <button className="w-full text-brand-primary text-sm hover:text-brand-active transition-colors duration-200">
                    See pricing for this →
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Interactive Demos */}
          {activeDemo && (
            <div className="mb-16">
              {activeDemo === 1 && <FloatingSocialDashboard />}
              {(activeDemo === 2 || activeDemo === 3) && (
                <ConversationFlow type={activeDemo === 2 ? 'inbound' : 'outbound'} />
              )}
            </div>
          )}

          {/* Bottom CTA - More personality */}
          <div className="text-center">
            <div className="mb-6">
              <h3 className="heading-2 text-text-primary mb-3">
                Ready to stop doing this stuff manually?
              </h3>
              <p className="body-medium text-text-secondary">
                Join 500+ companies who've already automated the boring parts of growth.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button className="btn-primary flex items-center gap-2">
                Start free trial (no credit card BS)
                <ArrowRight size={18} />
              </button>
              <button className="btn-secondary flex items-center gap-2">
                <Users size={18} />
                Book a human demo call
              </button>
            </div>

            {/* Social proof */}
            <div className="mt-8 pt-8 border-t border-border-subtle">
              <div className="flex items-center justify-center space-x-8 text-text-muted text-sm">
                <div className="flex items-center space-x-2">
                  <BarChart3 size={16} className="text-brand-primary" />
                  <span>Average setup: 15 minutes</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Zap size={16} className="text-brand-primary" />
                  <span>Results visible in 48 hours</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle size={16} className="text-brand-primary" />
                  <span>30-day money-back guarantee</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;