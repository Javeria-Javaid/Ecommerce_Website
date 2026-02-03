# Compatto Project Implementation Guide

This guide provides a step-by-step walkthrough of the source code for the Compatto landing page project. It explains each component, provides the detailed code (JSX and CSS), and instructions on how to assemble everything in `App.jsx`.

**Project Location**: `c:\Users\Shani\Desktop\ecommerce\ecommerce`

---

## Step 1: Global Styles (`src/index.css`)

**Goal**: Define the design system (colors, fonts, resets) that will be used across the entire application.

**Action**: Open `src/index.css` and **replace** its content with the following code.

```css
/* Import Google Fonts: 'Inter' for body text and 'Playfair Display' for headings */
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400&display=swap');

/* Define global CSS variables for consistent theming across the app */
:root {
  /* Cream background color */
  --color-bg: #F5F2ED;
  /* Charcoal color for main text */
  --color-text-main: #2D2D2D;
  /* Muted gray for secondary text */
  --color-text-muted: #555555;
  /* Muted Bronze/Brown for accents and primary buttons */
  --color-accent: #A08D7B; 
  /* Lighter version of the accent color */
  --color-accent-light: #C5B4A5;
  /* Dark color for specific cards */
  --color-dark: #1F1F1F;
  /* Pure white */
  --color-white: #FFFFFF;
  
  /* Font family variables */
  --font-serif: 'Playfair Display', serif;
  --font-sans: 'Inter', sans-serif;

  /* Border radius consistencies */
  --radius-lg: 24px;   /* Standard large rounded corner */
  --radius-xl: 32px;   /* Extra large rounded corner (e.g., Hero) */
  --radius-pill: 9999px; /* Fully rounded 'pill' shape */
  
  /* Standard vertical spacing between sections */
  --spacing-container: 100px;
}

/* Reset default browser styles */
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

/* Body defaults */
body {
  font-family: var(--font-sans);
  background-color: var(--color-bg);
  color: var(--color-text-main);
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
}

h1, h2, h3, h4, h5, h6 {
  font-family: var(--font-serif);
  font-weight: 500;
  line-height: 1.2;
}

a {
  text-decoration: none;
  color: inherit;
}

ul {
  list-style: none;
}

img {
  max-width: 100%;
  display: block;
}

/* Main Container Utility */
.container {
  max-width: 1400px; 
  margin: 0 auto;
  padding: 0 24px;
}

/* Utility Classes */
.text-serif { font-family: var(--font-serif); }
.text-sans { font-family: var(--font-sans); }

/* Button Base Styles */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 12px 28px;
  border-radius: var(--radius-pill);
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  border: none;
  font-size: 0.95rem;
}

.btn-primary {
  background-color: var(--color-text-main);
  color: var(--color-white);
}

.btn-primary:hover {
  background-color: #000;
  transform: translateY(-2px);
}

/* Scrollbar customization */
::-webkit-scrollbar {
  width: 8px;
}
::-webkit-scrollbar-track {
  background: var(--color-bg);
}
::-webkit-scrollbar-thumb {
  background: #ccc;
  border-radius: 4px;
}
```

---

## Step 2: Navbar Component

**Goal**: Create the top navigation bar.

1.  **Create File**: `src/components/Navbar.jsx`
2.  **Create File**: `src/components/Navbar.css`

**Code for `Navbar.jsx`**:
```jsx
import React from 'react';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="container navbar-container">
        <a href="#" className="logo">Compatto</a>
        
        <ul className="nav-links">
          <li><a href="#who-we-are">Who we are</a></li>
          <li><a href="#process">The Challenges</a></li>
          <li><a href="#solution">Get Started</a></li>
          <li><a href="#why-choose">Who Choose Us</a></li>
        </ul>

        <button className="contact-btn">
          Contact us
        </button>
      </div>
    </nav>
  );
};
export default Navbar;
```

**Code for `Navbar.css`**:
```css
.navbar {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 100;
  padding: 30px 0;
  background: transparent;
}

.navbar-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.logo {
  font-family: var(--font-sans);
  font-size: 1.5rem;
  font-weight: 600;
  letter-spacing: -0.5px;
  color: var(--color-text-main);
  text-decoration: none;
}

.nav-links {
  display: flex;
  gap: 40px;
}

.nav-links a {
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--color-text-main);
  opacity: 0.8;
  transition: opacity 0.3s;
}

.nav-links a:hover {
  opacity: 1;
}

.contact-btn {
  background-color: var(--color-accent);
  color: white;
  border: none;
  padding: 10px 24px;
  border-radius: var(--radius-pill);
  font-family: var(--font-sans);
  font-size: 0.9rem;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.3s;
}

.contact-btn:hover {
  background-color: #8c7a66;
}

@media (max-width: 768px) {
  .nav-links {
    display: none;
  }
}
```

---

## Step 3: Hero Component

**Goal**: Create the main visual area with the large background image and headline.

1.  **Create File**: `src/components/Hero.jsx`
2.  **Create File**: `src/components/Hero.css`

**Code for `Hero.jsx`**:
```jsx
// We use framer-motion here for the fade-in-up animations
import React from 'react';
import { motion } from 'framer-motion';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="container hero-container">
        <div className="hero-bg-wrapper">
            <img 
                src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000&auto=format&fit=crop" 
                alt="Minimalist Interior" 
                className="hero-bg-img"
            />
            <div className="hero-overlay"></div>
            
            <div className="hero-content">
                {/* Animated Heading */}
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

                {/* Animated Description and Button */}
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
```

**Code for `Hero.css`**:
```css
.hero {
  padding-top: 100px;
  padding-bottom: 50px;
}

.hero-bg-wrapper {
  position: relative;
  width: 100%;
  height: 650px;
  border-radius: var(--radius-xl);
  overflow: hidden;
  display: flex;
  align-items: flex-end;
}

.hero-bg-img {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  z-index: 1;
}

.hero-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(to bottom, rgba(0,0,0,0.1), rgba(0,0,0,0.4));
  z-index: 2;
}

.hero-content {
  position: relative;
  z-index: 3;
  width: 100%;
  padding: 60px;
  color: #fff;
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  flex-wrap: wrap;
  gap: 40px;
}

.hero-title {
  font-size: 3.5rem;
  line-height: 1.1;
  max-width: 600px;
  font-weight: 500;
}

.hero-title .font-light {
    font-weight: 300;
}

.hero-bottom-row {
  max-width: 500px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.hero-desc {
  font-size: 1rem;
  line-height: 1.5;
  opacity: 0.9;
}

.hero-cta {
  background-color: #fff;
  color: var(--color-text-main);
  padding: 14px 28px;
  border-radius: var(--radius-pill);
  border: none;
  font-weight: 500;
  cursor: pointer;
  align-self: flex-start;
  transition: transform 0.2s;
}

.hero-cta:hover {
  transform: scale(1.05); /* Slight grow on hover */
}
```

---

## Step 4: Stats Component

**Goal**: Create the statistics cards and "Who We Are" section.

1.  **Create File**: `src/components/Stats.jsx`
2.  **Create File**: `src/components/Stats.css`

**Code for `Stats.jsx`**:
```jsx
import React from 'react';
import { motion } from 'framer-motion';
import './Stats.css';

const Stats = () => {
  return (
    <section className="stats section-padding" id="who-we-are">
      <div className="container stats-grid">
        {/* Left Brown Card */}
        <motion.div 
          className="stats-card-brown"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
            <div className="stats-pattern">
             {/* Simple SVG Pattern */}
             <svg width="100" height="100" viewBox="0 0 100 100" fill="none" className="pattern-svg">
                 <path d="M10,50 Q30,10 50,50 T90,50" stroke="rgba(255,255,255,0.2)" strokeWidth="2"/>
                 <path d="M10,60 Q30,20 50,60 T90,60" stroke="rgba(255,255,255,0.2)" strokeWidth="2"/>
                 <path d="M10,40 Q30,0 50,40 T90,40" stroke="rgba(255,255,255,0.2)" strokeWidth="2"/>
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

        {/* Right Info Card */}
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
                    <br/><br/>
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
```

**Code for `Stats.css`**:
```css
.stats-grid {
  display: grid;
  grid-template-columns: 1.2fr 2fr;
  gap: 30px;
}

.stats-card-brown {
  background-color: var(--color-accent);
  border-radius: var(--radius-lg);
  padding: 40px;
  color: white;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 400px;
  position: relative;
  overflow: hidden;
}

.stat-number {
  font-size: 3.5rem;
  font-weight: 400;
  font-family: var(--font-serif);
}

.stat-label {
  font-size: 1rem;
  opacity: 0.9;
}

.stats-info {
  background-color: #EBE6DF;
  border-radius: var(--radius-lg);
  display: flex;
  overflow: hidden;
}

.info-text {
  flex: 1;
  padding: 50px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.info-badge {
    text-transform: uppercase;
    font-size: 0.8rem;
    letter-spacing: 1px;
    font-weight: 600;
    margin-bottom: 20px;
    color: var(--color-text-muted);
}

.info-title {
  font-size: 2rem;
  margin-bottom: 20px;
  color: var(--color-text-main);
}

.info-image-wrapper {
  flex: 1;
  position: relative;
}

/* Circle clip-path to mimic the organic shape */
.info-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  clip-path: circle(75% at 90% 50%);
}
```

---

## Step 5: Process Component

**Goal**: Create the "After-Sales Support" card with the stack effect.

1.  **Create File**: `src/components/Process.jsx`
2.  **Create File**: `src/components/Process.css`

**Code for `Process.jsx`**:
```jsx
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
            <h2>How We <span style={{color: 'var(--color-accent)'}}>Simplify</span> Your<br/>Furnishing Experience</h2>
        </motion.div>

        <div className="process-content-wrapper">
            <div className="process-left">
                <div className="process-card active">
                    <span className="watermark-number">5</span>
                    <h3>After-Sales Support <br/> and Maintenance</h3>
                    <p>
                        Our commitment to your satisfaction extends beyond the final installation. 
                        We conduct a through final walkthrough to ensure your satisfaction.
                    </p>
                </div>
                <div className="process-card-stack stack-1"></div>
                <div className="process-card-stack stack-2"></div>
            </div>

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
```

**Code for `Process.css`**:
```css
.process-content-wrapper {
    display: flex;
    gap: 40px;
    align-items: stretch;
}

.process-left {
    flex: 1;
    position: relative;
    min-height: 450px;
}

.process-right {
    flex: 1.2;
    border-radius: var(--radius-lg);
    overflow: hidden;
}

.process-card {
    background-color: white;
    padding: 60px;
    border-radius: var(--radius-lg);
    height: 100%;
    position: relative;
    z-index: 10;
    box-shadow: 0 10px 30px rgba(0,0,0,0.05);
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
}

.watermark-number {
    position: absolute;
    top: 30px;
    left: 40px;
    font-size: 8rem;
    font-family: var(--font-serif);
    color: #F5F2ED;
    z-index: -1;
    font-weight: 400;
    line-height: 1;
}

.process-card-stack {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    border-radius: var(--radius-lg);
    background-color: white;
    z-index: 5;
    border: 1px solid rgba(0,0,0,0.05);
}

.stack-1 {
    transform: translateY(-15px) scale(0.95);
    z-index: 9;
    opacity: 0.8;
}
.stack-2 {
    transform: translateY(-30px) scale(0.9);
    z-index: 8;
    opacity: 0.6;
}
```

---

## Step 6: Features Component

**Goal**: Create the masonry grid for "Why Choose Compatto".

1.  **Create File**: `src/components/Features.jsx`
2.  **Create File**: `src/components/Features.css`

**Code for `Features.jsx`**:
```jsx
import React from 'react';
import { motion } from 'framer-motion';
import './Features.css';

const Features = () => {
    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.2 }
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
            <motion.div className="feature-card card-small bg-cream" variants={item}>
                <h3>End-to-End Solutions</h3>
                <p>We manage every aspect of your furnishing project, saving you time and resources.</p>
                <div className="card-graphic abstract-lines"></div>
            </motion.div>

            <motion.div className="feature-card card-small bg-cream" variants={item}>
                <h3>After-Sales Support</h3>
                <p>We are committed to providing ongoing support & offer comprehensive after-sales support.</p>
                <div className="card-graphic circle-gradient"></div>
            </motion.div>

             <motion.div className="feature-card card-large bg-dark" variants={item}>
                <h3>No Variety Restrictions</h3>
                <p>We partner with any vendor meeting our quality standards...</p>
            </motion.div>

            <motion.div className="feature-card card-wide" variants={item}>
                <img src="https://images.unsplash.com/photo-1538688536322-12651b3e954c?q=80&w=1000&auto=format&fit=crop" alt="Quality" className="card-bg-img"/>
                <div className="card-content-overlay">
                    <h3>Superior Quality</h3>
                    <p>Our partnerships with the best suppliers grant us access to the finest materials.</p>
                </div>
            </motion.div>

             <motion.div className="feature-card card-wide" variants={item}>
                 <img src="https://images.unsplash.com/photo-1556228453-efd6c1ff04d6?q=80&w=1000&auto=format&fit=crop" alt="Bespoke" className="card-bg-img"/>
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
```

**Code for `Features.css`**:
```css
.features-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 24px;
}

.feature-card {
    border-radius: var(--radius-lg);
    padding: 30px;
    position: relative;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
}

.bg-cream {
    background-color: #EBE6DF;
    color: var(--color-text-main);
}

.bg-dark {
    background-color: #3C2F2F; 
    background: linear-gradient(135deg, #3C2F2F 0%, #291F1F 100%);
    color: white;
}

.card-small {
    grid-column: span 1;
    min-height: 250px;
}

.card-large {
    grid-column: span 2;
    grid-row: span 1;
    min-height: 250px;
}

.card-wide {
    grid-column: span 2;
    min-height: 300px;
    color: white;
}

.card-bg-img {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    z-index: 1;
    transition: transform 0.5s;
}

.feature-card:hover .card-bg-img {
    transform: scale(1.05);
}
```

---

## Step 7: Final Assembly - Updating `App.jsx`

**Goal**: Import all the components you just created and arrange them in the main view.

**Action**: Open `src/App.jsx` and **replace** its content with the following code.

```jsx
import React from 'react';

// 1. IMPORT YOUR COMPONENTS
// Note: Ensure the files exist in the paths specified below
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Process from './components/Process';
import Features from './components/Features';

function App() {
  return (
    <div className="App">
      {/* 2. RENDER COMPONENTS IN ORDER */}
      
      {/* Top Navigation Bar */}
      <Navbar />
      
      {/* Large Hero/Header Section */}
      <Hero />
      
      {/* 'Who We Are' Stats Section */}
      <Stats />
      
      {/* 'How We Simplify' Process Section */}
      <Process />
      
      {/* 'Why Choose Us' Grid Section */}
      <Features />
      
      {/* Optional: Add a simple Footer manually here if you haven't created a component for it */}
      <footer style={{ padding: '40px', textAlign: 'center', opacity: 0.5, fontSize: '0.9rem' }}>
        &copy; {new Date().getFullYear()} Compatto. All rights reserved.
      </footer>
    </div>
  );
}

export default App;
```

**What to do after this:**
1.  Save all your files.
2.  Open your terminal/command prompt.
3.  Run `npm run dev` to start the local server.
4.  Open the localhost link to see your full application.
