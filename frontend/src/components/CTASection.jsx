import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Target, Calendar } from "lucide-react";

const CTASection = () => {
  return (
    <section className="section-spacing border-t border-border-subtle">
      <div className="dark-full-container">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="display-large text-text-primary mb-6">
            Ready to Automate Your Business?
          </h2>
          <p className="body-large text-text-secondary mb-12 max-w-2xl mx-auto">
            Join hundreds of companies using NOVA AI to scale operations, 
            reduce costs, and focus on strategic growth.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
            <Link to="/about#contact" className="btn-primary">
              Get Started Today
              <ArrowRight size={18} />
            </Link>
            <Link to="/services" className="btn-secondary">
              <Target size={18} />
              View Solutions
            </Link>
          </div>

          {/* Value Props */}
          <div className="grid md:grid-cols-3 gap-8 pt-12 border-t border-border-subtle">
            <div className="flex items-center justify-center space-x-3">
              <div className="w-8 h-8 bg-brand-primary bg-opacity-10 rounded-full flex items-center justify-center">
                <Calendar size={16} className="text-brand-primary" />
              </div>
              <span className="body-small text-text-muted">Free 30-day trial</span>
            </div>
            <div className="flex items-center justify-center space-x-3">
              <div className="w-8 h-8 bg-brand-primary bg-opacity-10 rounded-full flex items-center justify-center">
                <Target size={16} className="text-brand-primary" />
              </div>
              <span className="body-small text-text-muted">Setup in 15 minutes</span>
            </div>
            <div className="flex items-center justify-center space-x-3">
              <div className="w-8 h-8 bg-brand-primary bg-opacity-10 rounded-full flex items-center justify-center">
                <ArrowRight size={16} className="text-brand-primary" />
              </div>
              <span className="body-small text-text-muted">Results in 48 hours</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;