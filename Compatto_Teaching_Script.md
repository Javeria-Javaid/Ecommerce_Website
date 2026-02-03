# Compatto Landing Page - Teaching Script & Lesson Plan

**Objective**: Teach students how to build a premium, responsive React landing page from scratch using Vite, CSS, and Framer Motion.

**Duration**: Approx. 90-120 Minutes
**Prerequisites**: Basic knowledge of React, CSS, and Terminal.

---

## 🟢 Introduction (5 Minutes)

**Instructor Script**:
"Hello everyone! Today we are going to build 'Compatto' – a high-end, minimalist furniture landing page. We will focus on three key things:
1.  **Aesthetics**: Using soft earth tones and typography to create a premium feel.
2.  **Layout**: Using CSS Grid and Flexbox for complex layouts like 'Masonry' grids.
3.  **Animation**: Using `Framer Motion` for smooth entry animations that make the site feel alive."

**Action**: Show the final result (screenshot or running demo if available) to get them excited.

---

## 🟢 Step 0: Setup (10 Minutes)

**Instructor Script**:
"Let's start by scaffolding our project. We'll use Vite because it's fast. We also need two libraries: `lucide-react` for icons and `framer-motion` for animations."

**Command to Run**:
```bash
npm create vite@latest compatto -- --template react
cd compatto
npm install
npm install lucide-react framer-motion
npm run dev
```

**Teaching Point**:
*   Explain `npm create vite`: It sets up a modern build environment.
*   Explain `framer-motion`: It's the standard for React animations.

---

## 🟢 Step 1: The Foundation - Global CSS (15 Minutes)

**Instructor Script**:
"Before we build any components, we need a 'Design System'. We'll define our colors, fonts, and border radii in variables. This ensures consistency."

**Action**: Open `src/index.css` and delete everything. Add the following:

**Key Mechanics to Explain**:
*   `:root` variables: How changing `--color-accent` here updates it everywhere.
*   `* { box-sizing: border-box; }`: The most important line in CSS reset!
*   `.container`: A utility class to center content and specific max-width.

*(Provide the full CSS for index.css here - see source code file)*

---

## 🟢 Step 2: The Navbar - Positioning (15 Minutes)

**Instructor Script**:
"Our navbar needs to sit *on top* of the hero image, not above it. To do this, we use `position: absolute`. Let's build the component."

**Action**: Create `src/components/Navbar.jsx`.

**Code Highlight**:
```css
/* In Navbar.css */
.navbar {
  position: absolute; /* This overlays it */
  top: 0;
  width: 100%;
  z-index: 100; /* Ensures it's on top of the image */
  background: transparent;
}
```

**Teaching Point**:
*   Explain `z-index`: Lower numbers are behind, higher numbers are in front. The Hero image will be the background, so Navbar needs a higher index.

---

## 🟢 Step 3: The Hero - Animations (20 Minutes)

**Instructor Script**:
"The Hero section is the first thing users see. We want the text to gently 'float' up. We'll use `<motion.div>` from Framer Motion instead of a regular `<div>`."

**Action**: Create `src/components/Hero.jsx`.

**Code Highlight**:
```jsx
/* In Hero.jsx */
import { motion } from 'framer-motion';

<motion.div 
    initial={{ opacity: 0, y: 30 }}  // Start invisible and 30px down
    animate={{ opacity: 1, y: 0 }}   // End visible and at original position
    transition={{ duration: 0.8 }}   // Take 0.8 seconds
>
    <h1>Title...</h1>
</motion.div>
```

**Teaching Point**:
*   **Props in Framer Motion**: `initial` vs `animate`. It's declarative animation!

---

## 🟢 Step 4: Stats Section - Grid Layout (15 Minutes)

**Instructor Script**:
"Now for the 'Who We Are' section. We have a split layout: a brown card on the left and text/image on the right. CSS Grid is perfect for this."

**Action**: Create `src/components/Stats.jsx`.

**Code Highlight**:
```css
/* In Stats.css */
.stats-grid {
  display: grid;
  grid-template-columns: 1.2fr 2fr; /* Left is smaller (1.2), Right is bigger (2) */
  gap: 30px;
}
```

**Teaching Point**:
*   Explain `fr` units: "Fractional" units divide the available space. 1.2fr + 2fr means the space is split roughly 37% / 63%.

---

## 🟢 Step 5: Process Section - The 'Stack' Effect (15 Minutes)

**Instructor Script**:
"Look at the 'Process' card. It looks like it has cards stacked behind it. We don't need 3D software for this; we just use `position: absolute` on empty divs!"

**Action**: Create `src/components/Stats.jsx`.

**Code Highlight**:
```css
/* In Process.css */
.process-card {
    position: relative;
    z-index: 10; /* Top card */
}

.stack-1 {
    position: absolute;
    top: 0;
    transform: translateY(-15px) scale(0.95); /* Move up and shrink slightly */
    z-index: 9; /* Behind top card */
}
```

**Teaching Point**:
*   **Illusion of Depth**: Using `scale` and `translateY` creates a 3D effect efficiently.

---

## 🟢 Step 6: Features - Bento/Masonry Grid (15 Minutes)

**Instructor Script**:
"Finally, the 'Features' section. We want a modern 'Bento Box' grid layout. We'll use `grid-column: span` to make some cards wide and some small."

**Action**: Create `src/components/Features.jsx`.

**Code Highlight**:
```css
/* In Features.css */
.features-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr); /* 4 equal columns */
}

.card-small { grid-column: span 1; } /* Takes 1 column */
.card-large { grid-column: span 2; } /* Takes 2 columns */
```

**Teaching Point**:
*   **Spans**: This is how you break the rigid grid structure to make it look organic and interesting.

---

## 🟢 Step 7: Assembly (10 Minutes)

**Instructor Script**:
"We have all our Lego blocks (components). Now, let's stack them in `App.jsx`."

**Action**: Update `src/App.jsx` to import and render `<Navbar />`, `<Hero />`, etc.

---

## 🟢 Conclusion & Q&A

**Instructor Script**:
"And that's it! We've built a premium page.
*   We used CSS Variables for theming.
*   We used Position Absolute for layering.
*   We used CSS Grid for layout.
*   We used Framer Motion for polish.

Try changing the `--color-accent` variable in `index.css` now, and watch the whole site change color instantly!"
