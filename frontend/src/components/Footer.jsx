import React from "react";
import { contactInfo } from "../mock/data";
import { Mail, Phone, ExternalLink, Coffee, Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-bg-primary border-t border-border-subtle">
      <div className="dark-full-container">
        <div className="max-w-6xl mx-auto py-16">
          
          <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8 mb-12">
            
            {/* Brand Section */}
            <div className="space-y-4">
              <img 
                src="https://customer-assets.emergentagent.com/job_b55901f4-efc8-4852-8480-0b48cc9446d6/artifacts/z68375zx_8f801d4a-64a6-4014-9180-1cafeb26508c%20%281%29.png" 
                alt="NOVA AI" 
                className="h-10"
              />
              <p className="body-small text-text-muted max-w-xs leading-relaxed">
                We build AI that doesn't suck. Seriously. No buzzwords, no "revolutionary breakthroughs"—just AI that actually helps your business grow.
              </p>
              <div className="flex space-x-4">
                <a 
                  href={contactInfo.socialMedia.linkedin}
                  className="text-text-muted hover:text-brand-primary transition-colors duration-300"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink size={20} />
                </a>
                <a 
                  href={contactInfo.socialMedia.twitter}
                  className="text-text-muted hover:text-brand-primary transition-colors duration-300"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink size={20} />
                </a>
              </div>
            </div>

            {/* Services */}
            <div>
              <h4 className="heading-3 text-text-primary mb-4">What We Actually Do</h4>
              <ul className="space-y-2">
                <li><a href="/services" className="body-small text-text-muted hover:text-text-primary transition-colors duration-300">Social Media (Without the Headaches)</a></li>
                <li><a href="/services" className="body-small text-text-muted hover:text-text-primary transition-colors duration-300">AI That Answers Your Phone</a></li>
                <li><a href="/services" className="body-small text-text-muted hover:text-text-primary transition-colors duration-300">AI That Makes Your Phone Calls</a></li>
                <li><a href="/services" className="body-small text-text-muted hover:text-text-primary transition-colors duration-300">Custom AI (If You're Fancy)</a></li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="heading-3 text-text-primary mb-4">The Human Stuff</h4>
              <ul className="space-y-2">
                <li><a href="/about" className="body-small text-text-muted hover:text-text-primary transition-colors duration-300">About Us (We're Real People)</a></li>
                <li><a href="/contact" className="body-small text-text-muted hover:text-text-primary transition-colors duration-300">Contact (Humans Answer)</a></li>
                <li><a href="/careers" className="body-small text-text-muted hover:text-text-primary transition-colors duration-300">Careers (We're Hiring)</a></li>
                <li><a href="/blog" className="body-small text-text-muted hover:text-text-primary transition-colors duration-300">Blog (Useful Stuff)</a></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="heading-3 text-white mb-4">Contact</h4>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Mail size={16} className="text-brand-primary flex-shrink-0" />
                  <a 
                    href={`mailto:${contactInfo.email}`}
                    className="body-small text-gray-400 hover:text-white transition-colors"
                  >
                    {contactInfo.email}
                  </a>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone size={16} className="text-brand-primary flex-shrink-0" />
                  <a 
                    href={`tel:${contactInfo.phoneNumber}`}
                    className="body-small text-gray-400 hover:text-white transition-colors"
                  >
                    {contactInfo.phone}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="body-small text-gray-400">
              © 2024 NOVA AI. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <a href="/privacy" className="body-small text-gray-400 hover:text-white transition-colors">Privacy Policy</a>
              <a href="/terms" className="body-small text-gray-400 hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;