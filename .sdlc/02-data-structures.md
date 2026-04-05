# Data Structures

## Core Types

```typescript
type NotificationType = 'success' | 'error' | 'warning' | 'info';

type Position =
  | 'top-left'
  | 'top-center'
  | 'top-right'
  | 'bottom-left'
  | 'bottom-center'
  | 'bottom-right';

type AnimationStyle = 'fade' | 'slide' | 'bounce';
```

## Interfaces

### NotificationConfig

Represents the full configuration of a notification.

```typescript
interface NotificationConfig {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  duration: number; // milliseconds, 0 = persistent
  position: Position;
  backgroundColor: string;
  textColor: string;
  showIcon: boolean;
  showCloseButton: boolean;
  animation: AnimationStyle;
}
```

### Preset

Represents a saved configuration preset stored in localStorage.

```typescript
interface Preset {
  id: string;
  name: string;
  config: Omit<NotificationConfig, 'id'>;
  createdAt: string; // ISO date string
}
```

### ActiveNotification

Extends NotificationConfig with runtime metadata for displayed notifications.

```typescript
interface ActiveNotification extends NotificationConfig {
  createdAt: number; // timestamp for stacking order and progress bar
}
```

## Default Configuration

```typescript
const DEFAULT_CONFIG: Omit<NotificationConfig, 'id'> = {
  type: 'success',
  title: 'Success!',
  message: 'Your changes have been saved successfully.',
  duration: 3000,
  position: 'top-right',
  backgroundColor: '#22c55e',
  textColor: '#FFFFFF',
  showIcon: true,
  showCloseButton: true,
  animation: 'slide',
};
```

## Type-Color Mapping

```typescript
const TYPE_COLORS: Record<NotificationType, string> = {
  success: '#22c55e',
  error: '#ef4444',
  warning: '#f59e0b',
  info: '#3b82f6',
};
```

## Type-Icon Mapping

```typescript
const TYPE_ICONS: Record<NotificationType, string> = {
  success: 'checkmark-circle',
  error: 'close-circle',
  warning: 'warning-triangle',
  info: 'info-circle',
};
```

## localStorage Keys

| Key                      | Value Type | Description              |
| ------------------------ | ---------- | ------------------------ |
| `toast-builder-presets`  | Preset[]   | Array of saved presets   |
