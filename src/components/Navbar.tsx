import { Menu, Moon, Sun, X } from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useDarkMode } from '../hooks';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isDark, setIsDark] = useDarkMode();
  const location = useLocation();
  const navItems = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Journey', href: '/journey' },
    { label: 'Projects', href: '/projects' },
    { label: 'Contact', href: '/contact' },
  ];

  return (
    <nav className="site-nav">
      <div className="site-nav-inner">
        <Link to="/" className="site-wordmark" onClick={() => setIsOpen(false)}>Ketaki Bharati<span> ·</span></Link>
        <div className={`site-links${isOpen ? ' is-open' : ''}`}>
          {navItems.map((item) => (
            <Link key={item.href} to={item.href} onClick={() => setIsOpen(false)} aria-current={location.pathname === item.href ? 'page' : undefined}>
              {item.label}
            </Link>
          ))}
        </div>
        <div className="site-nav-actions">
          <a className="nav-contact" href="mailto:work.ketakibharati@gmail.com">Let’s talk <span>↗</span></a>
          <button className="theme-toggle" onClick={() => setIsDark(!isDark)} aria-label="Toggle dark mode">
            {isDark ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <button className="menu-toggle" onClick={() => setIsOpen(!isOpen)} aria-label={isOpen ? 'Close menu' : 'Open menu'} aria-expanded={isOpen}>
            {isOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>
    </nav>
  );
};
