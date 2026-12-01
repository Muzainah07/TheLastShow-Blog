# THE THINGS WE WALK PAST

> *A photographic story about the beauty hidden in everyday moments.*

An interactive, single-page photography blog and digital exhibition built with **React**, **TypeScript**, **Tailwind CSS**, **Motion**, and **Three.js**. Designed around a warm light-theme editorial aesthetic (`#FAF6EE` parchment, `#5B664B` sage green, and `#BE185D` deep pink accents), the site pairs an interactive 3D miniature train journey with a curated photography gallery and a continuous narrative essay.

---

## ✨ Features

- **Interactive 3D Train Journey (`TrainJourney3D`)**: A WebGL miniature valley rendered with Three.js featuring rolling terrain, a winding railway spline, houses with glowing windows, sage-toned trees, and a moving train. Supports both **Auto Play** mode and **scroll-driven progression**, with a clean fallback when WebGL is unavailable.
- **Curated Photography Gallery (`GallerySection`)**: A responsive, uniform `4:3` editorial grid (supporting up to 20 photographs; currently showcasing 16 frames) with scroll-reveal animations, subtle hover zoom effects, short captions, and automatic fallback image handling.
- **Full-Screen Lightbox Viewer (`Lightbox`)**: Click any photograph to open an enlarged view with **Previous / Next** navigation, frame counter, captions, and keyboard controls (`ArrowLeft`, `ArrowRight`, `Escape`).
- **Continuous Narrative Essay (`StorySection`)**: Features **THE BEAUTY WE NEVER NOTICED**, a ~400-word cohesive story exploring unnoticed everyday moments, styled with Playfair Display typography, drop-cap opening, and comfortable reading spacing.
- **Minimal Navigation & About Footer (`Navbar`, `AboutFooter`)**: Smooth-scrolling single-page navigation (**Gallery**, **Story**, **About**) with a responsive mobile drawer and a clean **ABOUT ME** footer.

---

## 🛠️ Tech Stack

- **Framework**: React 19 + Vite 8 + TypeScript
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`)
- **3D Graphics**: Three.js (`three`, `@types/three`)
- **Animations**: Motion (`motion/react`)
- **Icons**: Lucide React (`lucide-react`)
- **Typography**: *Playfair Display* (headings & story) and *Plus Jakarta Sans* (UI & captions)

---

## 📁 Project Structure

```text
├── index.html                  # HTML entry point & Google Fonts
├── package.json                # Dependencies and npm scripts
├── vite.config.ts              # Vite & Tailwind CSS configuration
└── src/
    ├── App.tsx                 # Single-page layout, scroll spy & lightbox state
    ├── main.tsx                # React root mount
    ├── index.css               # Global styles & Tailwind import
    ├── data/
    │   └── storyContent.ts     # All editable text, story paragraphs, photos & About info
    └── components/
        ├── Navbar.tsx          # Sticky single-page navigation & mobile menu
        ├── TrainJourney3D.tsx  # Interactive Three.js 3D train & miniature landscape hero
        ├── GallerySection.tsx  # Uniform responsive photography grid
        ├── Lightbox.tsx        # Full-screen photo viewer with keyboard & button controls
        ├── StorySection.tsx    # Continuous narrative essay section
        └── AboutFooter.tsx     # Minimal "ABOUT ME" footer
```

---

## ✏️ Customizing Content

All text, photographs, captions, and author details live in a single file so you can update the blog without touching any UI components:

Open **`src/data/storyContent.ts`** and edit `projectData`:

- **Project Header**: Update `title`, `subtitle`, and `introduction`.
- **Photographs (up to 20)**: Add, remove, or replace objects inside the `photographs` array (`id`, `url`, `caption`, `alt`, `credit`).
- **Story**: Edit `storyTitle` and the paragraphs in `storyParagraphs`.
- **About Me**: Update `author`, `profession`, and `email`.

---

## 🚀 Getting Started Locally

### Prerequisites
- **Node.js** (v18 or higher recommended)
- **npm**

### Installation & Running

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

3. **Type-check / Lint:**
   ```bash
   npm run lint
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```
   To preview the production build locally:
   ```bash
   npm run preview
   ```

---

## 👤 Author

**ABOUT ME**
- **Name:** Muzainah Faisal
- **Profession:** Computer Scientist
- **Email:** [muzainahfaisal.mf@gmail.com](mailto:muzainahfaisal.mf@gmail.com)
