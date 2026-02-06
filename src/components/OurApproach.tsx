'use client';

import { useEffect, useRef } from 'react';
import styles from './OurApproach.module.css';

const pillars = [
    {
        icon: '🔬',
        title: 'Research',
        description: 'Deep understanding of sustainability challenges through rigorous analysis and stakeholder engagement.',
        color: '#26bde2',
    },
    {
        icon: '💡',
        title: 'Innovation',
        description: 'Developing cutting-edge sustainable solutions that balance environmental, social, and economic needs.',
        color: '#4c9f38',
    },
    {
        icon: '🎯',
        title: 'Impact',
        description: 'Driving measurable change aligned with the 17 UN Sustainable Development Goals by 2030.',
        color: '#dda63a',
    },
];

export default function OurApproach() {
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
            { threshold: 0.3 }
        );

        const cards = sectionRef.current?.querySelectorAll(`.${styles.card}`);
        cards?.forEach((card) => observer.observe(card));

        return () => observer.disconnect();
    }, []);

    return (
        <section id="approach" className={`section section--light ${styles.approach}`} ref={sectionRef}>
            <div className={styles.texture}></div>

            <div className={`container ${styles.content}`}>
                <div className={styles.header}>
                    <span className={styles.label}>Our Methodology</span>
                    <h2 className={styles.title}>
                        How We Drive <span className={styles.highlight}>Sustainable Change</span>
                    </h2>
                    <p className={styles.subtitle}>
                        Our three-pillar approach ensures comprehensive and lasting impact
                        across all dimensions of sustainable development.
                    </p>
                </div>

                <div className={styles.pillars}>
                    {pillars.map((pillar, index) => (
                        <div
                            key={pillar.title}
                            className={styles.card}
                            style={{ '--accent-color': pillar.color, '--delay': `${index * 0.2}s` } as React.CSSProperties}
                        >
                            <div className={styles.cardInner}>
                                <div className={styles.iconWrapper}>
                                    <span className={styles.icon}>{pillar.icon}</span>
                                    <div className={styles.iconRing}></div>
                                </div>
                                <h3 className={styles.cardTitle}>{pillar.title}</h3>
                                <p className={styles.cardDescription}>{pillar.description}</p>
                            </div>
                            <div className={styles.cardGlow}></div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
