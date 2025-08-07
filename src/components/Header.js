import { useState } from 'react';
import { GiHamburgerMenu } from "react-icons/gi";
import CloseIcon from './CloseIcon';
import MenuIcon from './MenuIcon';
import '../App.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Partners', href: '#partners' },
    { name: 'How we Work', href: '#how-we-work' },
    { name: 'Review', href: '#review' },
    { name: 'Charity', href: '#charity' },
  ];
  
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo-section">
          <a href="#home" className="brand-name">
            <img src="/images/logo.png" alt="logo" className="logo" />
            <span>The Creator</span>
          </a>
        </div>
        <nav className="desktop-nav">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="nav-link text-font">
              {link.name}
            </a>
          ))}
        </nav>
        <div className="desktop-join-btn">
          <a href="#" className="join-btn text-font">
            Join The Creator
          </a>
        </div>
        
        <div className="mobile-menu-btn">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="menu-btn">
            {isMenuOpen ? <CloseIcon /> : <GiHamburgerMenu size="32px" />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="mobile-menu">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="mobile-nav-link">
              {link.name}
            </a>
          ))}
          <div className="mobile-join-btn">
            <a href="#" className="join-btn">
              Join The Creator
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

export default Header; 