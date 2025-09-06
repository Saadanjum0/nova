import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <header className="dark-header">
      {/* Logo */}
      <div className="flex items-center">
        <Link to="/">
          <img 
            src="https://customer-assets.emergentagent.com/job_b55901f4-efc8-4852-8480-0b48cc9446d6/artifacts/z68375zx_8f801d4a-64a6-4014-9180-1cafeb26508c%20%281%29.png" 
            alt="NOVA AI" 
            className="dark-logo"
          />
        </Link>
      </div>

      {/* Desktop Navigation */}
      <nav className="dark-nav hidden md:flex">
        <Link 
          to="/" 
          className={`dark-nav-link ${isActive('/') ? 'active' : ''}`}
        >
          Home
        </Link>
        <Link 
          to="/services" 
          className={`dark-nav-link ${isActive('/services') ? 'active' : ''}`}
        >
          Services
        </Link>
        <Link 
          to="/about" 
          className={`dark-nav-link ${isActive('/about') ? 'active' : ''}`}
        >
          About
        </Link>
      </nav>

      {/* CTA Button */}
      <div className="hidden md:block">
        <Link to="/about#contact" className="btn-primary">
          Get Started
        </Link>
      </div>

      {/* Mobile Menu Button */}
      <button 
        className="md:hidden text-text-primary"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
      >
        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-bg-primary border-t border-border-subtle md:hidden">
          <nav className="flex flex-col p-6 space-y-4">
            <Link 
              to="/" 
              className="dark-nav-link"
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
            <Link 
              to="/services" 
              className="dark-nav-link"
              onClick={() => setIsMenuOpen(false)}
            >
              Services
            </Link>
            <Link 
              to="/about" 
              className="dark-nav-link"
              onClick={() => setIsMenuOpen(false)}
            >
              About
            </Link>
            <Link 
              to="/about#contact" 
              className="btn-primary w-full mt-4"
              onClick={() => setIsMenuOpen(false)}
            >
              Get Started
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;