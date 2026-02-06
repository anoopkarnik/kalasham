'use client';

import { useState, useEffect } from 'react';
import styles from './Navigation.module.css';

const menuItems = [
  { label: 'Home', href: '#hero' },
  { label: 'Our Approach', href: '#approach' },
  { label: 'The Challenge', href: '#challenge' },
  { label: 'Focus Areas', href: '#focus' },
  { label: 'SDG Impact', href: '#sdg' },
  { label: 'Contact', href: '#footer' },
];

const socialLinks = [
  { label: 'LinkedIn', icon: '💼', href: '#' },
  { label: 'Twitter', icon: '𝕏', href: '#' },
  { label: 'YouTube', icon: '▶️', href: '#' },
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleMenuClick = (href: string) => {
    setIsOpen(false);
    const element = document.querySelector(href);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
        <div className={styles.logo}>
          <span className={styles.logoIcon}>🏺</span>
          <span className={styles.logoText}>Kalasham</span>
        </div>
        
        <button 
          className={`${styles.menuBtn} ${isOpen ? styles.active : ''}`}
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </header>

      <nav className={`${styles.nav} ${isOpen ? styles.open : ''}`}>
        <div className={styles.navContent}>
          <ul className={styles.menuList}>
            {menuItems.map((item, index) => (
              <li 
                key={item.href} 
                className={styles.menuItem}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <button 
                  onClick={() => handleMenuClick(item.href)}
                  className={styles.menuLink}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
          
          <div className={styles.navFooter}>
            <div className={styles.socialLinks}>
              {socialLinks.map((link) => (
                <a 
                  key={link.label} 
                  href={link.href} 
                  className={styles.socialLink}
                  aria-label={link.label}
                >
                  {link.icon}
                </a>
              ))}
            </div>
            <p className={styles.tagline}>Empowering Sustainable Futures</p>
          </div>
        </div>
      </nav>
    </>
  );
}
