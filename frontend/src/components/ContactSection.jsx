import React, { useState } from "react";
import { contactInfo } from "../mock/data";
import { Mail, Phone, MapPin, Send, ArrowRight } from "lucide-react";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: ""
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock form submission
    console.log("Form submitted:", formData);
    alert("Thank you! We'll be in touch with you soon.");
    setFormData({ name: "", email: "", company: "", message: "" });
  };

  return (
    <section className="py-32 bg-black">
      <div className="dark-full-container">
        <div className="max-w-6xl mx-auto">
          
          {/* Section Header */}
          <div className="text-center mb-20">
            <h2 className="display-large text-white mb-6">
              Ready to Transform Your 
              <span className="text-brand-primary block">Business with AI?</span>
            </h2>
            <p className="body-large text-gray-300 max-w-2xl mx-auto">
              Let's discuss how NOVA AI can revolutionize your operations and drive unprecedented growth.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-start">
            
            {/* Contact Form */}
            <div className="bg-gray-900 border border-gray-800 p-8 rounded-none">
              <h3 className="heading-2 text-white mb-6">Get Started Today</h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block body-small text-gray-300 mb-2">Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full p-4 bg-black border border-gray-700 text-white focus:border-brand-primary focus:outline-none transition-colors"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block body-small text-gray-300 mb-2">Company</label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      className="w-full p-4 bg-black border border-gray-700 text-white focus:border-brand-primary focus:outline-none transition-colors"
                      placeholder="Company name"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block body-small text-gray-300 mb-2">Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full p-4 bg-black border border-gray-700 text-white focus:border-brand-primary focus:outline-none transition-colors"
                    placeholder="your@email.com"
                  />
                </div>
                
                <div>
                  <label className="block body-small text-gray-300 mb-2">Message *</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={4}
                    className="w-full p-4 bg-black border border-gray-700 text-white focus:border-brand-primary focus:outline-none transition-colors resize-none"
                    placeholder="Tell us about your AI needs..."
                  />
                </div>
                
                <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2">
                  Send Message
                  <Send size={18} />
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h3 className="heading-2 text-white mb-6">Get in Touch</h3>
                <p className="body-medium text-gray-300 mb-8">
                  Ready to revolutionize your business with AI? Our team of experts is here to help you harness the power of artificial intelligence.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-brand-primary/10 rounded-none flex items-center justify-center">
                    <Mail size={20} className="text-brand-primary" />
                  </div>
                  <div>
                    <div className="body-medium text-white">{contactInfo.email}</div>
                    <div className="body-small text-gray-400">Send us an email</div>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-brand-primary/10 rounded-none flex items-center justify-center">
                    <Phone size={20} className="text-brand-primary" />
                  </div>
                  <div>
                    <div className="body-medium text-white">{contactInfo.phoneNumber}</div>
                    <div className="body-small text-gray-400">Call us directly</div>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-brand-primary/10 rounded-none flex items-center justify-center">
                    <MapPin size={20} className="text-brand-primary" />
                  </div>
                  <div>
                    <div className="body-medium text-white">{contactInfo.location}</div>
                    <div className="body-small text-gray-400">AI solutions worldwide</div>
                  </div>
                </div>
              </div>

              {/* Quick CTA */}
              <div className="pt-8 border-t border-gray-800">
                <button className="btn-secondary flex items-center gap-2">
                  Schedule a Demo
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;