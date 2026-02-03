import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import './Hero.css';

const Hero = () => {
    return (
        <section className="hero">
            <div className="container hero-container">
                {/* Background Image Container - Rounded */}
                <div className="hero-bg-wrapper">
                    <img
                        src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000&auto=format&fit=crop"
                        alt="Minimalist Interior"
                        className="hero-bg-img"
                    />
                    <div className="hero-overlay"></div>

                    <div className="hero-content">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <h1 className="hero-title">
                                Bringing Simplicity <br />
                                <span className="font-light">In The Furnishing Market</span>
                            </h1>
                        </motion.div>

                        <motion.div
                            className="hero-bottom-row"
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                        >
                            <p className="hero-desc">
                                Compatto simplifies the complex process of furnishing all-inclusive,
                                boutique & high-end hotels, and luxury residences in Greece & Cyprus.
                            </p>
                            <button className="hero-cta">
                                Start Your Furnishing Journey
                            </button>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
