import React from 'react';
import { motion } from 'framer-motion';
import './Features.css';

const Features = () => {
    // Animation variants
    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
            }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    return (
        <section className="features section-padding" id="why-choose">
            <div className="container">
                <h2 className="section-title">Why <span className="text-serif">Choose</span> Compatto</h2>

                <motion.div
                    className="features-grid"
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                >
                    {/* 1. End to End */}
                    <motion.div className="feature-card card-small bg-cream" variants={item}>
                        <h3>End-to-End Solutions</h3>
                        <p>We manage every aspect of your furnishing project, saving you time and resources.</p>
                        <div className="card-graphic abstract-lines"></div>
                    </motion.div>

                    {/* 2. After Sales */}
                    <motion.div className="feature-card card-small bg-cream" variants={item}>
                        <h3>After-Sales Support</h3>
                        <p>We are committed to providing ongoing support & offer comprehensive after-sales support.</p>
                        <div className="card-graphic circle-gradient"></div>
                    </motion.div>

                    {/* 3. No Variety Restrictions (Dark, Large) */}
                    <motion.div className="feature-card card-large bg-dark" variants={item}>
                        <h3>No Variety Restrictions</h3>
                        <p>We partner with any vendor meeting our quality standards, providing the broadest selection of furniture solutions to suit your needs and preferences.</p>
                    </motion.div>

                    {/* 4. Superior Quality (Wide with image) */}
                    <motion.div className="feature-card card-wide" variants={item}>
                        <img src="https://images.unsplash.com/photo-1538688536322-12651b3e954c?q=80&w=1000&auto=format&fit=crop" alt="Quality" className="card-bg-img" />
                        <div className="card-content-overlay">
                            <h3>Superior Quality</h3>
                            <p>Our partnerships with the best suppliers grant us access to the finest materials.</p>
                        </div>
                    </motion.div>

                    {/* 5. Bespoke Furniture (Wide with image) */}
                    <motion.div className="feature-card card-wide" variants={item}>
                        <img src="https://images.unsplash.com/photo-1556228453-efd6c1ff04d6?q=80&w=1000&auto=format&fit=crop" alt="Bespoke" className="card-bg-img" />
                        <div className="card-content-overlay">
                            <h3>Bespoke Furniture</h3>
                            <p>We specialize in sourcing custom-made furniture pieces that perfectly match your vision.</p>
                        </div>
                    </motion.div>

                </motion.div>
            </div>
        </section>
    );
};

export default Features;
