import React, { useState } from "react";
import { Menu, X } from "lucide-react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="dark-header">
      {/* Logo */}
      <div className="flex items-center">
        <img 
          src="https://customer-assets.emergentagent.com/job_b55901f4-efc8-4852-8480-0b48cc9446d6/artifacts/z68375zx_8f801d4a-64a6-4014-9180-1cafeb26508c%20%281%29.png" 
          alt="NOVA AI" 
          className="dark-logo"
        />
      </div>

      {/* Desktop Navigation */}
      <nav className="dark-nav hidden md:flex">
        <a href="/" className="dark-nav-link active">Home</a>
        <a href="/services" className="dark-nav-link">Services</a>
        <a href="/about" className="dark-nav-link">About</a>
        <a href="/contact" className="dark-nav-link">Contact</a>
      </nav>

      {/* CTA Button */}
      <div className="hidden md:block">
        <button className="btn-primary">
          Get Started
        </button>
      </div>

      {/* Mobile Menu Button */}
      <button 
        className="md:hidden text-white"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
      >
        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-black border-t border-gray-800 md:hidden">
          <nav className="flex flex-col p-4 space-y-4">
            <a href="/" className="dark-nav-link">Home</a>
            <a href="/services" className="dark-nav-link">Services</a>
            <a href="/about" className="dark-nav-link">About</a>
            <a href="/contact" className="dark-nav-link">Contact</a>
            <button className="btn-primary w-full mt-4">
              Get Started
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;