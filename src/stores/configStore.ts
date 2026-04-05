import { defineStore } from 'pinia'
import { reactive, computed } from 'vue'
import { nanoid } from 'nanoid'
import type { NotificationConfig, NotificationType } from '@/types/notification'
import { DEFAULT_CONFIG, TYPE_COLORS } from '@/constants/notification'

export const useConfigStore = defineStore('config', () => {
  const config = reactive<NotificationConfig>({
    id: nanoid(),
    ...DEFAULT_CONFIG,
  })

  const currentConfig = computed<NotificationConfig>(() => ({ ...config }))

  const codeExportString = computed<string>(() => {
    const exportObj = {
      type: config.type,
      title: config.title,
      message: config.message,
      duration: config.duration,
      position: config.position,
      showIcon: config.showIcon,
      showCloseButton: config.showCloseButton,
      animation: config.animation,
      ...(config.backgroundColor !== TYPE_COLORS[config.type] && {
        backgroundColor: config.backgroundColor,
      }),
      ...(config.textColor !== '#FFFFFF' && {
        textColor: config.textColor,
      }),
    }

    const entries = Object.entries(exportObj)
      .map(([key, value]) => {
        if (typeof value === 'string') return `  ${key}: '${value}'`
        return `  ${key}: ${String(value)}`
      })
      .join(',\n')

    return `const notification = {\n${entries}\n};`
  })

  function updateConfig(partial: Partial<Omit<NotificationConfig, 'id'>>): void {
    Object.assign(config, partial)
  }

  function setType(type: NotificationType): void {
    config.type = type
    config.backgroundColor = TYPE_COLORS[type]
  }

  function resetToDefaults(): void {
    Object.assign(config, { id: nanoid(), ...DEFAULT_CONFIG })
  }

  return {
    config,
    currentConfig,
    codeExportString,
    updateConfig,
    setType,
    resetToDefaults,
  }
})
