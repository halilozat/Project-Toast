import { ref, computed } from 'vue'
import { nanoid } from 'nanoid'
import type { ActiveNotification, NotificationConfig, Position } from '@/types/notification'

const activeNotifications = ref<ActiveNotification[]>([])
const timers = new Map<string, ReturnType<typeof setTimeout>>()

export function useNotifications() {
  const groupedByPosition = computed<Record<Position, ActiveNotification[]>>(() => {
    const groups: Record<Position, ActiveNotification[]> = {
      'top-left': [],
      'top-center': [],
      'top-right': [],
      'bottom-left': [],
      'bottom-center': [],
      'bottom-right': [],
    }

    for (const notification of activeNotifications.value) {
      groups[notification.position].push(notification)
    }

    return groups
  })

  function showNotification(config: Omit<NotificationConfig, 'id'>): string {
    const id = nanoid()
    const notification: ActiveNotification = {
      ...config,
      id,
      createdAt: Date.now(),
    }

    activeNotifications.value.push(notification)

    if (config.duration > 0) {
      const timer = setTimeout(() => {
        dismissNotification(id)
      }, config.duration)
      timers.set(id, timer)
    }

    return id
  }

  function dismissNotification(id: string): void {
    const timer = timers.get(id)
    if (timer) {
      clearTimeout(timer)
      timers.delete(id)
    }

    activeNotifications.value = activeNotifications.value.filter(
      (n) => n.id !== id,
    )
  }

  function clearAll(): void {
    for (const timer of timers.values()) {
      clearTimeout(timer)
    }
    timers.clear()
    activeNotifications.value = []
  }

  return {
    activeNotifications,
    groupedByPosition,
    showNotification,
    dismissNotification,
    clearAll,
  }
}
