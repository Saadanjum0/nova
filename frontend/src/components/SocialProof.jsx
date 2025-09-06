import React from "react";
import { testimonials } from "../mock/data";
import { Star, Quote } from "lucide-react";

const SocialProof = () => {
  return (
    <section className="section-spacing-small border-t border-border-subtle">
      <div className="dark-full-container">
        <div className="max-w-6xl mx-auto">
          
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="display-large text-text-primary mb-6">
              Trusted by Growing Businesses
            </h2>
            <p className="body-large text-text-secondary max-w-2xl mx-auto">
              See how companies are using NOVA AI to automate operations and accelerate growth.
            </p>
          </div>

          {/* Testimonials Grid */}
          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            {testimonials.map((testimonial, index) => (
              <div key={testimonial.id} className="service-card">
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} className="text-brand-primary fill-current" />
                  ))}
                </div>
                
                <div className="mb-6">
                  <Quote size={24} className="text-brand-primary mb-3" />
                  <p className="body-medium text-text-secondary leading-relaxed">
                    "{testimonial.content}"
                  </p>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-brand-primary bg-opacity-10 rounded-full flex items-center justify-center">
                    <span className="text-brand-primary font-semibold text-sm">{testimonial.avatar}</span>
                  </div>
                  <div>
                    <div className="body-small font-semibold text-text-primary">{testimonial.name}</div>
                    <div className="text-xs text-text-muted">{testimonial.title}</div>
                    <div className="text-xs text-brand-primary font-medium">{testimonial.result}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Company Stats */}
          <div className="text-center">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 max-w-4xl mx-auto">
              <div className="metric-item">
                <div className="metric-value">500+</div>
                <div className="metric-label">Happy Clients</div>
              </div>
              <div className="metric-item">
                <div className="metric-value">15min</div>
                <div className="metric-label">Average Setup</div>
              </div>
              <div className="metric-item">
                <div className="metric-value">48hrs</div>
                <div className="metric-label">To See Results</div>
              </div>
              <div className="metric-item">
                <div className="metric-value">99.9%</div>
                <div className="metric-label">Uptime Guarantee</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SocialProof;