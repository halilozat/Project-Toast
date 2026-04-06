import { setActivePinia, createPinia } from 'pinia'
import { useConfigStore } from '@/stores/configStore'
import { TYPE_COLORS, DEFAULT_CONFIG } from '@/constants/notification'

describe('configStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('initializes with default config values', () => {
    const store = useConfigStore()

    expect(store.config.type).toBe('success')
    expect(store.config.title).toBe(DEFAULT_CONFIG.title)
    expect(store.config.duration).toBe(3000)
    expect(store.config.position).toBe('top-right')
    expect(store.config.backgroundColor).toBe(TYPE_COLORS.success)
    expect(store.config.showIcon).toBe(true)
    expect(store.config.showCloseButton).toBe(true)
    expect(store.config.animation).toBe('slide')
  })

  it('updates background color when type changes via setType', () => {
    const store = useConfigStore()

    store.setType('error')
    expect(store.config.type).toBe('error')
    expect(store.config.backgroundColor).toBe(TYPE_COLORS.error)

    store.setType('warning')
    expect(store.config.type).toBe('warning')
    expect(store.config.backgroundColor).toBe(TYPE_COLORS.warning)

    store.setType('info')
    expect(store.config.type).toBe('info')
    expect(store.config.backgroundColor).toBe(TYPE_COLORS.info)
  })

  it('partially updates config with updateConfig', () => {
    const store = useConfigStore()

    store.updateConfig({ title: 'New Title', duration: 5000 })
    expect(store.config.title).toBe('New Title')
    expect(store.config.duration).toBe(5000)
    expect(store.config.type).toBe('success') // unchanged
  })

  it('resets to defaults with resetToDefaults', () => {
    const store = useConfigStore()

    store.updateConfig({ title: 'Changed', duration: 7000 })
    store.setType('error')
    store.resetToDefaults()

    expect(store.config.type).toBe('success')
    expect(store.config.title).toBe(DEFAULT_CONFIG.title)
    expect(store.config.duration).toBe(3000)
    expect(store.config.backgroundColor).toBe(TYPE_COLORS.success)
  })

  it('generates code export string reflecting current config', () => {
    const store = useConfigStore()
    const code = store.codeExportString

    expect(code).toContain('const notification')
    expect(code).toContain("type: 'success'")
    expect(code).toContain('duration: 3000')
    expect(code).toContain("position: 'top-right'")
    expect(code).toContain('showIcon: true')
  })
})
