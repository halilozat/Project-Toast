import { defineStore } from 'pinia'
import { ref } from 'vue'
import { nanoid } from 'nanoid'
import type { NotificationConfig, Preset } from '@/types/notification'
import { LOCALSTORAGE_PRESETS_KEY } from '@/constants/notification'
import { useConfigStore } from '@/stores/configStore'

function loadFromStorage(): Preset[] {
  try {
    const raw = localStorage.getItem(LOCALSTORAGE_PRESETS_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed as Preset[]
  } catch {
    return []
  }
}

function saveToStorage(presets: Preset[]): void {
  try {
    localStorage.setItem(LOCALSTORAGE_PRESETS_KEY, JSON.stringify(presets))
  } catch {
    // localStorage full or unavailable — fail silently
  }
}

export const usePresetStore = defineStore('presets', () => {
  const presets = ref<Preset[]>(loadFromStorage())

  function savePreset(name: string): void {
    if (!name.trim()) return

    const configStore = useConfigStore()
    const { id: _id, ...config } = configStore.currentConfig

    const preset: Preset = {
      id: nanoid(),
      name: name.trim(),
      config,
      createdAt: new Date().toISOString(),
    }

    presets.value.push(preset)
    saveToStorage(presets.value)
  }

  function loadPreset(presetId: string): void {
    const preset = presets.value.find((p) => p.id === presetId)
    if (!preset) return

    const configStore = useConfigStore()
    configStore.updateConfig(preset.config)
  }

  function deletePreset(presetId: string): void {
    presets.value = presets.value.filter((p) => p.id !== presetId)
    saveToStorage(presets.value)
  }

  return {
    presets,
    savePreset,
    loadPreset,
    deletePreset,
  }
})
