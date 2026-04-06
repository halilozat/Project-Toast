# Toast Notification Builder

A toast notification configuration tool that allows developers to create, customize, and preview toast notifications in real-time. Built as a senior frontend developer case study with Vue 3, TypeScript, and Vite.

## Setup

```bash
npm install        # Install dependencies
npm run dev        # Start the application
npm run test       # Run tests
npm run build      # Production build
```

## Approach

### Architecture

The application follows a clean component architecture with clear separation of concerns:

- **Configuration Panel** — Left side controls for all notification properties
- **Preview Panel** — Right side with live preview, presets, and code export
- **Notification Container** — Teleported overlay for actual toast display

### State Management

- **Pinia** for reactive state management with two stores:
  - `configStore`: Holds current notification configuration
  - `presetStore`: Manages saved presets with localStorage persistence

### Key Design Decisions

1. **Vue 3 Composition API** with `<script setup>` for clean, type-safe components
2. **Pinia** over Vuex for modern, TypeScript-first state management
3. **Composable pattern** (`useNotifications`) to separate notification display logic from store state
4. **SCSS with BEM** for maintainable, scoped styling without a CSS framework
5. **Teleport** for rendering notifications at the body level, independent of component tree
6. **CSS animations** with Vue `TransitionGroup` for smooth stacking transitions

### Project Structure

```
src/
├── components/
│   ├── config/              # Configuration panel components
│   ├── preview/             # Preview panel and related components
│   └── notification/        # Toast notification display components
├── composables/             # Vue composables (useNotifications)
├── stores/                  # Pinia stores (config, presets)
├── types/                   # TypeScript interfaces and types
├── constants/               # Default values and mappings
├── styles/                  # Global SCSS (variables, mixins, animations)
├── App.vue
└── main.ts
```

## Features

### Core

- Notification type selector (success, error, warning, info)
- Title and message input fields
- Duration slider (1-10s) with persistent option
- Position selector (6 positions: TL, TC, TR, BL, BC, BR)
- Background and text color pickers with type-based defaults
- Icon and close button toggles
- Live preview with real-time updates
- Notification stacking (multiple toasts simultaneously)
- Preset save, load, and delete with localStorage persistence

### Bonus

- Animation styles: Fade, Slide, Bounce
- Code export with syntax highlighting and copy to clipboard
- Progress bar showing remaining time before auto-dismiss
- Reduced motion support (`prefers-reduced-motion`)
- Keyboard accessibility with focus-visible indicators

## Assumptions

- Modern browser support (ES2020+, CSS custom properties)
- Desktop-first layout (responsive stacking for smaller screens)
- No backend required; localStorage is sufficient for preset persistence
- Position includes top-center and bottom-center (6 total) based on reference UI
- Animation style is part of the notification configuration

## Tech Stack

| Technology      | Purpose              |
| --------------- | -------------------- |
| Vue 3           | UI framework         |
| TypeScript      | Type safety          |
| Vite            | Build tool           |
| Pinia           | State management     |
| SCSS            | Styling              |
| Jest            | Testing              |
| nanoid          | ID generation        |

## Testing

3 test suites with 15 tests covering:

- **configStore** — Default values, type-color sync, partial updates, reset, code export
- **presetStore** — Save/load/delete, localStorage persistence, empty name guard
- **useNotifications** — Show, auto-dismiss timing, persistent mode, manual dismiss, position grouping

```bash
npm run test       # Run all tests
npm run test:watch # Run in watch mode
```

## Future Improvements

- **Dark/Light Theme Toggle** — Theme switcher for the builder interface using CSS custom properties
- **Shareable URL** — Encode notification config as URL query params for easy sharing between developers
- **Preset Default Preloads** — Ship with 3 example presets (Success, Error, Warning) on first launch
- **Notification History Log** — Timestamped list of recently triggered notifications
- **Import/Export Presets** — JSON-based preset sharing for team collaboration
- **Keyboard Shortcuts** — `Ctrl+Enter` to show notification, `Ctrl+S` to save preset
- **Max Stack Limit** — Configurable limit for simultaneous notifications with auto-dismiss overflow
- **Drag & Drop Preset Reorder** — Reorder saved presets via drag and drop
- **Color Contrast Checker** — WCAG AA/AAA compliance badge for selected background/text color pairs
- **Notification Sound** — Optional audio feedback using Web Audio API
- **Undo Last Dismiss** — Restore the most recently dismissed notification

## Documentation

Detailed project documentation is available in the `.sdlc/` directory:

- [Project Overview](.sdlc/00-project-overview.md)
- [Requirements](.sdlc/01-requirements.md)
- [Data Structures](.sdlc/02-data-structures.md)
- [Technical Architecture](.sdlc/03-technical-architecture.md)
- [UI Rules](.sdlc/04-ui-rules.md)
- [Acceptance Criteria](.sdlc/05-acceptance-criteria.md)
- [Task Breakdown](.sdlc/06-task-breakdown.md)
- [Development Protocol](.sdlc/07-development-protocol.md)
