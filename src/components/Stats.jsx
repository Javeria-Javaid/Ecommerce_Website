import React from 'react';
import { motion } from 'framer-motion';
import './Stats.css';

const Stats = () => {
    return (
        <section className="stats section-padding" id="who-we-are">
            <div className="container stats-grid">
                {/* Left Card - Stats */}
                <motion.div
                    className="stats-card-brown"
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="stats-pattern">
                        {/* Abstract circle lines SVG */}
                        <svg width="100" height="100" viewBox="0 0 100 100" fill="none" className="pattern-svg">
                            <path d="M10,50 Q30,10 50,50 T90,50" stroke="rgba(255,255,255,0.2)" strokeWidth="2" />
                            <path d="M10,60 Q30,20 50,60 T90,60" stroke="rgba(255,255,255,0.2)" strokeWidth="2" />
                            <path d="M10,40 Q30,0 50,40 T90,40" stroke="rgba(255,255,255,0.2)" strokeWidth="2" />
                        </svg>
                    </div>

                    <div className="stats-content">
                        <div className="stat-item">
                            <h3 className="stat-number">150+</h3>
                            <p className="stat-label">Furniture Suppliers</p>
                        </div>
                        <div className="stat-item">
                            <h3 className="stat-number">15+</h3>
                            <p className="stat-label">Years of Industry Experience</p>
                        </div>
                    </div>
                </motion.div>

                {/* Right Card - Context */}
                <motion.div
                    className="stats-info"
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="info-text">
                        <span className="info-badge">WHO WE ARE</span>
                        <h2 className="info-title">Global Furnishing Solutions</h2>
                        <p className="info-desc">
                            At Compatto, we understand the challenges of creating exceptional spaces that blend elegance, quality, and functionality.
                            <br /><br />
                            As Global Systems Contract solutions provider, we've made it our mission to simplify the furnishing process.
                        </p>
                    </div>
                    <div className="info-image-wrapper">
                        <img
                            src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=1000&auto=format&fit=crop"
                            alt="Team working"
                            className="info-img"
                        />
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Stats;
