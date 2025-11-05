'use client'; 

import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';


const navLinks = [
  { name: 'Inicio', href: '#hero' },
  { name: 'Sobre mí', href: '#about-me' },
  { name: 'Tratamientos', href: '#treatments' },
  { name: 'Resultados', href: '#experience-results' },
  { name: 'Accesibilidad', href: '#accessibility' },
  { name: 'Medios', href: '#media' },
  { name: 'Contacto', href: '#contact' },
];

const Navbar = () => {
  
  const [isOpen, setIsOpen] = useState(false);
 
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    
    const sections = navLinks
      .map((link) => document.getElementById(link.href.substring(1)))
      .filter((section): section is HTMLElement => section !== null);

    if (sections.length === 0) return;

    const observerOptions = {
      root: null, 
      rootMargin: '0px',
      threshold: 0.4, 
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          
          if (entry.target.id === 'hero' && entry.intersectionRatio > 0.4) {
             setActiveSection('hero');
          } else if (entry.target.id !== 'hero') {
             setActiveSection(entry.target.id);
          }
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    sections.forEach((section) => observer.observe(section));

    
    return () => {
      sections.forEach((section) => observer.unobserve(section));
    };
  }, []); 
  const handleLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow-md z-50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
         
          <div className="flex-shrink-0">
            <a 
              href="#hero" 
              className="text-2xl font-serif font-bold text-blue-800 hover:text-pink-600 transition-colors"
              onClick={handleLinkClick}
            >
              Dra. Marta Sánchez-Dehesa
            </a>
          </div>

         
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className={`
                    px-3 py-2 rounded-md text-sm font-medium transition-colors
                    ${activeSection === link.href.substring(1)
                      ? 'text-pink-600 font-semibold' 
                      : 'text-gray-700 hover:text-pink-600' 
                    }
                  `}
                >
                  {link.name}
                </a>
              ))}
              
              
              <a
                href="#contact"
                className="bg-pink-600 text-white px-4 py-2 rounded-lg text-sm font-semibold shadow-sm hover:bg-pink-700 transition-colors"
              >
                Pedir Cita
              </a>
            </div>
          </div>

         
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-blue-800 hover:text-pink-600 focus:outline-none"
              aria-controls="mobile-menu"
              aria-expanded={isOpen}
            >
              <span className="sr-only">Abrir menú principal</span>
              {isOpen ? (
                <X className="block h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="block h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      
      {isOpen && (
        <div 
          className="md:hidden absolute top-20 left-0 w-full bg-white shadow-xl" 
          id="mobile-menu"
        >
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={handleLinkClick}
                className={`
                  block px-3 py-2 rounded-md text-base font-medium
                  ${activeSection === link.href.substring(1)
                    ? 'text-pink-600 bg-pink-50 font-semibold' 
                    : 'text-gray-700 hover:bg-gray-50' 
                  }
                `}
              >
                {link.name}
              </a>
            ))}
            
            
            <a
              href="#contact"
              onClick={handleLinkClick}
              className="block w-full text-center bg-pink-600 text-white mt-2 px-4 py-3 rounded-lg text-base font-semibold shadow-sm hover:bg-pink-700 transition-colors"
            >
              Pedir Cita
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
