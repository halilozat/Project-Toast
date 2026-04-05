import type { AnimationStyle, NotificationConfig, NotificationType, Position } from '@/types/notification'

export const NOTIFICATION_TYPES: NotificationType[] = ['success', 'error', 'warning', 'info']

export const POSITIONS: Position[] = [
  'top-left',
  'top-center',
  'top-right',
  'bottom-left',
  'bottom-center',
  'bottom-right',
]

export const ANIMATION_STYLES: AnimationStyle[] = ['fade', 'slide', 'bounce']

export const TYPE_COLORS: Record<NotificationType, string> = {
  success: '#22c55e',
  error: '#ef4444',
  warning: '#f59e0b',
  info: '#3b82f6',
}

export const TYPE_ICONS: Record<NotificationType, string> = {
  success: '\u2713',
  error: '\u2717',
  warning: '\u26A0',
  info: 'i',
}

export const TYPE_LABELS: Record<NotificationType, string> = {
  success: 'Success',
  error: 'Error',
  warning: 'Warning',
  info: 'Info',
}

export const POSITION_LABELS: Record<Position, string> = {
  'top-left': 'TL',
  'top-center': 'TC',
  'top-right': 'TR',
  'bottom-left': 'BL',
  'bottom-center': 'BC',
  'bottom-right': 'BR',
}

export const DURATION_MIN = 1000
export const DURATION_MAX = 10000
export const DURATION_STEP = 1000
export const DURATION_DEFAULT = 3000

export const LOCALSTORAGE_PRESETS_KEY = 'toast-builder-presets'

export const DEFAULT_CONFIG: Omit<NotificationConfig, 'id'> = {
  type: 'success',
  title: 'Success!',
  message: 'Your changes have been saved successfully.',
  duration: DURATION_DEFAULT,
  position: 'top-right',
  backgroundColor: TYPE_COLORS.success,
  textColor: '#FFFFFF',
  showIcon: true,
  showCloseButton: true,
  animation: 'slide',
}
