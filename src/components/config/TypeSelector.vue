<script setup lang="ts">
import type { NotificationType } from '@/types/notification'
import { NOTIFICATION_TYPES, TYPE_COLORS, TYPE_ICONS, TYPE_LABELS } from '@/constants/notification'

defineProps<{
  modelValue: NotificationType
}>()

const emit = defineEmits<{
  'update:modelValue': [value: NotificationType]
}>()

function getButtonStyle(type: NotificationType, isActive: boolean): Record<string, string> {
  if (!isActive) return {}
  return {
    backgroundColor: TYPE_COLORS[type],
    color: '#FFFFFF',
    borderColor: TYPE_COLORS[type],
  }
}
</script>

<template>
  <div class="type-selector">
    <label class="type-selector__label">Type</label>
    <div class="type-selector__buttons">
      <button
        v-for="type in NOTIFICATION_TYPES"
        :key="type"
        class="type-selector__button"
        :class="{ 'type-selector__button--active': modelValue === type }"
        :style="getButtonStyle(type, modelValue === type)"
        @click="emit('update:modelValue', type)"
      >
        <span class="type-selector__icon">{{ TYPE_ICONS[type] }}</span>
        <span class="type-selector__text">{{ TYPE_LABELS[type] }}</span>
      </button>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.type-selector {
  &__label {
    margin-bottom: $spacing-sm;
  }

  &__buttons {
    display: flex;
    gap: $spacing-sm;

    @include respond-to('mobile') {
      display: grid;
      grid-template-columns: 1fr 1fr;
    }
  }

  &__button {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: $spacing-xs;
    padding: $spacing-md $spacing-sm;
    border: 2px solid $color-border;
    border-radius: $border-radius-md;
    background-color: $color-white;
    color: $color-text-secondary;
    font-weight: $font-weight-medium;
    cursor: pointer;
    @include transition(background-color, color, border-color);

    @include respond-to('mobile') {
      @include touch-target;
    }

    &:hover:not(&--active) {
      border-color: $color-text-secondary;
    }

    &--active {
      color: $color-white;
      font-weight: $font-weight-semibold;
    }
  }

  &__icon {
    font-size: $font-size-lg;
  }

  &__text {
    font-size: $font-size-sm;
  }
}
</style>
