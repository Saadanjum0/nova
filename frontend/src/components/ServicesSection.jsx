import React, { useState } from "react";
import { services } from "../mock/data";
import { ArrowRight, CheckCircle } from "lucide-react";

const ServicesSection = () => {
  const [hoveredService, setHoveredService] = useState(null);

  return (
    <section className="py-32 bg-black">
      <div className="dark-full-container">
        <div className="max-w-6xl mx-auto">
          
          {/* Section Header */}
          <div className="text-center mb-20">
            <h2 className="display-large text-white mb-6">
              AI Solutions That 
              <span className="text-brand-primary block">Drive Results</span>
            </h2>
            <p className="body-large text-gray-300 max-w-2xl mx-auto">
              Harness the power of artificial intelligence to automate your business operations and accelerate growth with our cutting-edge solutions.
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={service.id}
                className={`service-card bg-gray-900 border border-gray-800 p-8 transition-all duration-500 hover:border-brand-primary/50 hover:bg-gray-800/50 ${
                  hoveredService === index ? 'transform scale-105' : ''
                }`}
                onMouseEnter={() => setHoveredService(index)}
                onMouseLeave={() => setHoveredService(null)}
              >
                <div className="mb-6">
                  <div className="text-4xl mb-4">{service.icon}</div>
                  <h3 className="heading-2 text-white mb-4">{service.title}</h3>
                  <p className="body-medium text-gray-300 mb-6">
                    {service.description}
                  </p>
                </div>

                {/* Features List */}
                <div className="space-y-3 mb-8">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center space-x-3">
                      <CheckCircle size={16} className="text-brand-primary flex-shrink-0" />
                      <span className="body-small text-gray-300">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* CTA Button */}
                <button className="btn-secondary w-full flex items-center justify-center gap-2 group">
                  Learn More
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="text-center mt-20">
            <button className="btn-primary">
              Explore All Solutions
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;