# Tech Stack

## Language & Runtime

- **TypeScript** (strict mode, no `any`)
- Target: ES2020+
- Browser environment (no Node.js runtime required)

## Framework

- **Vue 3** with Composition API
- `<script setup lang="ts">` syntax exclusively
- `defineProps<T>()` / `defineEmits<T>()` type-only syntax
- `Teleport` for notification rendering at body level
- `Transition` / `TransitionGroup` for animations

## State Management

- **Pinia** (Vue 3 official state management)
- Setup store syntax for complex stores
- Two stores:
  - `configStore`: current notification configuration (reactive)
  - `presetStore`: preset CRUD with localStorage sync

## Build & Dev

- **Vite** (Vue plugin)
- Path aliases: `@/` -> `src/`
- SCSS preprocessor support via `sass`
- Source maps in development
- Hot Module Replacement (HMR)

## Styling

- **SCSS** with BEM methodology
- Separate files: `_variables.scss`, `_mixins.scss`, `_animations.scss`, `main.scss`
- Component scoped styles with `<style lang="scss" scoped>`
- No CSS-in-JS, no UI framework (pure custom CSS)
- CSS custom properties for dynamic values (colors from config)

## Testing

- **Jest** + **@vue/test-utils**
- `ts-jest` for TypeScript transformation
- `jsdom` environment for DOM testing
- Module name mapping for `@/` alias and `.scss` files
- Minimum 2 tests, target 4+

## Libraries

| Package         | Purpose                     |
| --------------- | --------------------------- |
| vue             | UI framework                |
| pinia           | State management            |
| nanoid          | Unique ID generation        |
| sass            | SCSS compilation (dev)      |
| @vue/test-utils | Component testing (dev)     |
| jest            | Test runner (dev)           |
| ts-jest         | TypeScript jest transform   |

## Key Patterns

- **Composables**: `useNotifications()` for notification display logic
- **Teleport**: Notification container rendered at `<body>` level
- **Reactive config**: All preview updates driven by Pinia store reactivity
- **localStorage**: JSON serialization for preset persistence with try/catch
- **CSS animations**: Keyframes for fade/slide/bounce, `TransitionGroup` for stacking

## Constraints

- No backend or API calls
- No UI component library (MUI, Vuetify, etc.)
- No CSS-in-JS (styled-components, emotion, etc.)
- localStorage only for persistence
- Must work with `npm install && npm run dev && npm run test`
