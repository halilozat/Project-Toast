# Project Overview

## Project Name

Toast Notification Builder

## Purpose

A toast notification configuration tool that allows developers to create, customize,
and preview toast notifications in real-time before implementing them in their applications.

## Scope

### In Scope

- Configuration panel with full notification property controls
- Live preview with real-time updates
- Notification display with stacking, positioning, and animations
- Preset management with localStorage persistence
- Code export with clipboard functionality
- Animation style selection (fade, slide, bounce)
- Progress bar showing time remaining before auto-dismiss

### Out of Scope

- Backend API or server-side persistence
- User authentication
- Multi-language (i18n) support
- Mobile-specific layouts (responsive is sufficient)

## Target Users

Frontend developers who want to design and prototype toast notification styles
before integrating them into their applications.

## Success Criteria

- All core features fully functional (configuration, preview, display, presets)
- Clean, well-organized Vue 3 Composition API codebase
- Strict TypeScript usage with no `any` types
- Minimum 2 meaningful Jest tests passing
- Smooth animations and polished UI matching the reference design
- Bonus features implemented (animation styles, code export, preset delete, progress bar)

## Tech Stack Summary

| Layer          | Technology                          |
| -------------- | ----------------------------------- |
| Framework      | Vue 3 (Composition API)             |
| Language       | TypeScript (strict mode)            |
| Build Tool     | Vite                                |
| State          | Pinia                               |
| Testing        | Jest + Vue Test Utils               |
| Styling        | SCSS (BEM methodology)              |
| ID Generation  | nanoid                              |
| Persistence    | localStorage                        |
