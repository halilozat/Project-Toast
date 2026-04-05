# CLAUDE.md - Toast Notification Builder

## Project Context

This is a toast notification configuration tool built with Vue 3, TypeScript, Pinia, and Vite.

## Primary Documentation Sources

Read these in order before starting any task:

1. `.sdlc/07-development-protocol.md` — Development workflow and coding standards
2. `.sdlc/06-task-breakdown.md` — Task list and current progress
3. `.sdlc/01-requirements.md` — Functional and bonus requirements
4. `.sdlc/05-acceptance-criteria.md` — Verification checklist
5. `memory-bank/tech-stack.md` — Technology decisions and constraints

Reference as needed:

- `.sdlc/00-project-overview.md` — Project scope and success criteria
- `.sdlc/02-data-structures.md` — TypeScript interfaces and types
- `.sdlc/03-technical-architecture.md` — Component tree and folder structure
- `.sdlc/04-ui-rules.md` — Visual design specifications

## Mandatory Rules

### Development Workflow

1. **Pre-review**: Before every task, review related .sdlc docs and existing code
2. **Post-build**: After every change, run build and tests to verify
3. **Post-update**: After every completed task, mark it done in `06-task-breakdown.md` and check off satisfied criteria in `05-acceptance-criteria.md`. No task is done until both files are updated
4. **Pre-commit**: Always ask the user before committing. Never commit autonomously
5. **One task at a time**: Complete and verify one task before starting the next

### Code Quality

- **TypeScript strict**: No `any` types. Full type safety everywhere
- **Vue 3 Composition API**: Always `<script setup lang="ts">`. No Options API
- **Pinia**: For all shared state. Setup syntax for complex stores
- **Path aliases**: Always use `@/` prefix. Never relative paths like `../../`
- **Separate files**: Types in `src/types/`, styles in `src/styles/` or scoped SCSS
- **BEM methodology**: For all CSS class naming
- **No magic values**: Use constants and SCSS variables
- **Responsive**: Every component must be fully responsive (desktop >1024, tablet <=1024, mobile <=768, small <=480). Use SCSS breakpoint mixins from `_mixins.scss`

### File Organization

```
src/
├── assets/
├── components/
│   ├── config/          # Configuration panel components
│   ├── preview/         # Preview panel components
│   └── notification/    # Toast notification components
├── composables/         # Vue composables
├── stores/              # Pinia stores
├── types/               # TypeScript type definitions
├── constants/           # Constants and default values
├── styles/              # Global SCSS files
├── App.vue
└── main.ts
```

### What NOT To Do

- Do not use Options API
- Do not use `any` type
- Do not use relative imports when alias is available
- Do not put types inline when they can go in `src/types/`
- Do not skip build verification after changes
- Do not commit without asking the user first
- Do not use a CSS/UI framework (Vuetify, Element, etc.)
- Do not add features not in the requirements or bonus list

## Commands

```bash
npm install        # Install dependencies
npm run dev        # Start dev server
npm run build      # Production build
npm run test       # Run Jest tests
```

## Architecture Summary

- **ConfigurationPanel** (left): type, title, message, duration, position, colors, icon, close, animation
- **PreviewPanel** (right): live preview, show button, presets, code export
- **NotificationContainer** (teleported to body): positioned, stacked, animated toasts
- **configStore** (Pinia): current notification config state
- **presetStore** (Pinia): localStorage-backed preset CRUD
- **useNotifications** (composable): show/dismiss/stack logic
