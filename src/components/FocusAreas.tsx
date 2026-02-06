'use client';

import { useState, useEffect, useRef } from 'react';
import styles from './FocusAreas.module.css';

const tabs = [
    {
        id: 'environment',
        label: 'Environment',
        icon: '🌍',
        color: '#4c9f38',
        sdgs: [6, 7, 12, 13, 14, 15],
        title: 'Protecting Our Planet',
        description: 'We work towards clean water, renewable energy, responsible consumption, climate action, and preserving life on land and below water.',
        initiatives: [
            'Sustainable resource management',
            'Climate change mitigation strategies',
            'Biodiversity conservation programs',
            'Circular economy solutions',
        ],
    },
    {
        id: 'social',
        label: 'Social',
        icon: '👥',
        color: '#e5243b',
        sdgs: [1, 2, 3, 4, 5, 10, 16],
        title: 'Empowering Communities',
        description: 'Our social initiatives focus on ending poverty and hunger, ensuring health, quality education, gender equality, and building peaceful societies.',
        initiatives: [
            'Community development programs',
            'Health and wellbeing initiatives',
            'Educational empowerment',
            'Social inclusion projects',
        ],
    },
    {
        id: 'economic',
        label: 'Economic',
        icon: '📈',
        color: '#dda63a',
        sdgs: [8, 9, 11, 17],
        title: 'Driving Sustainable Growth',
        description: 'We promote decent work, industry innovation, sustainable cities, and global partnerships for achieving the goals.',
        initiatives: [
            'Sustainable business consulting',
            'Green infrastructure development',
            'Partnership building',
            'Innovation incubation',
        ],
    },
];

const sdgNames: { [key: number]: string } = {
    1: 'No Poverty',
    2: 'Zero Hunger',
    3: 'Good Health',
    4: 'Quality Education',
    5: 'Gender Equality',
    6: 'Clean Water',
    7: 'Clean Energy',
    8: 'Decent Work',
    9: 'Industry & Innovation',
    10: 'Reduced Inequalities',
    11: 'Sustainable Cities',
    12: 'Responsible Consumption',
    13: 'Climate Action',
    14: 'Life Below Water',
    15: 'Life on Land',
    16: 'Peace & Justice',
    17: 'Partnerships',
};

export default function FocusAreas() {
    const [activeTab, setActiveTab] = useState(0);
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

    const currentTab = tabs[activeTab];

    return (
        <section id="focus" className={`section section--light ${styles.focus}`} ref={sectionRef}>
            <div className={styles.decorCircle}></div>

            <div className={`container ${styles.content}`}>
                <div className={styles.header}>
                    <span className={styles.label}>Our Focus</span>
                    <h2 className={styles.title}>
                        Areas of <span className={styles.highlight}>Impact</span>
                    </h2>
                </div>

                {/* Tab Navigation */}
                <div className={styles.tabs}>
                    {tabs.map((tab, index) => (
                        <button
                            key={tab.id}
                            className={`${styles.tab} ${activeTab === index ? styles.active : ''}`}
                            onClick={() => setActiveTab(index)}
                            style={{ '--tab-color': tab.color } as React.CSSProperties}
                        >
                            <span className={styles.tabIcon}>{tab.icon}</span>
                            <span className={styles.tabLabel}>{tab.label}</span>
                        </button>
                    ))}
                </div>

                {/* Tab Content */}
                <div className={styles.tabContent} key={currentTab.id}>
                    <div className={styles.tabGrid}>
                        <div className={styles.tabInfo}>
                            <h3 className={styles.tabTitle} style={{ color: currentTab.color }}>
                                {currentTab.title}
                            </h3>
                            <p className={styles.tabDescription}>{currentTab.description}</p>

                            <ul className={styles.initiatives}>
                                {currentTab.initiatives.map((item) => (
                                    <li key={item} className={styles.initiative}>
                                        <span className={styles.checkIcon} style={{ color: currentTab.color }}>✓</span>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className={styles.sdgGrid}>
                            <h4 className={styles.sdgTitle}>Related SDGs</h4>
                            <div className={styles.sdgCards}>
                                {currentTab.sdgs.map((sdg) => (
                                    <div
                                        key={sdg}
                                        className={styles.sdgCard}
                                        style={{ '--sdg-color': currentTab.color } as React.CSSProperties}
                                    >
                                        <span className={styles.sdgNumber}>{sdg}</span>
                                        <span className={styles.sdgName}>{sdgNames[sdg]}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
