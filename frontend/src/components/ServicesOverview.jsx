import React from "react";
import { Link } from "react-router-dom";
import { services } from "../mock/data";
import { ArrowRight, BarChart3, Phone } from "lucide-react";

const ServicesOverview = () => {
  const iconMap = {
    1: BarChart3,
    2: Phone
  };

  return (
    <section className="section-spacing border-t border-border-subtle">
      <div className="dark-full-container">
        <div className="max-w-6xl mx-auto">
          
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="display-large text-text-primary mb-6">
              AI Solutions That Drive Results
            </h2>
            <p className="body-large text-text-secondary max-w-2xl mx-auto">
              Purpose-built automation for social media management and customer engagement.
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            {services.map((service) => {
              const IconComponent = iconMap[service.id];
              
              return (
                <div key={service.id} className="service-card">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="w-12 h-12 bg-brand-primary bg-opacity-10 flex items-center justify-center">
                      <IconComponent size={24} className="text-brand-primary" />
                    </div>
                    <h3 className="heading-2 text-text-primary">{service.title}</h3>
                  </div>
                  
                  <p className="body-medium text-text-secondary mb-6 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Key Metrics */}
                  <div className="grid grid-cols-3 gap-4 mb-8">
                    {Object.entries(service.metrics).map(([key, value], index) => (
                      <div key={index} className="text-center">
                        <div className="text-lg font-bold text-brand-primary">{value}</div>
                        <div className="text-xs text-text-muted uppercase tracking-wider">
                          {key.replace(/([A-Z])/g, ' $1').trim()}
                        </div>
                      </div>
                    ))}
                  </div>

                  <Link 
                    to="/services" 
                    className="inline-flex items-center space-x-2 text-brand-primary hover:text-brand-active transition-colors"
                  >
                    <span className="body-small font-medium">Learn More</span>
                    <ArrowRight size={16} />
                  </Link>
                </div>
              );
            })}
          </div>

          {/* CTA */}
          <div className="text-center">
            <Link to="/services" className="btn-primary">
              View All Services
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesOverview;