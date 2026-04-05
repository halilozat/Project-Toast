# Task Breakdown

## Phase 1: Project Setup

### Task 1.1: Initialize Vue 3 + TypeScript + Vite Project

- Scaffold project with `create-vue` (Vue 3, TypeScript, Pinia, Vitest)
- Configure Vite path aliases (`@/` -> `src/`)
- Configure tsconfig with strict mode and path aliases
- Install dependencies: pinia, nanoid
- Install dev dependencies: sass, @vue/test-utils, jest
- Verify `npm run dev` starts successfully
- **Status**: [ ]

### Task 1.2: Project Structure & Base Styles

- Create folder structure (components/, composables/, stores/, types/, constants/, styles/)
- Create SCSS foundation: _variables.scss, _mixins.scss, _animations.scss, main.scss
- Create type definitions file (types/notification.ts)
- Create constants file (constants/notification.ts)
- Set up App.vue with two-column layout shell
- **Status**: [ ]

## Phase 2: Core Configuration

### Task 2.1: Configuration Store (Pinia)

- Create configStore with full NotificationConfig state
- Implement updateConfig action with partial updates
- Implement setType action (updates type + resets background color)
- Implement resetToDefaults action
- Add codeExportString getter
- **Status**: [ ]

### Task 2.2: Configuration Panel Components

- Build TypeSelector.vue (4 type buttons with icons)
- Build PositionSelector.vue (2x3 grid)
- Build DurationSlider.vue (range + persistent checkbox)
- Build ColorPicker.vue (color swatch + hex input)
- Build AnimationSelector.vue (3 animation buttons)
- Build ConfigurationPanel.vue (parent composing all controls)
- Wire all components to configStore
- **Status**: [ ]

## Phase 3: Preview & Notification Display

### Task 3.1: Toast Notification Component

- Build ToastNotification.vue (icon, title, message, close button, progress bar)
- Style with SCSS + BEM
- Support all notification types with visual distinction
- Implement close button emit
- Implement progress bar animation (CSS-only)
- **Status**: [ ]

### Task 3.2: Live Preview

- Build PreviewPanel.vue with gray preview area
- Render static ToastNotification inside preview area
- Wire preview to configStore (reactive updates)
- Add "Show Notification" button
- **Status**: [ ]

### Task 3.3: Notification Display System

- Create useNotifications composable (show, dismiss, clearAll)
- Build NotificationContainer.vue with Teleport to body
- Implement position-based grouping and vertical stacking
- Implement auto-dismiss with duration timer
- Implement entrance/exit animations (fade, slide, bounce)
- Support multiple simultaneous notifications
- **Status**: [ ]

## Phase 4: Preset Management

### Task 4.1: Preset Store (Pinia)

- Create presetStore with localStorage sync
- Implement savePreset action (validate name, generate ID)
- Implement loadPreset action (populate configStore)
- Implement deletePreset action
- Initialize from localStorage on store creation
- **Status**: [ ]

### Task 4.2: Preset UI Components

- Build PresetList.vue (list with load/delete buttons, type indicators)
- Add preset name input + save button
- Wire to presetStore
- **Status**: [ ]

## Phase 5: Bonus Features

### Task 5.1: Code Export

- Build CodeExport.vue (dark code block + copy button)
- Generate code string from current config (reactive)
- Implement clipboard copy with visual feedback
- **Status**: [ ]

### Task 5.2: Polish & Refinements

- Fine-tune animations and transitions
- Ensure responsive layout
- Keyboard accessibility for buttons and controls
- Edge case handling (empty title/message, rapid clicks)
- **Status**: [ ]

## Phase 6: Testing & Documentation

### Task 6.1: Jest Tests

- Test presetStore: save, load, delete, localStorage persistence
- Test configStore: type change updates color, resetToDefaults
- Test ToastNotification component: renders props, emits close
- Test useNotifications composable: show, dismiss, auto-dismiss
- Minimum 2 tests required, target 4+
- **Status**: [ ]

### Task 6.2: README & Final Review

- Write README.md with setup instructions, approach, assumptions
- Final code review and cleanup
- Verify npm install, npm run dev, npm run test all work
- **Status**: [ ]
