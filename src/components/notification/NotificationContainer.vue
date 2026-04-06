<script setup lang="ts">
import { useNotifications } from '@/composables/useNotifications'
import type { Position } from '@/types/notification'
import ToastNotification from '@/components/notification/ToastNotification.vue'

const { groupedByPosition, dismissNotification } = useNotifications()

const positions: Position[] = [
  'top-left',
  'top-center',
  'top-right',
  'bottom-left',
  'bottom-center',
  'bottom-right',
]

function getTransitionName(position: Position): string {
  const direction = getDirection(position)
  return `toast-slide-${direction}`
}

function getDirection(position: Position): string {
  if (position.includes('left')) return 'left'
  if (position.includes('right')) return 'right'
  if (position.startsWith('top')) return 'top'
  return 'bottom'
}
</script>

<template>
  <Teleport to="body">
    <div
      v-for="position in positions"
      :key="position"
      class="notification-container"
      :class="`notification-container--${position}`"
    >
      <TransitionGroup :name="getTransitionName(position)">
        <div
          v-for="notification in groupedByPosition[position]"
          :key="notification.id"
          class="notification-container__item"
        >
          <ToastNotification
            :config="notification"
            :show-progress="true"
            @close="dismissNotification"
          />
        </div>
      </TransitionGroup>
    </div>
  </Teleport>
</template>

<style lang="scss">
.notification-container {
  position: fixed;
  z-index: 9999;
  display: flex;
  flex-direction: column;
  gap: $toast-stack-gap;
  padding: $toast-edge-margin;
  pointer-events: none;

  @include respond-to('small') {
    padding: $spacing-sm;
    left: 0;
    right: 0;
    align-items: stretch;
  }

  &--top-left {
    top: 0;
    left: 0;
  }

  &--top-center {
    top: 0;
    left: 50%;
    transform: translateX(-50%);

    @include respond-to('small') {
      left: 0;
      transform: none;
    }
  }

  &--top-right {
    top: 0;
    right: 0;
  }

  &--bottom-left {
    bottom: 0;
    left: 0;
    flex-direction: column-reverse;
  }

  &--bottom-center {
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
    flex-direction: column-reverse;

    @include respond-to('small') {
      left: 0;
      transform: none;
    }
  }

  &--bottom-right {
    bottom: 0;
    right: 0;
    flex-direction: column-reverse;
  }

  &__item {
    pointer-events: auto;
  }
}

// Slide transitions
.toast-slide-right-enter-active,
.toast-slide-left-enter-active,
.toast-slide-top-enter-active,
.toast-slide-bottom-enter-active {
  animation-duration: 350ms;
  animation-timing-function: ease-out;
  animation-fill-mode: both;
}

.toast-slide-right-leave-active,
.toast-slide-left-leave-active,
.toast-slide-top-leave-active,
.toast-slide-bottom-leave-active {
  animation-duration: 250ms;
  animation-timing-function: ease-in;
  animation-fill-mode: both;
}

.toast-slide-right-enter-active { animation-name: slide-in-right; }
.toast-slide-right-leave-active { animation-name: slide-out-right; }
.toast-slide-left-enter-active { animation-name: slide-in-left; }
.toast-slide-left-leave-active { animation-name: slide-out-left; }
.toast-slide-top-enter-active { animation-name: slide-in-top; }
.toast-slide-top-leave-active { animation-name: slide-out-top; }
.toast-slide-bottom-enter-active { animation-name: slide-in-bottom; }
.toast-slide-bottom-leave-active { animation-name: slide-out-bottom; }

// Move transition for stacking reorder
.toast-slide-right-move,
.toast-slide-left-move,
.toast-slide-top-move,
.toast-slide-bottom-move {
  transition: transform 250ms ease;
}
</style>
