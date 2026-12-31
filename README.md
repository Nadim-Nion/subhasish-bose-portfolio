# Subhasish Bose

A personal portfolio connecting industrial controls, energy research and interface design.

## Features

- Framer Motion staggers the hero text and shifts the portrait as you scroll. GSAP ScrollTrigger reveals projects, counts roles and degrees, and draws the timelines. Click the skills strip to pause or resume. The progress ring returns to the top. Reduced motion disables these effects.

- Interactive project cards, employment and academic timelines, and a keyboard-operated photo viewer. Use the arrow keys to navigate and Escape to close.
- Saved light and dark themes, reduced motion support and responsive layouts. Fraunces and Inter are served locally. Font licenses are in public/fonts.
- Public profile links only. Keep transcripts, certificates, contact records and signed letters outside the repository.

## Technologies

React, TypeScript, Vite, Tailwind CSS, Framer Motion and GSAP. Photos use WebP. The gallery and GSAP load separately.

## Installation

Use Node 24 and pnpm 11.25.0. From the project directory run

```sh
pnpm install --frozen-lockfile
pnpm dev
```

## Production

```sh
pnpm build
pnpm preview
```

Publish the contents of dist to static hosting at the site root.

## Contributing

Create a topic branch. Edit projects, employment, education and photo captions in src/data.ts. Update sections in src/components, styling in src/style.css and the logo in public/mark.svg. Add approved photos to src/assets. Verify dates and publication permission before changing public content.

Build and preview your changes. Check both themes, keyboard focus, reduced motion and widths from 320 to 3840 pixels. Open a pull request with a summary and mobile and desktop screenshots.

## CV preview

The hero opens a native dialog with lazy-loaded PDF.js. Replace src/assets/Subhasish-Bose-CV.pdf with a public PDF, then rebuild. Verify page navigation, Download and Escape.

## Interaction checks

Scroll from the top to the footer. The line under the navigation fills with the page and the circular button returns to the top. With a mouse, check the pointer halo, left-moving statistics, lifting project cards and right-moving timeline cards. The timeline dots should stay on the line.

Hover over either ticker to pause. Click, tap or press Enter on a focused ticker to toggle its pause state. Each runs independently. Reduced motion turns off the tickers, pointer halo and card movement. The progress indicators remain available.
