import React, { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeLink, setActiveLink] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      // 1. Glassmorphism background on scroll
      setScrolled(window.scrollY > 50);

      // 2. Active link highlighting based on scroll position
      const sections = ['home', 'about', 'services', 'contact'];
      let current = '';
      
      sections.forEach(section => {
        const element = document.getElementById(section);
        if (element) {
          const sectionTop = element.offsetTop - 150;
          const sectionHeight = element.clientHeight;
          if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            current = section;
          }
        }
      });
      if (current) {
        setActiveLink(current);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
          
          {/* Logo with Picture */}
          <a href="#home" className="logo" onClick={closeMenu}>
            <div className="logo-avatar-wrap">
              <img src="/a.png" alt="Ghullam Abbas" className="logo-avatar" />
            </div>
            <div className="logo-text-group">
              <span className="logo-text">Ghullam</span>
              <span className="logo-dot">.dev</span>
            </div>
          </a>

          {/* Desktop Links */}
          <ul className="nav-links desktop-only">
            {['home', 'about', 'services', 'contact'].map((item) => (
              <li key={item}>
                <a 
                  href={`#${item}`} 
                  className={activeLink === item ? 'active' : ''}
                  onClick={closeMenu}
                >
                  {item.charAt(0).toUpperCase() + item.slice(1)}
                </a>
              </li>
            ))}
            <li>
              <a href="#contact" className="nav-cta-btn" onClick={closeMenu}>
                Hire Me
              </a>
            </li>
          </ul>

          {/* Mobile Hamburger Icon */}
          <div 
            className={`menu-icon ${isOpen ? 'active' : ''}`} 
            onClick={toggleMenu}
          >
            <span></span>
            <span></span>
            <span></span>
          </div>

          {/* Mobile Menu Overlay */}
          <div className={`mobile-menu ${isOpen ? 'open' : ''}`}>
            <ul className="mobile-links">
              {['home', 'about', 'services', 'contact'].map((item, index) => (
                <li key={item} style={{ transitionDelay: `${index * 0.1}s` }}>
                  <a 
                    href={`#${item}`} 
                    className={activeLink === item ? 'active' : ''}
                    onClick={closeMenu}
                  >
                    {item.charAt(0).toUpperCase() + item.slice(1)}
                  </a>
                </li>
              ))}
              <li style={{ transitionDelay: '0.4s' }}>
                <a href="#contact" className="nav-cta-btn mobile-cta" onClick={closeMenu}>
                  Hire Me
                </a>
              </li>
            </ul>
          </div>

        </div>
      </nav>
    </>
  );
};

export default Navbar;