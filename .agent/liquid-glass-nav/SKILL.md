---
name: liquid-glass-nav
description: >-
  Use this skill to design, implement, or export a modern Liquid Glass navigation bar
  with smooth physical spring sliding indicator animations (cubic-bezier physics),
  translucent frosted optical refraction, specular top-edge gloss highlights, dynamic
  tab measurement, and responsive micro-interactions across React, Next.js, Vue, or Vanilla HTML/CSS.
---

# Liquid Glass Navigation Skill

This skill provides the design tokens, mathematics, spring physics, and production-ready components to build or export a **Liquid Glass Floating Navigation Bar**.

It replicates the tactile, premium Apple visionOS / iOS 18 fluid aesthetic: frosted optical refraction, specular directional light sheen, deep elevation shadows, and a sliding liquid pill that morphs smoothly between tabs with organic spring physics.

---

## Quick Reference Links & Code Templates

- [Complete Production CSS Stylesheet](./references/styles.css) — Drop-in CSS variables, glass formulas, and animation keyframes.
- [React (TypeScript) Component](./examples/LiquidNav.tsx) — Production component with `ResizeObserver`, zero-flicker layout measurement, badges, and icons.
- [Standalone HTML/JS Live Demo](./examples/VanillaLiquidNav.html) — Zero-dependency HTML page for immediate preview and copy-pasting.
- [Vue 3 Component](./examples/LiquidNav.vue) — Vue 3 Composition API `<script setup>` implementation.

---

## 1. Aesthetic & Physical Architecture

The liquid glass navigation bar is composed of three synchronized visual layers:

### A. The Optical Glass Track (`.liquid-nav-track`)
Creates high-refraction glassmorphic depth that blurs and saturates whatever scrolls underneath:
```css
backdrop-filter: blur(28px) saturate(190%);
-webkit-backdrop-filter: blur(28px) saturate(190%);
background: rgba(255, 255, 255, 0.74);
border: 1px solid rgba(255, 255, 255, 0.9);
border-radius: 9999px;
box-shadow:
  0 20px 42px -8px rgba(110, 53, 245, 0.18),
  0 8px 22px -4px rgba(0, 0, 0, 0.08),
  inset 0 1px 2px rgba(255, 255, 255, 0.95),
  inset 0 -1px 2px rgba(0, 0, 0, 0.03);
```

### B. Specular Top Sheen (Directional Light Refraction)
Simulates ambient light catching the upper bevel of curved glass:
```css
.liquid-nav-track::before {
  content: '';
  position: absolute;
  top: 0;
  left: 10%;
  right: 10%;
  height: 1.5px;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.95), transparent);
  pointer-events: none;
}
```

### C. The Morphing Liquid Pill (`.liquid-sliding-indicator`)
Instead of switching background colors abruptly, a single absolute pill glides under the active button:
- **Easing Curve**: `cubic-bezier(0.34, 1.4, 0.64, 1)` (spring-like overshoot without oscillation fatigue)
- **Duration**: `0.32s` to `0.36s`
- **GPU Acceleration**: `transform: translateZ(0); will-change: left, width;`
- **Internal Specular Sheen**: A subtle glossy linear highlight along the top edge of the pill itself.

```css
.liquid-sliding-indicator {
  position: absolute;
  top: 7px;
  bottom: 7px;
  border-radius: 9999px;
  background: linear-gradient(135deg, #7c4dfa 0%, #6830ea 100%);
  box-shadow:
    0 8px 24px rgba(110, 53, 245, 0.42),
    inset 0 1.5px 2px rgba(255, 255, 255, 0.45),
    inset 0 -1px 2px rgba(0, 0, 0, 0.12);
  transition:
    left 0.34s cubic-bezier(0.34, 1.4, 0.64, 1),
    width 0.34s cubic-bezier(0.34, 1.4, 0.64, 1);
  will-change: left, width;
  pointer-events: none;
  z-index: 1;
}
```

---

## 2. Dynamic Measurement & Zero-Flicker Logic

To prevent layout pop, the active button's geometry must be measured relative to the parent track:

### In React:
```tsx
const itemRefs = useRef<Map<string, HTMLButtonElement>>(new Map());
const [indicatorStyle, setIndicatorStyle] = useState<{ left: number; width: number } | null>(null);

const updateIndicator = useCallback(() => {
  const activeEl = itemRefs.current.get(activeId);
  if (!activeEl) return;
  setIndicatorStyle({
    left: activeEl.offsetLeft,
    width: activeEl.offsetWidth,
  });
}, [activeId]);

// 1. Synchronous layout measurement before paint
useLayoutEffect(() => {
  updateIndicator();
}, [updateIndicator, items]);

// 2. Continuous observation for responsive resizes or font loading
useEffect(() => {
  const observer = new ResizeObserver(updateIndicator);
  if (trackRef.current) observer.observe(trackRef.current);
  window.addEventListener('resize', updateIndicator);

  return () => {
    observer.disconnect();
    window.removeEventListener('resize', updateIndicator);
  };
}, [updateIndicator]);
```

### In Vanilla JavaScript:
```javascript
function updateIndicator(activeBtn) {
  if (!activeBtn) return;
  const indicator = document.getElementById('slidingIndicator');
  indicator.style.left = activeBtn.offsetLeft + 'px';
  indicator.style.width = activeBtn.offsetWidth + 'px';
}
```

---

## 3. Micro-Interactions & States

1. **Active Button Typography**:
   - `color: #ffffff` on active tab.
   - Text sits at `z-index: 2` with `background: transparent !important`.
2. **Icon Scale & Bounce**:
   - Hover: `transform: translateY(-1.5px)`
   - Active: `transform: scale(1.12)`
3. **Counter Badge**:
   - Inactive: Soft lavender tinted pill (`background: #ede9fe; color: #6e35f5`)
   - Active: Translucent frosted white pill (`background: rgba(255, 255, 255, 0.25); color: #ffffff`)
4. **Live Activity Pulse Dot**:
   - Optional 6px green ping dot (`#22c55e`) pulsing over notifications/downloads:
   ```css
   animation: liquidPulse 1.8s ease-in-out infinite;
   ```

---

## 4. How to Use & Share This Skill in Another Project

### Method 1: Copy to Another Project's Workspace Customizations (Recommended)
In the target project's root directory:
```bash
# Create the skills directory in the target project
mkdir -p .agents/skills

# Copy this skill into the target project
cp -r ".agents/skills/liquid-glass-nav" "/path/to/target-project/.agents/skills/"
```
Antigravity and other agentic coding assistants will automatically detect and load `liquid-glass-nav` on demand.

### Method 2: Install Globally for All Projects
To make this skill available across **every project** on your system:
```bash
mkdir -p ~/.gemini/config/skills/
cp -r ".agents/skills/liquid-glass-nav" ~/.gemini/config/skills/
```

### Method 3: Direct Component Integration
1. Copy [references/styles.css](./references/styles.css) into your app's style directory (e.g. `src/styles/liquid-nav.css`).
2. Copy [examples/LiquidNav.tsx](./examples/LiquidNav.tsx) into your component directory (e.g. `src/components/LiquidNav.tsx`).
3. Render anywhere:
```tsx
import { LiquidNav } from './components/LiquidNav';

const navItems = [
  { id: 'home', label: 'Home', icon: <HomeIcon /> },
  { id: 'projects', label: 'Projects', icon: <FolderIcon />, badge: 4 },
  { id: 'settings', label: 'Settings', icon: <GearIcon /> },
];

export function App() {
  const [activeTab, setActiveTab] = useState('home');
  return <LiquidNav items={navItems} activeId={activeTab} onChange={setActiveTab} />;
}
```
