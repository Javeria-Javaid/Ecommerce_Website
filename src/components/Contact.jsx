import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import './Contact.css';

const Contact = () => {
    return (
        <section className="contact section-padding" id="contact">
            <div className="container">
                <div className="contact-wrapper">
                    <motion.div
                        className="contact-info"
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="section-title">Get in <span className="text-serif">Touch</span></h2>
                        <p className="contact-desc">
                            Ready to transform your space? Contact us for a consultation or quote.
                        </p>

                        <div className="info-items">
                            <div className="info-item">
                                <div className="icon-box"><Mail size={20} /></div>
                                <div>
                                    <h4>Email Us</h4>
                                    <p>info@compatto.com</p>
                                </div>
                            </div>
                            <div className="info-item">
                                <div className="icon-box"><Phone size={20} /></div>
                                <div>
                                    <h4>Call Us</h4>
                                    <p>+30 210 123 4567</p>
                                </div>
                            </div>
                            <div className="info-item">
                                <div className="icon-box"><MapPin size={20} /></div>
                                <div>
                                    <h4>Visit Us</h4>
                                    <p>123 Design Avenue, Athens, Greece</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        className="contact-form-wrapper"
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <form className="contact-form">
                            <div className="form-group">
                                <input type="text" placeholder="Your Name" className="form-input" />
                            </div>
                            <div className="form-group">
                                <input type="email" placeholder="Your Email" className="form-input" />
                            </div>
                            <div className="form-group">
                                <textarea placeholder="Message" rows="5" className="form-input"></textarea>
                            </div>
                            <button type="submit" className="btn btn-primary">
                                Send Message <Send size={16} style={{ marginLeft: '8px' }} />
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
