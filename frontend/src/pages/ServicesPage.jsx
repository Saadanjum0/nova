import React, { useEffect } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { serviceDetails } from "../mock/data";
import { CheckCircle, ArrowRight, Target, Zap, BarChart3, Phone } from "lucide-react";

const ServicesPage = () => {
  useEffect(() => {
    document.title = "AI Services - NOVA AI | Professional AI Automation Solutions";
    document.querySelector('meta[name="description"]').setAttribute("content", 
      "Explore NOVA AI's professional AI automation services: Social Media Management and AI Voice Agents. Transform your business operations with intelligent automation solutions."
    );
    window.scrollTo(0, 0);
  }, []);

  const { social, voice } = serviceDetails;

  return (
    <div className="dark-container page-transition">
      <Header />
      
      {/* Hero Section */}
      <section className="section-spacing pt-32">
        <div className="dark-full-container">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="display-huge text-text-primary mb-6">
              Our AI Services
            </h1>
            <p className="body-large text-text-secondary max-w-2xl mx-auto">
              Purpose-built automation solutions for modern businesses. 
              Increase efficiency, reduce costs, and scale your operations.
            </p>
          </div>
        </div>
      </section>

      {/* Social Media Management Service */}
      <section className="section-spacing-small">
        <div className="dark-full-container">
          <div className="max-w-6xl mx-auto">
            
            {/* Service Header */}
            <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
              <div>
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-12 h-12 bg-brand-primary bg-opacity-10 flex items-center justify-center">
                    <BarChart3 size={24} className="text-brand-primary" />
                  </div>
                  <span className="body-small text-brand-primary uppercase tracking-wider">
                    Social Media AI
                  </span>
                </div>
                <h2 className="display-large text-text-primary mb-6">
                  {social.title}
                </h2>
                <p className="body-large text-text-secondary mb-8">
                  {social.overview}
                </p>
                <div className="flex space-x-4">
                  <button className="btn-primary">
                    Get Started
                    <ArrowRight size={18} />
                  </button>
                  <button className="btn-secondary">
                    View Demo
                  </button>
                </div>
              </div>
              
              {/* Results Metrics */}
              <div className="grid grid-cols-2 gap-6">
                {social.results.map((result, index) => (
                  <div key={index} className="metric-item">
                    <div className="metric-value">{result.metric}</div>
                    <div className="metric-label">{result.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* How It Works */}
            <div className="mb-20">
              <h3 className="heading-1 text-text-primary text-center mb-12">
                How Social Media AI Works
              </h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                {social.howItWorks.map((step, index) => (
                  <div key={index} className="text-center">
                    <div className="w-16 h-16 bg-brand-primary bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-brand-primary font-bold text-xl">{step.step}</span>
                    </div>
                    <h4 className="heading-3 text-text-primary mb-3">{step.title}</h4>
                    <p className="body-small text-text-secondary">{step.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Features List */}
            <div className="bg-bg-secondary border border-border-subtle p-8 mb-20">
              <h4 className="heading-2 text-text-primary mb-6 text-center">
                Platform Features
              </h4>
              <div className="grid md:grid-cols-2 gap-6">
                {social.features?.map((feature, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle size={20} className="text-brand-primary flex-shrink-0 mt-1" />
                    <span className="body-medium text-text-secondary">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI Voice Agents Service */}
      <section className="section-spacing-small border-t border-border-subtle">
        <div className="dark-full-container">
          <div className="max-w-6xl mx-auto">
            
            {/* Service Header */}
            <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
              <div className="order-2 lg:order-1">
                <div className="grid grid-cols-2 gap-6">
                  {voice.results.map((result, index) => (
                    <div key={index} className="metric-item">
                      <div className="metric-value">{result.metric}</div>
                      <div className="metric-label">{result.label}</div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="order-1 lg:order-2">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-12 h-12 bg-brand-primary bg-opacity-10 flex items-center justify-center">
                    <Phone size={24} className="text-brand-primary" />
                  </div>
                  <span className="body-small text-brand-primary uppercase tracking-wider">
                    Voice AI
                  </span>
                </div>
                <h2 className="display-large text-text-primary mb-6">
                  {voice.title}
                </h2>
                <p className="body-large text-text-secondary mb-8">
                  {voice.overview}
                </p>
                <div className="flex space-x-4">
                  <button className="btn-primary">
                    Get Started
                    <ArrowRight size={18} />
                  </button>
                  <button className="btn-secondary">
                    Listen to Demo
                  </button>
                </div>
              </div>
            </div>

            {/* How It Works */}
            <div className="mb-20">
              <h3 className="heading-1 text-text-primary text-center mb-12">
                How Voice AI Works
              </h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                {voice.howItWorks.map((step, index) => (
                  <div key={index} className="text-center">
                    <div className="w-16 h-16 bg-brand-primary bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-brand-primary font-bold text-xl">{step.step}</span>
                    </div>
                    <h4 className="heading-3 text-text-primary mb-3">{step.title}</h4>
                    <p className="body-small text-text-secondary">{step.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Features List */}
            <div className="bg-bg-secondary border border-border-subtle p-8">
              <h4 className="heading-2 text-text-primary mb-6 text-center">
                Voice Agent Capabilities
              </h4>
              <div className="grid md:grid-cols-2 gap-6">
                {voice.features?.map((feature, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle size={20} className="text-brand-primary flex-shrink-0 mt-1" />
                    <span className="body-medium text-text-secondary">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-spacing-small border-t border-border-subtle">
        <div className="dark-full-container">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="display-large text-text-primary mb-6">
              Ready to Automate Your Business?
            </h2>
            <p className="body-large text-text-secondary mb-8 max-w-2xl mx-auto">
              Join 500+ companies using NOVA AI to scale their operations and drive growth.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn-primary">
                Start Free Trial
                <ArrowRight size={18} />
              </button>
              <button className="btn-secondary">
                <Target size={18} />
                Schedule Consultation
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ServicesPage;