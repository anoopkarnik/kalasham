'use client';

import { useEffect, useRef } from 'react';
import styles from './Hero.module.css';

export default function Hero() {
    const logoRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const logo = logoRef.current;
        if (!logo) return;

        const handleMouseMove = (e: MouseEvent) => {
            const rect = logo.getBoundingClientRect();
            const x = (e.clientX - rect.left - rect.width / 2) / 25;
            const y = (e.clientY - rect.top - rect.height / 2) / 25;
            logo.style.transform = `translate(${x}px, ${y}px)`;
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    const scrollToNext = () => {
        document.querySelector('#approach')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section id="hero" className={`section section--gradient ${styles.hero}`}>
            {/* Animated particles background */}
            <div className={styles.particles}>
                {[...Array(50)].map((_, i) => (
                    <span
                        key={i}
                        className={styles.particle}
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            animationDelay: `${Math.random() * 5}s`,
                            animationDuration: `${3 + Math.random() * 4}s`,
                        }}
                    />
                ))}
            </div>

            <div className={`container ${styles.content}`}>
                <div className={styles.logoWrapper} ref={logoRef}>
                    <div className={styles.logoGlow}></div>
                    <img
                        src="/logo.png"
                        alt="Kalasham Logo"
                        className={styles.logo}
                    />
                </div>

                <h1 className={styles.title}>
                    Empowering <span className={styles.highlight}>Sustainable</span> Futures
                </h1>

                <p className={styles.subtitle}>
                    Through the 17 United Nations Sustainable Development Goals,
                    we drive meaningful change for people, planet, and prosperity.
                </p>

                <div className={styles.cta}>
                    <a href="#focus" className="btn btn--primary">
                        Explore Our Mission
                        <span className={styles.arrow}>→</span>
                    </a>
                    <a href="#footer" className="btn btn--outline">
                        Get In Touch
                    </a>
                </div>
            </div>

            <button className={styles.scrollIndicator} onClick={scrollToNext}>
                <span className={styles.scrollText}>Scroll to explore</span>
                <span className={styles.scrollIcon}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path d="M7 10l5 5 5-5" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                </span>
            </button>
        </section>
    );
}
