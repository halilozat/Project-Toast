# Technical Architecture

## Project Structure

```
src/
├── assets/                        # Static assets (icons, images)
├── components/
│   ├── config/                    # Configuration panel components
│   │   ├── TypeSelector.vue       # Notification type buttons
│   │   ├── PositionSelector.vue   # 6-position grid selector
│   │   ├── DurationSlider.vue     # Duration slider + persistent toggle
│   │   ├── ColorPicker.vue        # Color input with hex field
│   │   ├── AnimationSelector.vue  # Fade/Slide/Bounce selector
│   │   └── ConfigurationPanel.vue # Parent panel composing all config controls
│   ├── preview/                   # Preview panel components
│   │   ├── PreviewPanel.vue       # Live preview + show button
│   │   ├── CodeExport.vue         # Code snippet display + copy button
│   │   └── PresetList.vue         # Saved presets list with load/delete
│   └── notification/              # Notification display components
│       ├── ToastNotification.vue  # Single toast notification
│       └── NotificationContainer.vue # Positioned container for stacking
├── composables/
│   └── useNotifications.ts        # Notification display logic (show, dismiss, stack)
├── stores/
│   ├── configStore.ts             # Current configuration state (Pinia)
│   └── presetStore.ts             # Preset CRUD with localStorage (Pinia)
├── types/
│   └── notification.ts            # All TypeScript types and interfaces
├── constants/
│   └── notification.ts            # Default values, color maps, icon maps
├── styles/
│   ├── _variables.scss            # SCSS variables (colors, spacing, typography)
│   ├── _mixins.scss               # SCSS mixins (responsive, transitions)
│   ├── _animations.scss           # Keyframe animations (fade, slide, bounce)
│   └── main.scss                  # Global styles and resets
├── App.vue                        # Root component (layout)
├── main.ts                        # Application entry point
└── env.d.ts                       # Vite environment type declarations
```

## Component Architecture

```
App.vue
├── ConfigurationPanel.vue
│   ├── TypeSelector.vue
│   ├── <input> (title)
│   ├── <textarea> (message)
│   ├── DurationSlider.vue
│   ├── PositionSelector.vue
│   ├── ColorPicker.vue (background)
│   ├── ColorPicker.vue (text)
│   ├── <checkbox> (showIcon)
│   ├── <checkbox> (showCloseButton)
│   └── AnimationSelector.vue
├── PreviewPanel.vue
│   ├── ToastNotification.vue (static preview)
│   ├── <button> (Show Notification)
│   ├── PresetList.vue
│   └── CodeExport.vue
└── NotificationContainer.vue (teleported to body)
    └── ToastNotification.vue (v-for, animated)
```

## State Management (Pinia)

### configStore

- Holds the current `NotificationConfig` (reactive)
- Actions: `updateConfig()`, `setType()`, `resetToDefaults()`
- Getters: `currentConfig`, `codeExportString`

### presetStore

- Holds `Preset[]` synced with localStorage
- Actions: `savePreset()`, `loadPreset()`, `deletePreset()`
- On init: reads from localStorage

## Composable: useNotifications

- Manages `ActiveNotification[]` (reactive)
- `showNotification(config)`: adds to active list, sets auto-dismiss timer
- `dismissNotification(id)`: removes from active list with exit animation
- `clearAll()`: removes all active notifications
- Groups notifications by position for stacking

## Build Configuration

### Vite

- Vue 3 plugin
- Path aliases (`@/` → `src/`)
- SCSS preprocessor
- Source maps in dev

### TypeScript

- Strict mode enabled
- No implicit any
- Path aliases matching Vite

### Jest

- ts-jest transformer
- Vue Test Utils integration
- jsdom environment
- Module name mapping for aliases and SCSS

## Key Design Decisions

1. **Pinia over Vuex**: Modern, TypeScript-first, simpler API
2. **Composable for notifications**: Separates display logic from store
3. **Teleport for notifications**: Toast container rendered at body level
4. **SCSS with BEM**: Maintainable, scoped styling without CSS-in-JS
5. **nanoid for IDs**: Lightweight, URL-friendly unique IDs
6. **Component granularity**: Small, focused components for reusability
