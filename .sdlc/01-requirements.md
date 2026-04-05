# Requirements

## Functional Requirements

### FR-1: Configuration Panel

- **FR-1.1**: Notification type selector with visual buttons (success, error, warning, info)
- **FR-1.2**: Title text input field
- **FR-1.3**: Message textarea input field
- **FR-1.4**: Duration slider (1-10 seconds) with numeric display
- **FR-1.5**: Persistent checkbox (no auto-dismiss when checked, duration = 0)
- **FR-1.6**: Position selector grid (TL, TC, TR, BL, BC, BR)

### FR-2: Style Customization

- **FR-2.1**: Background color picker with hex input (type-based defaults)
- **FR-2.2**: Text color picker with hex input (default: #FFFFFF)
- **FR-2.3**: Show Icon toggle checkbox
- **FR-2.4**: Show Close Button toggle checkbox

### FR-3: Live Preview

- **FR-3.1**: Real-time preview updates instantly as settings change
- **FR-3.2**: Preview area displays notification with current configuration
- **FR-3.3**: "Show Notification" button triggers actual toast behavior

### FR-4: Notification Display

- **FR-4.1**: Notification appears at the selected position on the viewport
- **FR-4.2**: Auto-dismiss after configured duration (unless persistent)
- **FR-4.3**: Smooth entrance/exit animations
- **FR-4.4**: Multiple notifications stack vertically (not replace each other)
- **FR-4.5**: Close button dismisses individual notifications

### FR-5: Preset Management

- **FR-5.1**: Save current configuration as a named preset
- **FR-5.2**: Load a saved preset to populate the configuration panel
- **FR-5.3**: Delete saved presets
- **FR-5.4**: Display list of saved presets with name, duration, and position info
- **FR-5.5**: Presets persist in localStorage across sessions

## Bonus Requirements

### BR-1: Animation Styles

- **BR-1.1**: Fade animation option
- **BR-1.2**: Slide animation option (direction based on position)
- **BR-1.3**: Bounce animation option

### BR-2: Code Export

- **BR-2.1**: Generate code snippet reflecting current configuration
- **BR-2.2**: Copy to clipboard button with feedback

### BR-3: Progress Bar

- **BR-3.1**: Visual progress bar showing time remaining before auto-dismiss
- **BR-3.2**: Hidden when notification is persistent

### BR-4: Preset Indicator

- **BR-4.1**: Color dot indicator on preset list items matching notification type

## Type-Based Default Colors

| Type    | Background | Text    |
| ------- | ---------- | ------- |
| Success | #22c55e    | #FFFFFF |
| Error   | #ef4444    | #FFFFFF |
| Warning | #f59e0b    | #FFFFFF |
| Info    | #3b82f6    | #FFFFFF |
