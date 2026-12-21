# LISTO. — Create Your Visual Direction

[![HTML5](https://img.shields.io/badge/HTML5-markup-orange?logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-styling-1572B6?logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES2020%2B-F7DF1E?logo=javascript&logoColor=222)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Vercel](https://img.shields.io/badge/Deploy-Vercel-000000?logo=vercel&logoColor=white)](https://vercel.com/)

**Create Your Visual Direction** is a browser-based visual exploration toolkit for developing a visual direction before moving into a full design or production workflow. It brings color exploration, composition planning, dimensions, and visual references into one workspace.

- **Live application:** [listo123.vercel.app](https://listo123.vercel.app/)
- **Repository:** [fathinfaishalrois-pixel/Listo](https://github.com/fathinfaishalrois-pixel/Listo)
- **Project type:** Static, client-side web application
- **Status:** Active development

> LISTO. is a visual exploration and planning tool, not a full image editor or a replacement for professional design software.

## Contents

- [Preview](#preview)
- [About the Project](#about-the-project)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Requirements](#requirements)
- [Getting Started](#getting-started)
- [Configuration](#configuration)
- [How to Use](#how-to-use)
- [Data and Privacy](#data-and-privacy)
- [Project Structure](#project-structure)
- [Deployment](#deployment)
- [Accessibility and Motion](#accessibility-and-motion)
- [Troubleshooting](#troubleshooting)
- [Development](#development)
- [Contributing](#contributing)
- [License](#license)
- [Acknowledgements](#acknowledgements)

## Preview

Open the [live application](https://listo123.vercel.app/) to explore the current interface.

<!--
Screenshot placeholder:
Add verified screenshots to a repository directory such as assets/screenshots/
and replace this comment with Markdown image links. No screenshot files were
present in the inspected repository when this README was written.
-->

Screenshots are not included yet because the repository does not currently contain verified application screenshots.

## About the Project

Choosing colors, proportions, and composition can be difficult when those decisions are scattered across different tools. LISTO. provides a single place to explore those visual decisions and bring them together into a shareable direction.

The project is designed for:

- Designers and visual creators planning a new piece of work.
- Students learning color relationships, dimensions, and composition.
- Developers and creative teams preparing visual specifications.
- Anyone who wants to organize visual references before production.

### Core concepts

1. **Explore** — experiment with color, mood, and visual references.
2. **Structure** — define dimensions and inspect composition using guides.
3. **Review** — bring the selected decisions together in a guided direction.
4. **Export** — generate files that can be used as a visual reference or blueprint.

LISTO. runs in the browser. It does not require an application server, database, account, or build pipeline.

## Features

The following describes functionality present in the inspected source code. It does not imply that every possible workflow has been tested on every browser or device.

### Color Explorer

- Interactive HSV color wheel.
- HEX, RGB, HSL, and native color inputs.
- Seven color harmony modes.
- Palette variations, mood presets, and multiple live previews.
- Editable palette swatches with individual locks.
- Color mixer and gradient studio.
- WCAG contrast checker.
- Palette history and locally saved palettes.
- JSON, CSS, and PNG export options.

### Composition Studio

- Infinite canvas with pan and zoom controls.
- One resizable artboard with live dimension editing.
- Dimension units for px, mm, cm, and inches, plus DPI settings.
- Bleed, margin, and safe-area controls.
- 49 composition guide presets across 9 categories.
- Guide visibility, color, opacity, thickness, rotation, locking, and ordering controls.
- Reference-image overlays.
- Smart snapping, minimap, and focus mode.
- Workspace export in JSON, SVG, and PNG formats.

### Visual References

- 54 locally stored visual studies across 15 categories.
- Search and category filtering.
- Favorites and a reference detail view.
- Copyable color palettes.
- Import images from the local device.
- Palette extraction from imported images.

The reference collection is local sample content. It is not a live community feed and does not represent user submissions.

### Guided Direction and Export

- A four-stage workflow for color direction, composition and dimensions, visual review, and export.
- Uses the shared project state to bring selected decisions together.
- PDF output through the browser print dialog.
- PNG and JPG image export.

### Beginner-friendly guidance and sound

- A five-step first-visit Quick Guide.
- Contextual help for selected controls.
- Optional synthesized sound effects using the Web Audio API.
- Sound preference and volume are stored locally.

## Technology Stack

LISTO. is implemented as a static front-end application. It does not use a server-side framework or a database.

| Technology | Role |
| --- | --- |
| HTML5 | Application structure and accessible controls |
| CSS3 | Design system, responsive layouts, and visual effects |
| JavaScript | Application logic and browser-side state |
| Canvas 2D | Interactive color-wheel rendering |
| SVG | Composition guides and vector export |
| localStorage | Preferences and structured local state |
| IndexedDB | Locally imported reference-image data |
| Web Audio API | Synthesized interface sound effects |
| GSAP 3.13.0 + ScrollTrigger | Optional page and section animation |
| Lenis 1.3.11 | Optional smooth document scrolling |
| Motion 12.23.24 | Optional reveal and micro-interaction layer |
| Google Fonts | DM Mono, DM Sans, Manrope, and Playfair Display |
| Vercel | Static hosting and deployment configuration |

The animation libraries are loaded from jsDelivr at runtime. Google Fonts are loaded from Google Fonts. Core application functionality is designed to remain usable if the optional animation CDN resources fail, although external fonts and enhanced motion may be unavailable.

There is no package manifest or local dependency-install step in the current repository.

## Requirements

For normal use:

- A modern browser with JavaScript enabled.
- Internet access for the externally hosted fonts and optional animation libraries.
- Browser storage enabled for locally saved preferences, projects, and imported references.

For local development:

- Git, if cloning the repository.
- Python 3 for the simple local HTTP server commands below, or another static HTTP server.

No Node.js, PHP, Laravel, database server, or environment file is required by the current project.

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/fathinfaishalrois-pixel/Listo.git
cd Listo
```

Alternatively, download the repository as a ZIP from GitHub and extract it.

### 2. Start a local HTTP server

Serving the files over HTTP is recommended instead of opening `index.html` directly. It provides a consistent browser origin for local storage and avoids restrictions some browsers apply to local files and JavaScript modules.

**Windows (PowerShell):**

```powershell
py -m http.server 8000
```

If the `py` launcher is unavailable but Python is installed:

```powershell
python -m http.server 8000
```

**macOS / Linux:**

```bash
python3 -m http.server 8000
```

### 3. Open LISTO.

Visit:

```text
http://localhost:8000
```

The server runs in the terminal. Keep that terminal open while using the local site. Press `Ctrl+C` to stop it.

There are no package-install, compilation, or database-migration commands.

## Configuration

The current application does not require environment variables or an `.env` file.

The Vercel configuration is stored in `vercel.json`. It declares a static output directory and does not define a framework build command.

Do not add secrets or private credentials to client-side files. Anything shipped in HTML, CSS, or JavaScript can be inspected by visitors.

## How to Use

A typical workflow is:

1. **Start at Explore.** Browse the introductory content and choose a starting point.
2. **Choose a color direction.** Open Color Explorer, select a base color or mood, choose a harmony, and adjust the suggested palette.
3. **Set the format and composition.** Open Composition Studio, enter the artboard dimensions, and enable guides that help structure the layout.
4. **Collect references.** Browse the built-in studies, save useful references, or import an image from your device.
5. **Review the direction.** Open Guided Direction to review the selected color and composition information.
6. **Export.** Choose an available export format. For PDF, the browser opens a print view; select **Save as PDF** in the print destination.

The application saves supported project information in the current browser profile. It does not automatically synchronize data between devices.

## Data and Privacy

LISTO. is designed to keep project data in the browser:

- Preferences and project state are stored using browser storage, primarily localStorage.
- Imported reference-image data is stored in IndexedDB.
- Export files are generated by the browser.
- The current source does not implement an application database, user account system, or cloud synchronization service.

Because data is stored locally, it is tied to the browser and origin being used. Clearing site data, using a different browser or profile, or using private browsing may make locally saved work unavailable. Export important work if you need an independent backup.

External requests are made for Google Fonts and optional animation libraries hosted on jsDelivr. Do not treat LISTO. as an offline-only application.

## Project Structure

```text
Listo/
├── index.html          # Main application shell and hash-routed views
├── styles.css          # Design tokens, shared surfaces, homepage, view layout
├── workspace.css       # Color Explorer and Visual References layouts
├── studio.css          # Composition Studio workspace and canvas styling
├── direction.css       # Guided Direction and export styling
├── ux.css              # Quick Guide and contextual help styling
├── js/
│   ├── core.js         # Shared utilities, storage, router, color math, project state
│   ├── home.js         # Homepage, hero wheel, featured palettes, mood and recent items
│   ├── explorer.js     # Color Explorer and palette tools
│   ├── studio.js       # Artboard, composition guides, canvas, and exports
│   ├── references.js   # Local reference studies, search, favorites, image import
│   ├── direction.js    # Guided workflow and direction exports
│   ├── ux.js           # First-run guide and contextual assistance
│   └── animations.js   # Optional GSAP, Motion, and Lenis enhancements
├── vercel.json         # Static Vercel deployment configuration
├── .gitignore          # Local metadata and generated-file exclusions
└── README.md           # Project documentation
```

## Deployment

The repository is configured for static deployment on Vercel.

1. Import the GitHub repository into Vercel.
2. Keep the project configured as a static site. The repository's `vercel.json` sets `framework` and `buildCommand` to `null`, and `outputDirectory` to the repository root.
3. Deploy the project without a build step.
4. Open the deployment URL and check the browser console for missing files or external resource errors.

No environment variables or database provisioning are required by the current source.

## Accessibility and Motion

The source includes keyboard support for selected controls, visible focus styling, and a `prefers-reduced-motion` check for ambient and enhanced motion.

The animation layer is optional and loads external resources. If a library cannot be loaded, the application should retain its core functionality without those enhancements.

Accessibility and responsive behavior should still be tested with the target browsers, assistive technologies, keyboard-only navigation, and touch devices before treating the application as fully accessible.

## Troubleshooting

### The page is blank or a module does not work

- Run the project through a local HTTP server rather than opening `index.html` as a file.
- Confirm that the `js/` directory and all referenced CSS files are present.
- Open the browser developer tools and check the Console and Network panels for missing files or JavaScript errors.

### The fonts or enhanced animations do not load

- Check the internet connection and whether Google Fonts or jsDelivr are blocked.
- Core tools should remain available when optional animation resources fail.
- Reload the page after the connection is restored.

### Saved work is missing

- Confirm that you are using the same browser, profile, and site origin.
- Check whether browser storage is disabled or has been cleared.
- Private browsing sessions may have different storage behavior.
- LISTO. does not currently sync local data across devices.

### Imported images or exports are unavailable

- Check that the browser allows site storage and downloads.
- Avoid closing the tab while an export is being generated.
- For PDF output, use the browser's print dialog and select **Save as PDF**.

### The local server command is not recognized

- Install Python 3 and ensure it is available on your system PATH.
- On Windows, try `py -m http.server 8000`.
- On macOS or Linux, try `python3 -m http.server 8000`.

## Development

LISTO. does not currently use a bundler, transpiler, package manager, or automated test runner.

For development:

1. Start the local HTTP server described in [Getting Started](#getting-started).
2. Edit the relevant HTML, CSS, or JavaScript file.
3. Reload the browser to inspect the changes.
4. Use browser developer tools to inspect runtime errors, layout behavior, network requests, and storage.

### Development conventions

- Keep the application static and browser-first unless the project architecture is deliberately changed.
- Keep shared behavior in `js/core.js` rather than duplicating storage, routing, or color utilities.
- Keep each feature's logic in its corresponding JavaScript module.
- Keep feature-specific styling in the appropriate stylesheet.
- Do not commit local credentials, `.env` files, generated exports, or private user data.
- Check desktop and mobile layouts when changing shared UI or workspace components.
- Respect the user's reduced-motion preference and preserve keyboard access for interactive controls.

There are no verified automated test or build commands in the current repository.

## Contributing

Contributions and bug reports are welcome.

1. Fork the repository.
2. Create a focused branch for your change.
3. Keep changes limited to the feature or issue being addressed.
4. Test the affected workflow in a browser at desktop and mobile viewport sizes.
5. Check the browser console for errors.
6. Open a pull request describing the change, the reason for it, and the checks performed.

For larger changes, open an issue first to discuss the proposed direction. Do not include private data, credentials, or unlicensed assets in a contribution.

## License

No `LICENSE` file or license declaration was present in the inspected repository at the time this README was prepared. All rights remain with their respective owners; no permission to reuse, distribute, or modify the project should be inferred from the absence of a license.

## Acknowledgements

LISTO. uses and builds on the following browser technologies and external resources:

- [GSAP](https://gsap.com/) and [ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/) for animation.
- [Motion](https://motion.dev/) for web animation utilities.
- [Lenis](https://lenis.darkroom.engineering/) for smooth scrolling.
- [Google Fonts](https://fonts.google.com/) for typography.
- [Vercel](https://vercel.com/) for static hosting and deployment.
- The [MDN Web Docs](https://developer.mozilla.org/) for web platform documentation.

---

**LISTO. — Create Your Visual Direction**
