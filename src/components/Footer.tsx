'use client';

import styles from './Footer.module.css';

export default function Footer() {
    return (
        <footer id="footer" className={`section ${styles.footer}`}>
            <div className={styles.gradientTop}></div>

            <div className={`container ${styles.content}`}>
                <div className={styles.grid}>
                    {/* Company Info */}
                    <div className={styles.company}>
                        <div className={styles.logoWrapper}>
                            <span className={styles.logoIcon}>🏺</span>
                            <h3 className={styles.logoText}>Kalasham</h3>
                        </div>
                        <p className={styles.tagline}>
                            Sustainable Solutions Pvt Ltd
                        </p>
                        <p className={styles.description}>
                            Empowering sustainable futures through the 17 United Nations
                            Sustainable Development Goals.
                        </p>
                    </div>

                    {/* Contact Info */}
                    <div className={styles.contact}>
                        <h4 className={styles.sectionTitle}>Contact Us</h4>
                        <ul className={styles.contactList}>
                            <li className={styles.contactItem}>
                                <span className={styles.contactIcon}>📍</span>
                                <span>
                                    Flat No. 311, St.No.12, Sri Tirumala Millenium,<br />
                                    Manikchand Road, I.E. Nacharam, Uppal,<br />
                                    Hyderabad - 500076, Telangana
                                </span>
                            </li>
                            <li className={styles.contactItem}>
                                <span className={styles.contactIcon}>📧</span>
                                <a href="mailto:kalasham.sspl@gmail.com">kalasham.sspl@gmail.com</a>
                            </li>
                            <li className={styles.contactItem}>
                                <span className={styles.contactIcon}>📱</span>
                                <a href="tel:+919849940967">+91 9849940967</a>
                            </li>
                        </ul>
                    </div>

                    {/* Quick Links */}
                    <div className={styles.links}>
                        <h4 className={styles.sectionTitle}>Quick Links</h4>
                        <ul className={styles.linkList}>
                            <li><a href="#hero">Home</a></li>
                            <li><a href="#approach">Our Approach</a></li>
                            <li><a href="#challenge">The Challenge</a></li>
                            <li><a href="#focus">Focus Areas</a></li>
                            <li><a href="#sdg">SDG Impact</a></li>
                        </ul>
                    </div>

                    {/* SDG Wheel */}
                    <div className={styles.sdgSection}>
                        <h4 className={styles.sectionTitle}>Our Commitment</h4>
                        <div className={styles.sdgWheel}>
                            <div className={styles.wheelRing}>
                                {[...Array(17)].map((_, i) => (
                                    <span
                                        key={i}
                                        className={styles.wheelSegment}
                                        style={{
                                            transform: `rotate(${(i * 360) / 17}deg) translateY(-40px)`,
                                            backgroundColor: getSDGColor(i + 1),
                                        }}
                                    />
                                ))}
                            </div>
                            <span className={styles.wheelCenter}>17<br />Goals</span>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className={styles.bottom}>
                    <p className={styles.copyright}>
                        © 2025 Kalasham Sustainable Solutions Pvt Ltd. All rights reserved.
                    </p>
                    <p className={styles.cin}>
                        CIN: U72100TS2025PTC203223
                    </p>
                </div>
            </div>
        </footer>
    );
}

function getSDGColor(index: number): string {
    const colors = [
        '#e5243b', '#dda63a', '#4c9f38', '#c5192d', '#ff3a21',
        '#26bde2', '#fcc30b', '#a21942', '#fd6925', '#dd1367',
        '#fd9d24', '#bf8b2e', '#3f7e44', '#0a97d9', '#56c02b',
        '#00689d', '#19486a',
    ];
    return colors[index - 1] || '#dda63a';
}
