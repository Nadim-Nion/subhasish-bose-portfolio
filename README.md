# Subhasish Bose

A personal portfolio connecting industrial controls, energy research and interface design.

## Features

- Expandable project notes, employment and academic timelines, and a keyboard-operated photo viewer. Use the arrow keys to navigate and Escape to close.
- Saved light and dark themes, reduced motion support and responsive layouts. Times New Roman falls back to Times or the device serif font.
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
