import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { team, companyInfo, contactInfo } from "../mock/data";
import { Mail, Phone, MapPin, Send, Calendar, Linkedin, Target, Users, Zap } from "lucide-react";

const AboutPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: ""
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    document.title = "About NOVA AI | Professional AI Solutions Company";
    document.querySelector('meta[name="description"]').setAttribute("content", 
      "Learn about NOVA AI's mission to build AI that enhances human capability. Meet our leadership team and discover our values in professional AI automation solutions."
    );
    window.scrollTo(0, 0);
  }, []);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    alert("Thank you! We'll be in touch within 24 hours.");
    setFormData({ name: "", email: "", company: "", message: "" });
    setIsSubmitting(false);
  };

  return (
    <div className="dark-container page-transition">
      <Header />
      
      {/* Hero Section */}
      <section className="section-spacing pt-32">
        <div className="dark-full-container">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="display-huge text-text-primary mb-6">
              About NOVA AI
            </h1>
            <p className="body-large text-text-secondary max-w-2xl mx-auto">
              We're building AI that enhances human capability, helping businesses 
              automate routine tasks while focusing on strategic growth.
            </p>
          </div>
        </div>
      </section>

      {/* Company Mission */}
      <section className="section-spacing-small">
        <div className="dark-full-container">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="display-large text-text-primary mb-6">
                  Our Mission
                </h2>
                <p className="body-large text-text-secondary mb-8 leading-relaxed">
                  {companyInfo.mission}. Founded in {companyInfo.founded}, we've helped 
                  hundreds of businesses transform their operations through intelligent automation.
                </p>
                <div className="grid grid-cols-2 gap-6">
                  <div className="metric-item">
                    <div className="metric-value">{companyInfo.teamSize}</div>
                    <div className="metric-label">Team Members</div>
                  </div>
                  <div className="metric-item">
                    <div className="metric-value">500+</div>
                    <div className="metric-label">Happy Clients</div>
                  </div>
                </div>
              </div>
              
              <div className="space-y-8">
                {companyInfo.values.map((value, index) => (
                  <div key={index} className="border-l-2 border-brand-primary pl-6">
                    <h3 className="heading-3 text-text-primary mb-2">{value.title}</h3>
                    <p className="body-medium text-text-secondary">{value.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section-spacing-small border-t border-border-subtle">
        <div className="dark-full-container">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="display-large text-text-primary mb-6">
                Leadership Team
              </h2>
              <p className="body-large text-text-secondary max-w-2xl mx-auto">
                Experienced leaders from top technology companies, united by a vision 
                for practical AI solutions.
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {team.map((member, index) => (
                <div key={index} className="service-card text-center">
                  <div className="w-24 h-24 bg-brand-primary bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <span className="text-brand-primary font-bold text-xl">{member.image}</span>
                  </div>
                  <h3 className="heading-3 text-text-primary mb-2">{member.name}</h3>
                  <p className="body-small text-brand-primary mb-4 uppercase tracking-wider">
                    {member.role}
                  </p>
                  <p className="body-small text-text-secondary mb-6">{member.bio}</p>
                  <a 
                    href={member.linkedin}
                    className="inline-flex items-center space-x-2 text-brand-primary hover:text-brand-active transition-colors"
                  >
                    <Linkedin size={16} />
                    <span className="text-sm">Connect</span>
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section-spacing border-t border-border-subtle">
        <div className="dark-full-container">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="display-large text-text-primary mb-6">
                Get in Touch
              </h2>
              <p className="body-large text-text-secondary max-w-2xl mx-auto">
                Ready to transform your business with AI? Let's discuss how we can help.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-16">
              
              {/* Contact Form */}
              <div className="bg-bg-secondary border border-border-subtle p-8">
                <h3 className="heading-2 text-text-primary mb-6">
                  Get Started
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
                        placeholder="Your name"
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
                        placeholder="Company name"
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
                      placeholder="your@email.com"
                    />
                  </div>
                  
                  <div>
                    <label className="block body-small text-text-secondary mb-2">
                      Tell us about your business *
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
                      placeholder="What challenges are you looking to solve with AI automation?"
                    />
                  </div>
                  
                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="btn-primary w-full flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-bg-primary border-t-transparent rounded-full animate-spin" />
                        Sending Message...
                      </>
                    ) : (
                      <>
                        Send Message
                        <Send size={18} />
                      </>
                    )}
                  </button>
                </form>
              </div>

              {/* Contact Information */}
              <div className="space-y-8">
                <div>
                  <h3 className="heading-2 text-text-primary mb-6">Contact Information</h3>
                  <p className="body-medium text-text-secondary mb-8">
                    Get in touch with our team to discuss your AI automation needs.
                  </p>
                </div>

                <div className="space-y-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-brand-primary bg-opacity-10 flex items-center justify-center">
                      <Mail size={20} className="text-brand-primary" />
                    </div>
                    <div>
                      <div className="body-medium text-text-primary font-semibold">{contactInfo.email}</div>
                      <div className="body-small text-text-muted">Email us directly</div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-brand-primary bg-opacity-10 flex items-center justify-center">
                      <Phone size={20} className="text-brand-primary" />
                    </div>
                    <div>
                      <div className="body-medium text-text-primary font-semibold">{contactInfo.phoneNumber}</div>
                      <div className="body-small text-text-muted">Call us for urgent inquiries</div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-brand-primary bg-opacity-10 flex items-center justify-center">
                      <MapPin size={20} className="text-brand-primary" />
                    </div>
                    <div>
                      <div className="body-medium text-text-primary font-semibold">{contactInfo.address}</div>
                      <div className="body-small text-text-muted">Visit our headquarters</div>
                    </div>
                  </div>
                </div>

                {/* Response Promise */}
                <div className="pt-6 border-t border-border-subtle">
                  <div className="bg-brand-primary bg-opacity-10 p-4 border border-brand-primary border-opacity-30">
                    <div className="flex items-center space-x-3">
                      <Calendar size={20} className="text-brand-primary" />
                      <div>
                        <div className="body-small font-semibold text-text-primary">
                          {contactInfo.responseTime}
                        </div>
                        <div className="text-xs text-text-muted">
                          We review every inquiry personally
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="space-y-3">
                  <button className="btn-secondary w-full flex items-center justify-center gap-2">
                    <Calendar size={16} />
                    Schedule Consultation
                  </button>
                  <button className="btn-secondary w-full flex items-center justify-center gap-2">
                    <Target size={16} />
                    Request Demo
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AboutPage;