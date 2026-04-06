import { useNotifications } from '@/composables/useNotifications'

describe('useNotifications', () => {
  beforeEach(() => {
    jest.useFakeTimers()
    const { clearAll } = useNotifications()
    clearAll()
  })

  afterEach(() => {
    jest.useRealTimers()
  })

  it('adds a notification and assigns a unique id', () => {
    const { showNotification, activeNotifications } = useNotifications()

    const id = showNotification({
      type: 'success',
      title: 'Test',
      message: 'Hello',
      duration: 3000,
      position: 'top-right',
      backgroundColor: '#22c55e',
      textColor: '#FFFFFF',
      showIcon: true,
      showCloseButton: true,
      animation: 'slide',
    })

    expect(id).toBeDefined()
    expect(activeNotifications.value).toHaveLength(1)
    expect(activeNotifications.value[0].title).toBe('Test')
    expect(activeNotifications.value[0].createdAt).toBeGreaterThan(0)
  })

  it('auto-dismisses after configured duration', () => {
    const { showNotification, activeNotifications } = useNotifications()

    showNotification({
      type: 'info',
      title: 'Auto dismiss',
      message: '',
      duration: 5000,
      position: 'top-right',
      backgroundColor: '#3b82f6',
      textColor: '#FFFFFF',
      showIcon: true,
      showCloseButton: true,
      animation: 'fade',
    })

    expect(activeNotifications.value).toHaveLength(1)

    jest.advanceTimersByTime(4999)
    expect(activeNotifications.value).toHaveLength(1)

    jest.advanceTimersByTime(1)
    expect(activeNotifications.value).toHaveLength(0)
  })

  it('does not auto-dismiss persistent notifications (duration = 0)', () => {
    const { showNotification, activeNotifications } = useNotifications()

    showNotification({
      type: 'warning',
      title: 'Persistent',
      message: '',
      duration: 0,
      position: 'bottom-left',
      backgroundColor: '#f59e0b',
      textColor: '#FFFFFF',
      showIcon: true,
      showCloseButton: true,
      animation: 'slide',
    })

    jest.advanceTimersByTime(60000)
    expect(activeNotifications.value).toHaveLength(1)
  })

  it('manually dismisses a notification by id', () => {
    const { showNotification, dismissNotification, activeNotifications } = useNotifications()

    const id = showNotification({
      type: 'error',
      title: 'Dismiss me',
      message: '',
      duration: 10000,
      position: 'top-left',
      backgroundColor: '#ef4444',
      textColor: '#FFFFFF',
      showIcon: true,
      showCloseButton: true,
      animation: 'bounce',
    })

    expect(activeNotifications.value).toHaveLength(1)

    dismissNotification(id)
    expect(activeNotifications.value).toHaveLength(0)
  })

  it('stacks multiple notifications and groups by position', () => {
    const { showNotification, groupedByPosition } = useNotifications()

    const baseConfig = {
      message: '',
      backgroundColor: '#22c55e',
      textColor: '#FFFFFF',
      showIcon: true,
      showCloseButton: true,
      animation: 'slide' as const,
      duration: 5000,
    }

    showNotification({ ...baseConfig, type: 'success', title: 'A', position: 'top-right' })
    showNotification({ ...baseConfig, type: 'error', title: 'B', position: 'top-right' })
    showNotification({ ...baseConfig, type: 'info', title: 'C', position: 'bottom-left' })

    expect(groupedByPosition.value['top-right']).toHaveLength(2)
    expect(groupedByPosition.value['bottom-left']).toHaveLength(1)
    expect(groupedByPosition.value['top-left']).toHaveLength(0)
  })
})
