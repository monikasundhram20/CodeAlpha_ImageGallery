# CodeAlpha — Image Gallery (Task 1)

A responsive, modern image gallery built using **HTML, CSS, and JavaScript** for the **CodeAlpha Frontend Development Internship — Task 1: Image Gallery**.

## Features

- **Responsive CSS Grid layout** that adapts cleanly across desktop, tablet, and mobile screens
- **Category filters** (`All`, `Nature`, `Architecture`, `Travel`, `Minimal`) with live photo counter
- **Lightbox preview modal** with smooth zoom/fade transitions, image caption, and counter
- **Previous / Next navigation** across the currently filtered set of photos
- **Keyboard navigation** (`ArrowLeft`, `ArrowRight`, `Escape`) inside the lightbox
- **Hover effects & smooth transitions** on gallery cards and overlays
- **Dark / Light theme toggle** persisted in `localStorage`
- **Offline SVG fallback** if any external photo fails to load

## Project Structure

```
CodeAlpha_ImageGallery/
├── index.html   # Gallery markup and lightbox modal
├── style.css    # Responsive grid, hover transitions & dark/light themes
├── script.js    # Filtering, lightbox navigation, keyboard & theme logic
└── README.md    # Documentation
```

## How to Run Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/monikasundhram20/CodeAlpha_ImageGallery.git
   ```
2. Open `index.html` in any web browser.

---

Built for **CodeAlpha Frontend Development Internship**.
