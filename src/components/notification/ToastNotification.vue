<script setup lang="ts">
import { computed } from 'vue'
import type { NotificationConfig } from '@/types/notification'
import { TYPE_ICONS } from '@/constants/notification'

const props = defineProps<{
  config: NotificationConfig
  showProgress?: boolean
}>()

const emit = defineEmits<{
  close: [id: string]
}>()

const toastStyle = computed<Record<string, string>>(() => ({
  backgroundColor: props.config.backgroundColor,
  color: props.config.textColor,
}))

const progressDuration = computed<string>(() => `${props.config.duration}ms`)

const icon = computed<string>(() => TYPE_ICONS[props.config.type])
</script>

<template>
  <div
    class="toast"
    :class="`toast--${config.type}`"
    :style="toastStyle"
    role="alert"
    aria-live="assertive"
  >
    <div class="toast__body">
      <span v-if="config.showIcon" class="toast__icon">
        {{ icon }}
      </span>

      <div class="toast__content">
        <strong class="toast__title">{{ config.title }}</strong>
        <p v-if="config.message" class="toast__message">{{ config.message }}</p>
      </div>

      <button
        v-if="config.showCloseButton"
        class="toast__close"
        aria-label="Close notification"
        @click="emit('close', config.id)"
      >
        &times;
      </button>
    </div>

    <div
      v-if="showProgress && config.duration > 0"
      class="toast__progress"
    >
      <div
        class="toast__progress-bar"
        :style="{ animationDuration: progressDuration }"
      />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.toast {
  position: relative;
  border-radius: $border-radius-lg;
  box-shadow: $shadow-toast;
  overflow: hidden;
  min-width: 280px;
  max-width: 400px;

  @include respond-to('small') {
    min-width: unset;
    max-width: unset;
    width: 100%;
  }

  &__body {
    display: flex;
    align-items: flex-start;
    gap: $spacing-sm;
    padding: $spacing-md;
  }

  &__icon {
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 24px;
    height: 24px;
    font-size: $font-size-lg;
    line-height: 1;
  }

  &__content {
    flex: 1;
    min-width: 0;
  }

  &__title {
    display: block;
    font-size: $font-size-sm;
    font-weight: $font-weight-semibold;
    line-height: 1.4;
  }

  &__message {
    margin-top: $spacing-xs;
    font-size: $font-size-sm;
    font-weight: $font-weight-regular;
    line-height: 1.4;
    opacity: 0.9;
  }

  &__close {
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 24px;
    height: 24px;
    font-size: $font-size-lg;
    color: inherit;
    opacity: 0.7;
    cursor: pointer;
    border-radius: $border-radius-sm;
    @include transition(opacity);

    &:hover {
      opacity: 1;
    }
  }

  &__progress {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 3px;
    background-color: rgba(0, 0, 0, 0.1);
  }

  &__progress-bar {
    height: 100%;
    background-color: rgba(255, 255, 255, 0.4);
    animation: progress-shrink linear forwards;
  }
}
</style>
