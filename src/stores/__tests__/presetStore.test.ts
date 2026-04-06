import { setActivePinia, createPinia } from 'pinia'
import { usePresetStore } from '@/stores/presetStore'
import { useConfigStore } from '@/stores/configStore'
import { LOCALSTORAGE_PRESETS_KEY } from '@/constants/notification'

describe('presetStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    localStorage.clear()
  })

  it('starts with empty presets when localStorage is empty', () => {
    const store = usePresetStore()
    expect(store.presets).toHaveLength(0)
  })

  it('saves a preset with current config and persists to localStorage', () => {
    const configStore = useConfigStore()
    const presetStore = usePresetStore()

    configStore.setType('error')
    configStore.updateConfig({ title: 'Error Toast', duration: 5000 })

    presetStore.savePreset('My Error Preset')

    expect(presetStore.presets).toHaveLength(1)
    expect(presetStore.presets[0].name).toBe('My Error Preset')
    expect(presetStore.presets[0].config.type).toBe('error')
    expect(presetStore.presets[0].config.title).toBe('Error Toast')
    expect(presetStore.presets[0].config.duration).toBe(5000)

    const stored = JSON.parse(localStorage.getItem(LOCALSTORAGE_PRESETS_KEY) ?? '[]')
    expect(stored).toHaveLength(1)
    expect(stored[0].name).toBe('My Error Preset')
  })

  it('does not save a preset with empty name', () => {
    const store = usePresetStore()

    store.savePreset('')
    store.savePreset('   ')

    expect(store.presets).toHaveLength(0)
  })

  it('loads a preset and populates configStore', () => {
    const configStore = useConfigStore()
    const presetStore = usePresetStore()

    configStore.setType('warning')
    configStore.updateConfig({ title: 'Warning!', position: 'bottom-center' })
    presetStore.savePreset('Warning Preset')

    configStore.resetToDefaults()
    expect(configStore.config.type).toBe('success')

    const presetId = presetStore.presets[0].id
    presetStore.loadPreset(presetId)

    expect(configStore.config.type).toBe('warning')
    expect(configStore.config.title).toBe('Warning!')
    expect(configStore.config.position).toBe('bottom-center')
  })

  it('deletes a preset and updates localStorage', () => {
    const presetStore = usePresetStore()

    presetStore.savePreset('Preset A')
    presetStore.savePreset('Preset B')
    expect(presetStore.presets).toHaveLength(2)

    const idToDelete = presetStore.presets[0].id
    presetStore.deletePreset(idToDelete)

    expect(presetStore.presets).toHaveLength(1)
    expect(presetStore.presets[0].name).toBe('Preset B')

    const stored = JSON.parse(localStorage.getItem(LOCALSTORAGE_PRESETS_KEY) ?? '[]')
    expect(stored).toHaveLength(1)
  })
})
