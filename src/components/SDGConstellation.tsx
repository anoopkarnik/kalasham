'use client';

import { useEffect, useRef } from 'react';
import styles from './SDGConstellation.module.css';

const sdgKeywords = [
    { text: 'No Poverty', size: 1.2, x: 15, y: 20 },
    { text: 'Zero Hunger', size: 1, x: 75, y: 15 },
    { text: 'Good Health', size: 1.3, x: 40, y: 10 },
    { text: 'Quality Education', size: 1.1, x: 85, y: 35 },
    { text: 'Gender Equality', size: 0.9, x: 10, y: 45 },
    { text: 'Clean Water', size: 1.4, x: 55, y: 30 },
    { text: 'Affordable Energy', size: 1, x: 25, y: 60 },
    { text: 'Decent Work', size: 1.2, x: 70, y: 55 },
    { text: 'Innovation', size: 1.5, x: 45, y: 50 },
    { text: 'Reduced Inequalities', size: 0.9, x: 90, y: 70 },
    { text: 'Sustainable Cities', size: 1.3, x: 15, y: 75 },
    { text: 'Responsible Consumption', size: 1, x: 60, y: 75 },
    { text: 'Climate Action', size: 1.6, x: 35, y: 85 },
    { text: 'Life Below Water', size: 1.1, x: 80, y: 85 },
    { text: 'Life on Land', size: 1.2, x: 5, y: 90 },
    { text: 'Peace & Justice', size: 1, x: 50, y: 95 },
    { text: 'Partnerships', size: 1.4, x: 25, y: 35 },
];

export default function SDGConstellation() {
    const sectionRef = useRef<HTMLElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const handleMouseMove = (e: MouseEvent) => {
            const rect = container.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;

            const keywords = container.querySelectorAll(`.${styles.keyword}`);
            keywords.forEach((keyword, index) => {
                const depth = (index % 3) + 1;
                const moveX = x * depth * 20;
                const moveY = y * depth * 20;
                (keyword as HTMLElement).style.transform = `translate(${moveX}px, ${moveY}px)`;
            });
        };

        container.addEventListener('mousemove', handleMouseMove);
        return () => container.removeEventListener('mousemove', handleMouseMove);
    }, []);

    return (
        <section id="sdg" className={`section section--dark ${styles.constellation}`} ref={sectionRef}>
            {/* Starfield background */}
            <div className={styles.stars}>
                {[...Array(100)].map((_, i) => (
                    <span
                        key={i}
                        className={styles.star}
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            animationDelay: `${Math.random() * 3}s`,
                        }}
                    />
                ))}
            </div>

            <div className={`container ${styles.content}`} ref={containerRef}>
                <div className={styles.header}>
                    <span className={styles.label}>SDG Impact</span>
                    <h2 className={styles.title}>
                        Our <span className={styles.highlight}>Sustainable</span> Universe
                    </h2>
                    <p className={styles.subtitle}>
                        Hover to explore the 17 Sustainable Development Goals we champion
                    </p>
                </div>

                <div className={styles.keywordCloud}>
                    {sdgKeywords.map((keyword, index) => (
                        <span
                            key={keyword.text}
                            className={styles.keyword}
                            style={{
                                left: `${keyword.x}%`,
                                top: `${keyword.y}%`,
                                fontSize: `${keyword.size}rem`,
                                animationDelay: `${index * 0.1}s`,
                            }}
                        >
                            {keyword.text}
                        </span>
                    ))}
                </div>

                <div className={styles.centerLogo}>
                    <span className={styles.logoIcon}>🏺</span>
                    <span className={styles.logoText}>Kalasham</span>
                </div>
            </div>
        </section>
    );
}
