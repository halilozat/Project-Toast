<script setup lang="ts">
import { useNotifications } from '@/composables/useNotifications'
import type { ActiveNotification, AnimationStyle, Position } from '@/types/notification'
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

function getDirection(position: Position): string {
  if (position.includes('left')) return 'left'
  if (position.includes('right')) return 'right'
  if (position.startsWith('top')) return 'top'
  return 'bottom'
}

function getItemClass(notification: ActiveNotification): string {
  const direction = getDirection(notification.position)
  const style = notification.animation

  if (style === 'fade') return 'toast-anim-fade'
  if (style === 'bounce') return `toast-anim-bounce-${direction}`
  return `toast-anim-slide-${direction}`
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
      <TransitionGroup name="toast-anim">
        <div
          v-for="notification in groupedByPosition[position]"
          :key="notification.id"
          class="notification-container__item"
          :class="getItemClass(notification)"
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

// Base transition timing
.toast-anim-enter-active,
.toast-anim-fade.toast-anim-enter-active,
[class*='toast-anim-slide'].toast-anim-enter-active,
[class*='toast-anim-bounce'].toast-anim-enter-active {
  animation-duration: 350ms;
  animation-timing-function: ease-out;
  animation-fill-mode: both;
}

.toast-anim-leave-active,
.toast-anim-fade.toast-anim-leave-active,
[class*='toast-anim-slide'].toast-anim-leave-active,
[class*='toast-anim-bounce'].toast-anim-leave-active {
  animation-duration: 250ms;
  animation-timing-function: ease-in;
  animation-fill-mode: both;
}

// Fade
.toast-anim-fade.toast-anim-enter-active { animation-name: fade-in; }
.toast-anim-fade.toast-anim-leave-active { animation-name: fade-out; }

// Slide
.toast-anim-slide-right.toast-anim-enter-active { animation-name: slide-in-right; }
.toast-anim-slide-right.toast-anim-leave-active { animation-name: slide-out-right; }
.toast-anim-slide-left.toast-anim-enter-active { animation-name: slide-in-left; }
.toast-anim-slide-left.toast-anim-leave-active { animation-name: slide-out-left; }
.toast-anim-slide-top.toast-anim-enter-active { animation-name: slide-in-top; }
.toast-anim-slide-top.toast-anim-leave-active { animation-name: slide-out-top; }
.toast-anim-slide-bottom.toast-anim-enter-active { animation-name: slide-in-bottom; }
.toast-anim-slide-bottom.toast-anim-leave-active { animation-name: slide-out-bottom; }

// Bounce (enter with bounce, exit with slide)
.toast-anim-bounce-right.toast-anim-enter-active { animation-name: bounce-in-right; }
.toast-anim-bounce-right.toast-anim-leave-active { animation-name: slide-out-right; }
.toast-anim-bounce-left.toast-anim-enter-active { animation-name: bounce-in-left; }
.toast-anim-bounce-left.toast-anim-leave-active { animation-name: slide-out-left; }
.toast-anim-bounce-top.toast-anim-enter-active { animation-name: bounce-in-top; }
.toast-anim-bounce-top.toast-anim-leave-active { animation-name: slide-out-top; }
.toast-anim-bounce-bottom.toast-anim-enter-active { animation-name: bounce-in-bottom; }
.toast-anim-bounce-bottom.toast-anim-leave-active { animation-name: slide-out-bottom; }

// Move transition for stacking reorder
.toast-anim-move {
  transition: transform 250ms ease;
}
</style>
