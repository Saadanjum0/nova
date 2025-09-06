import React, { useState } from "react";
import { contactInfo } from "../mock/data";
import { Mail, Phone, MapPin, Send, ArrowRight, Calendar, Zap, Coffee } from "lucide-react";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: ""
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStep, setSubmitStep] = useState(0);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Fun loading sequence instead of boring submission
    const steps = [
      "Checking if you're a robot (you seem human)...",
      "Running your request through our AI...",
      "AI says: 'This looks like a good lead!'...",
      "Notifying our human team...",
      "Done! Someone awesome will call you soon."
    ];
    
    for (let i = 0; i < steps.length; i++) {
      setSubmitStep(i);
      await new Promise(resolve => setTimeout(resolve, 800));
    }
    
    // Reset form with personality
    setTimeout(() => {
      setFormData({ name: "", email: "", company: "", message: "" });
      setIsSubmitting(false);
      setSubmitStep(0);
      alert("🎉 Thanks! Our team will reach out within 24 hours (probably sooner, they're eager).");
    }, 1500);
  };

  const submissionSteps = [
    "Checking if you're a robot (you seem human)...",
    "Running your request through our AI...", 
    "AI says: 'This looks like a good lead!'...",
    "Notifying our human team...",
    "Done! Someone awesome will call you soon."
  ];

  return (
    <section className="py-32 bg-bg-primary">
      <div className="dark-full-container">
        <div className="max-w-6xl mx-auto">
          
          {/* Section Header - Conversational */}
          <div className="text-center mb-20">
            <h2 className="display-large text-text-primary mb-6">
              Ready to stop doing this 
              <span className="text-brand-primary block">stuff manually?</span>
            </h2>
            <p className="body-large text-text-secondary max-w-2xl mx-auto">
              Let's talk about how NOVA AI can save you time, increase your revenue, and let you focus on the fun parts of running a business.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-start">
            
            {/* Contact Form - With personality */}
            <div className="bg-bg-secondary border border-border-subtle p-8">
              <h3 className="heading-2 text-text-primary mb-6">
                Get Started (No Sales BS)
              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block body-small text-text-secondary mb-2">
                      Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      disabled={isSubmitting}
                      className="w-full p-4 bg-bg-primary border border-border-subtle text-text-primary 
                        focus:border-brand-primary focus:outline-none transition-all duration-300
                        disabled:opacity-50"
                      placeholder="Your actual name"
                    />
                  </div>
                  <div>
                    <label className="block body-small text-text-secondary mb-2">
                      Company
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      disabled={isSubmitting}
                      className="w-full p-4 bg-bg-primary border border-border-subtle text-text-primary
                        focus:border-brand-primary focus:outline-none transition-all duration-300
                        disabled:opacity-50"
                      placeholder="The cool company you work for"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block body-small text-text-secondary mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    disabled={isSubmitting}
                    className="w-full p-4 bg-bg-primary border border-border-subtle text-text-primary
                      focus:border-brand-primary focus:outline-none transition-all duration-300
                      disabled:opacity-50"
                    placeholder="your@email.com (we won't spam)"
                  />
                </div>
                
                <div>
                  <label className="block body-small text-text-secondary mb-2">
                    What's keeping you up at night? *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    disabled={isSubmitting}
                    rows={4}
                    className="w-full p-4 bg-bg-primary border border-border-subtle text-text-primary
                      focus:border-brand-primary focus:outline-none transition-all duration-300 resize-none
                      disabled:opacity-50"
                    placeholder="Social media chaos? Customer service headaches? Manual processes driving you crazy? Tell us everything..."
                  />
                </div>
                
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="btn-primary w-full flex items-center justify-center gap-2 min-h-[56px]"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-bg-primary border-t-transparent rounded-full animate-spin" />
                      {submissionSteps[submitStep]}
                    </>
                  ) : (
                    <>
                      Send Message (No Robots Will Reply)
                      <Send size={18} />
                    </>
                  )}
                </button>
              </form>

              {/* Form benefits */}
              <div className="mt-6 p-4 bg-bg-primary border border-border-subtle">
                <div className="text-xs text-text-muted mb-2">What happens next:</div>
                <div className="space-y-1 text-xs text-text-secondary">
                  <div>✓ A human (not a bot) reviews your message</div>
                  <div>✓ We'll call within 24 hours to understand your needs</div>
                  <div>✓ If we're a fit, we'll show you exactly how we can help</div>
                  <div>✓ If not, we'll tell you honestly and maybe refer someone better</div>
                </div>
              </div>
            </div>

            {/* Contact Info - More personality */}
            <div className="space-y-8">
              <div>
                <h3 className="heading-2 text-text-primary mb-6">Let's Talk Like Humans</h3>
                <p className="body-medium text-text-secondary mb-8 leading-relaxed">
                  We're real people who happen to build AI that works. No chatbots, no "reaching out to touch base," 
                  just honest conversations about whether we can help you grow.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-center space-x-4 group cursor-pointer">
                  <div className="w-12 h-12 bg-brand-primary bg-opacity-10 flex items-center justify-center 
                    group-hover:bg-brand-primary group-hover:bg-opacity-20 transition-all duration-300">
                    <Mail size={20} className="text-brand-primary" />
                  </div>
                  <div>
                    <div className="body-medium text-text-primary font-semibold">{contactInfo.email}</div>
                    <div className="body-small text-text-muted">Humans check this daily</div>
                  </div>
                </div>

                <div className="flex items-center space-x-4 group cursor-pointer">
                  <div className="w-12 h-12 bg-brand-primary bg-opacity-10 flex items-center justify-center
                    group-hover:bg-brand-primary group-hover:bg-opacity-20 transition-all duration-300">
                    <Phone size={20} className="text-brand-primary" />
                  </div>
                  <div>
                    <div className="body-medium text-text-primary font-semibold">{contactInfo.phoneNumber}</div>
                    <div className="body-small text-text-muted">Yes, actual humans answer</div>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-brand-primary bg-opacity-10 flex items-center justify-center">
                    <MapPin size={20} className="text-brand-primary" />
                  </div>
                  <div>
                    <div className="body-medium text-text-primary font-semibold">{contactInfo.location}</div>
                    <div className="body-small text-text-muted">We work with companies everywhere</div>
                  </div>
                </div>
              </div>

              {/* Quick options */}
              <div className="pt-8 border-t border-border-subtle space-y-4">
                <h4 className="heading-3 text-text-primary">Prefer a different approach?</h4>
                
                <button className="btn-secondary w-full flex items-center justify-center gap-2">
                  <Calendar size={16} />
                  Schedule a 15-min call (no prep needed)
                  <ArrowRight size={16} />
                </button>
                
                <button className="btn-secondary w-full flex items-center justify-center gap-2">
                  <Zap size={16} />
                  See a 5-minute product demo first
                  <ArrowRight size={16} />
                </button>

                <div className="text-center pt-4">
                  <div className="text-sm text-text-muted flex items-center justify-center gap-2">
                    <Coffee size={16} className="text-brand-primary" />
                    Average response time: 4 hours (coffee breaks included)
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Social proof section */}
          <div className="mt-20 pt-20 border-t border-border-subtle">
            <div className="text-center mb-12">
              <h3 className="heading-2 text-text-primary mb-4">
                Join 500+ companies who stopped doing this manually
              </h3>
              <p className="body-medium text-text-secondary">
                They're too busy growing to worry about social media posting schedules
              </p>
            </div>
            
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-2xl font-bold text-brand-primary">500+</div>
                <div className="body-small text-text-muted">Happy Companies</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-brand-primary">15min</div>
                <div className="body-small text-text-muted">Average Setup</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-brand-primary">48hrs</div>
                <div className="body-small text-text-muted">To See Results</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-brand-primary">0%</div>
                <div className="body-small text-text-muted">Regret Rate</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;