'use client';

import { useEffect, useRef } from 'react';
import styles from './TheChallenge.module.css';

const stats = [
    {
        value: '1.5°C',
        label: 'Global warming limit we must not exceed',
        color: '#e5243b',
    },
    {
        value: '17',
        label: 'UN Sustainable Development Goals',
        color: '#dda63a',
    },
    {
        value: '2030',
        label: 'The deadline for global sustainable development',
        color: '#4c9f38',
    },
];

export default function TheChallenge() {
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add(styles.visible);
                    }
                });
            },
            { threshold: 0.2 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <section id="challenge" className={`section section--dark ${styles.challenge}`} ref={sectionRef}>
            {/* Animated gradient background */}
            <div className={styles.gradientBg}></div>

            {/* Grid overlay */}
            <div className={styles.grid}></div>

            <div className={`container ${styles.content}`}>
                <div className={styles.header}>
                    <span className={styles.label}>The Challenge</span>
                    <h2 className={styles.title}>
                        Numbers That <span className={styles.highlight}>Demand Action</span>
                    </h2>
                </div>

                <div className={styles.stats}>
                    {stats.map((stat, index) => (
                        <div
                            key={stat.label}
                            className={styles.statCard}
                            style={{ '--stat-color': stat.color, '--index': index } as React.CSSProperties}
                        >
                            <span className={styles.statValue}>{stat.value}</span>
                            <span className={styles.statLabel}>{stat.label}</span>
                        </div>
                    ))}
                </div>

                <div className={styles.cta}>
                    <p className={styles.ctaText}>
                        Together, let&apos;s build a <strong>sustainable tomorrow</strong>
                    </p>
                    <a href="#focus" className="btn btn--primary">
                        See Our Focus Areas
                        <span className={styles.arrow}>→</span>
                    </a>
                </div>
            </div>
        </section>
    );
}
