# Product Requirements Document (PRD)
## Srikara Hospital - 360° Interactive Anatomy Explorer

---

## 1. Product Vision & Overview
The **Srikara Hospital 360° Interactive Anatomy Explorer** is a premium, web-based clinical interactive visualization tool designed to showcase **Srikara Hospital’s** medical, surgical, and technological expertise. 

Driven by a seamless 224-frame high-resolution image sequence (`ezgif-frame-001.jpg` to `ezgif-frame-224.jpg`), the application transitions smoothly from a **Hospital exterior** into the deepest systems of the human body: **Brain (Neuro), Heart (Cardio), Liver/Abdomen (Gastro), and Joints/Bones (Orthopedics)**.

It provides patients, students, and practitioners with an engaging, immersive 3D-like scrolling/swiping experience that spotlights specialized clinical departments, advanced robotic capabilities, and medical leadership.

---

## 2. Key Interactive Features & User Interface (UI)
The screen layout is divided into four main functional zones layered over a full-screen dynamic rendering context:

1. **🏥 Full-Screen HTML5 Canvas Render Engine**:
   - Renders the image frames on-the-fly dynamically adjusted to the viewport's physical pixel ratio.
   - Fits and centers each frame without aspect ratio distortion using a custom mathematical `cover` scale algorithm.

2. **⚡ Side-Mounted Anatomy HUD Navigation**:
   - A vertical sidebar on the left containing clickable glowing nodes representing key anatomical sectors.
   - Highlights the active organ system relative to the frame sequence index.
   - Actuating a node triggers a smooth, cubic-eased autoscroll transition to the start frame of that department.

3. **📊 Slide-In Clinical Diagnostic Panel**:
   - A glassmorphic card on the right that displays rich clinical information matching the active anatomical region.
   - Highlights departmental statistics, advanced clinical procedures, and chief specialist doctor spotlights (e.g. Dr. Bhanu Prasad for Orthopedics, Dr. Sudheer Kumar for Neuroscience).

4. **🎮 Telemetry Control Panel**:
   - A bottom footer housing the playback deck: play/pause autoplay scan, reset buttons, frame numerical readout, speed selectors (`0.5x`, `1x`, `2x`), and a high-precision range scrubbing track.

---

## 3. Detailed Engineering Architecture & Systems

### A. Technical Stack
- **Core Framework**: React 19 + TypeScript 5
- **Build Tool & Server**: Vite 8
- **Icons**: Lucide React
- **Styling**: Vanilla CSS3 (Custom Glassmorphism, CSS Grid backdrop, glowing borders, custom slide animations)

### B. Map of Frame Sequences & Departments
The 224 images are divided into five distinct diagnostic phases:
```
[Frame 001 - 025] 🏥 Srikara Hospital (Exterior Facade & Reception)
       │
[Frame 026 - 080] 🧠 Neuroscience Centre (Brain, Spine & Nerves)
       │
[Frame 081 - 128] 🫀 Cardio-Vascular Unit (Heart & Blood Vessels)
       │
[Frame 129 - 170] 🥗 Gastroenterology Centre (Liver & Abdominal Organs)
       │
[Frame 171 - 224] 🦴 Robotic Orthopedics (Joints & Bones - Srikara Specialty!)
```

---

## 4. Interaction Mechanics & Control Logic

### A. Preloading & Asset Caching Queue
To achieve a liquid-smooth 60fps scrolling scrubbing speed and prevent frame flashing (blank canvases during state shifts), the application pre-caches all 224 JPEGs.
- A custom React mounting effect initiates 224 non-blocking image downloads concurrently.
- Re-calculates and renders loader progress (`0%` to `100%`) in real-time.
- Shows a high-end medical booting ring and diagnostics telemetry on the load screen.
- Instantly launches the interactive interface once the asset cache is fully primed.

### B. Gesture Control & Coordinate Translations
The application maps user inputs into direct rotational displacements:
1. **Vertical Scroll Wheel (`wheel`)**:
   - Captures mouse wheel scrolling anywhere on the background.
   - Increments or decrements the current frame index sequentially.
2. **Horizontal Drag / Swipe Gesture (`mousedown`, `mousemove`, `touchstart`, `touchmove`)**:
   - Captures lateral displacements on both desktop mice and mobile screens.
   - Computes displacement delta ($\Delta X$) relative to drag start:
     $$\text{Frame Offset} = \text{round}\left(\frac{\Delta X}{6}\right)$$
   - Dragging left advances the frames forward, while dragging right rotates them backward, matching traditional 3D rotational mechanics (feels naturally interactive).
   - Instantly pauses autoplay loop upon drag initialization to prioritize active manual manipulation.

### C. Eased Auto-Scroll Engine
When clicking an HUD node sidebar element, the frame does not jump abruptly. Instead, it animates smoothly using a custom **Cubic Ease-In-Out** curve:
```typescript
const ease = progress < 0.5
  ? 4 * progress * progress * progress
  : 1 - Math.pow(-2 * progress + 2, 3) / 2;
```
This produces an elegant, professional transition speed curve resembling cinematic diagnostic scans.

---

## 5. Visual Design System & Aesthetics
- **Theme**: Luxury High-Tech Dark Medical HUD
- **Color Palette**:
  - Background: Deep Void Blue (`#030712`, `#0b0f19`)
  - Primary Accent: Electric Cyan (`#06b6d4`)
  - Support Accent: Srikara Royal Blue (`#3b82f6`)
  - Utility/Alerts: Medical Teal (`#0d9488`), Rose Red (`#f43f5e`)
- **Backdrop**: Layered radial vector gradient over a linear `40px` glowing cyan cyber-grid.
- **Glassmorphism**: High blur values (`16px`), slight saturation boosts (`120%`), and semi-transparent cyan borders (`rgba(6, 182, 212, 0.15)`) create premium hovering panels that appear integrated into the dashboard.
- **Micro-Animations**: Infinite looping pulse indicators on diagnostic markers and smooth slide-in animations on panel entries prevent rigid layouts.

---

## 6. Performance & Optimizations
- **Browser Pixel Ratio Adapters**: Re-calibrates the HTML5 canvas resolution relative to High-DPI screens (`window.devicePixelRatio` for retina/smartphones) for perfect sharpness.
- **Garbage Collection**: Automatically removes window event listeners (`resize`, `mouseup`, `touchend`) upon component unmounting to prevent memory leaks.
- **CSS GPU Offloading**: Utilizes GPU-accelerated hardware properties (`transform`, `backdrop-filter`, `opacity`) for smooth, stutter-free performance.
