# Acceptance Criteria

## AC-1: Configuration Panel

- [ ] User can select notification type (success, error, warning, info)
- [ ] Selecting a type updates the default background color automatically
- [ ] User can enter a custom title
- [ ] User can enter a custom message
- [ ] User can adjust duration via slider (1-10 seconds)
- [ ] User can toggle persistent mode (duration becomes 0)
- [ ] Slider is disabled when persistent is checked
- [ ] User can select position from 6-option grid (TL, TC, TR, BL, BC, BR)

## AC-2: Style Customization

- [ ] User can pick background color via color input + hex field
- [ ] User can pick text color via color input + hex field
- [ ] Changing notification type resets background color to type default
- [ ] User can toggle icon visibility
- [ ] User can toggle close button visibility

## AC-3: Live Preview

- [ ] Preview area shows notification with current config
- [ ] Preview updates instantly on every config change (no delay)
- [ ] Preview reflects all properties: type, title, message, colors, icon, close button

## AC-4: Notification Display

- [ ] Clicking "Show Notification" triggers a toast at the configured position
- [ ] Notification auto-dismisses after configured duration
- [ ] Persistent notifications do not auto-dismiss
- [ ] Close button dismisses the notification immediately
- [ ] Multiple notifications stack vertically without overlapping
- [ ] Top positions stack downward, bottom positions stack upward
- [ ] Entrance and exit animations play smoothly

## AC-5: Preset Management

- [ ] User can enter a preset name and save current configuration
- [ ] Saved presets appear in the preset list
- [ ] User can load a preset to populate all configuration fields
- [ ] User can delete a saved preset
- [ ] Presets persist across page reloads (localStorage)
- [ ] Preset list shows type indicator dot, name, duration, and position

## AC-6: Animation Styles (Bonus)

- [ ] User can select animation style: Fade, Slide, Bounce
- [ ] Selected animation applies to both preview and triggered notifications
- [ ] Slide direction matches notification position
- [ ] Animations are smooth (60fps)

## AC-7: Code Export (Bonus)

- [ ] Code export section shows current config as a JS object
- [ ] Code updates in real-time with config changes
- [ ] "Copy to Clipboard" button copies code to clipboard
- [ ] Visual feedback on successful copy

## AC-8: Progress Bar (Bonus)

- [ ] Non-persistent notifications show a progress bar
- [ ] Progress bar depletes over the configured duration
- [ ] Persistent notifications do not show a progress bar
- [ ] Progress bar color matches notification background (slightly lighter/darker)

## AC-9: Testing

- [ ] Minimum 2 Jest tests passing
- [ ] Tests cover meaningful functionality (not just smoke tests)
- [ ] `npm run test` executes without errors

## AC-10: Code Quality

- [ ] No TypeScript `any` types
- [ ] All components use Vue 3 Composition API with `<script setup>`
- [x] Types and styles are in separate files
- [ ] Pinia stores are properly typed
- [ ] Path aliases used consistently (@/)
- [x] Build succeeds without errors (`npm run dev`)
