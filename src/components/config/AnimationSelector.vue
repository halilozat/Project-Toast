<script setup lang="ts">
import type { AnimationStyle } from '@/types/notification'
import { ANIMATION_STYLES } from '@/constants/notification'

defineProps<{
  modelValue: AnimationStyle
}>()

const emit = defineEmits<{
  'update:modelValue': [value: AnimationStyle]
}>()

const labels: Record<AnimationStyle, string> = {
  fade: 'Fade',
  slide: 'Slide',
  bounce: 'Bounce',
}
</script>

<template>
  <div class="animation-selector">
    <label class="animation-selector__label">Animation</label>
    <div class="animation-selector__buttons">
      <button
        v-for="style in ANIMATION_STYLES"
        :key="style"
        class="animation-selector__button"
        :class="{ 'animation-selector__button--active': modelValue === style }"
        @click="emit('update:modelValue', style)"
      >
        {{ labels[style] }}
      </button>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.animation-selector {
  &__label {
    margin-bottom: $spacing-sm;
  }

  &__buttons {
    display: flex;
    gap: $spacing-sm;

    @include respond-to('small') {
      flex-direction: column;
    }
  }

  &__button {
    flex: 1;
    padding: $spacing-sm $spacing-md;
    border: 2px solid $color-border;
    border-radius: $border-radius-md;
    background-color: $color-white;
    color: $color-text-secondary;
    font-size: $font-size-sm;
    font-weight: $font-weight-medium;
    cursor: pointer;
    @include transition(background-color, color, border-color);

    &:hover:not(&--active) {
      border-color: $color-text-secondary;
    }

    &--active {
      background-color: $color-info;
      color: $color-white;
      border-color: $color-info;
    }
  }
}
</style>
