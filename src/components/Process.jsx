import React from 'react';
import { motion } from 'framer-motion';
import './Process.css';

const Process = () => {
    return (
        <section className="process section-padding" id="process">
            <div className="container">
                <motion.div
                    className="process-header"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2>How We <span style={{ color: 'var(--color-accent)' }}>Simplify</span> Your<br />Furnishing Experience</h2>
                </motion.div>

                <div className="process-content-wrapper">
                    {/* Left: Active Card style layout */}
                    <div className="process-left">
                        <div className="process-card active">
                            <span className="watermark-number">5</span>
                            <h3>After-Sales Support <br /> and Maintenance</h3>
                            <p>
                                Our commitment to your satisfaction extends beyond the final installation.
                                We conduct a through final walkthrough to ensure your satisfaction,
                                and offer comprehensive after-sales support.
                            </p>
                        </div>
                        {/* Background stacked cards illusion */}
                        <div className="process-card-stack stack-1"></div>
                        <div className="process-card-stack stack-2"></div>
                    </div>

                    {/* Right: Image */}
                    <motion.div
                        className="process-right"
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <img
                            src="https://images.unsplash.com/photo-1578502085790-25e24b7a13c7?q=80&w=1000&auto=format&fit=crop"
                            alt="Luxury Lobby"
                            className="process-img"
                        />
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Process;
