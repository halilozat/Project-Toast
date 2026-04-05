# UI Rules

## Layout

- Two-column layout: Configuration (left), Preview (right)
- Configuration panel: white card with padding, rounded corners, subtle shadow
- Preview panel: white card with gray preview area at top
- Max content width: ~1200px, centered horizontally

## Responsive Design (Mandatory)

The entire application must be fully responsive. Desktop-first approach with breakpoints:

### Breakpoints

| Name    | Max Width | Behavior                                      |
| ------- | --------- | --------------------------------------------- |
| Desktop | > 1024px  | Two-column layout side by side                |
| Tablet  | <= 1024px | Two-column with reduced padding/gaps          |
| Mobile  | <= 768px  | Single column, panels stack vertically        |
| Small   | <= 480px  | Compact controls, full-width inputs/buttons   |

### Responsive Rules

- All components must render correctly at every breakpoint
- No horizontal scrollbar at any screen size
- Touch-friendly tap targets (minimum 44x44px) on tablet/mobile
- Type selector buttons: wrap to 2x2 grid on mobile
- Position selector: remains 2x3 grid but with smaller buttons on mobile
- Color pickers: stack vertically (swatch + hex) on mobile
- Animation selector buttons: full-width stack on small screens
- Preview area: reduce height on mobile, maintain aspect ratio
- Preset list: Load/Delete buttons remain accessible on small screens
- Code export block: horizontal scroll for long lines, not wrapping
- Toast notifications: full-width with edge margins on mobile (<=480px)
- Use SCSS mixin for breakpoints -- no inline media queries with magic numbers

## Configuration Panel

### Type Selector

- 4 horizontal buttons: Success, Error, Warning, Info
- Each button has an icon and label
- Active type: filled background with white text
- Inactive type: white background with border, muted text
- Icons: checkmark (success), X (error), triangle (warning), i (info)

### Title & Message

- Full-width text inputs with labels
- Clean borders, rounded corners
- Message field: textarea (resizable vertically)

### Duration

- Range slider (1-10 seconds)
- Current value displayed next to slider (e.g., "3s")
- "Persistent (no auto-dismiss)" checkbox below slider
- When persistent is checked, slider is disabled

### Position Selector

- 2x3 grid of buttons (TL, TC, TR / BL, BC, BR)
- Active position: filled primary color
- Inactive: outlined, muted

### Style Section

- Background color: color swatch + hex input side by side
- Text color: color swatch + hex input side by side

### Options

- Two checkboxes inline: "Show Icon", "Show Close Button"

### Animation

- 3 horizontal buttons: Fade, Slide, Bounce
- Active: filled primary color
- Inactive: outlined

## Preview Panel

### Preview Area

- Gray background container simulating viewport
- Toast notification displayed in the preview area
- Preview updates in real-time with every config change

### Show Notification Button

- Full-width green/primary button
- Triggers actual toast notification on viewport

### Saved Presets

- List of saved presets with:
  - Color dot (matching notification type)
  - Preset name (bold)
  - Duration + Position info (subtitle)
  - Load button
  - Delete button
- Save area: text input + "Save" button

### Code Export

- Dark background code block
- Monospace font
- Shows JavaScript object notation of current config
- "Copy to Clipboard" button below

## Toast Notification

### Visual

- Rounded corners (8px)
- Background color from config
- Text color from config
- Icon (left side, if enabled)
- Title (bold)
- Message (regular weight, below title)
- Close button (top-right X, if enabled)
- Progress bar (bottom, if non-persistent)

### Positioning

- Fixed position on viewport
- Margin from edges: 16px
- Stacking gap: 8px between notifications
- Top positions: stack downward
- Bottom positions: stack upward

### Animations

- **Fade**: opacity 0 -> 1
- **Slide**: translate from edge direction -> 0
  - top-left/bottom-left: slide from left
  - top-right/bottom-right: slide from right
  - top-center: slide from top
  - bottom-center: slide from bottom
- **Bounce**: slide + slight bounce overshoot

## Color Palette

| Usage          | Color   |
| -------------- | ------- |
| Success        | #22c55e |
| Error          | #ef4444 |
| Warning        | #f59e0b |
| Info           | #3b82f6 |
| Panel BG       | #ffffff |
| Page BG        | #f3f4f6 |
| Preview BG     | #e5e7eb |
| Text Primary   | #1f2937 |
| Text Secondary | #6b7280 |
| Border         | #d1d5db |
| Code BG        | #1e293b |

## Typography

- Font family: system-ui, -apple-system, sans-serif
- Headings: 600 weight
- Labels: 500 weight, smaller size
- Body: 400 weight
