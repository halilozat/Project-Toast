<script setup lang="ts">
import type { Position } from '@/types/notification'
import { POSITION_LABELS } from '@/constants/notification'

defineProps<{
  modelValue: Position
}>()

const emit = defineEmits<{
  'update:modelValue': [value: Position]
}>()

const rows: Position[][] = [
  ['top-left', 'top-center', 'top-right'],
  ['bottom-left', 'bottom-center', 'bottom-right'],
]

const POSITION_ARIA: Record<Position, string> = {
  'top-left': 'Top Left',
  'top-center': 'Top Center',
  'top-right': 'Top Right',
  'bottom-left': 'Bottom Left',
  'bottom-center': 'Bottom Center',
  'bottom-right': 'Bottom Right',
}
</script>

<template>
  <div class="position-selector">
    <label class="position-selector__label">Position</label>
    <div class="position-selector__grid">
      <template v-for="row in rows" :key="row.join()">
        <button
          v-for="position in row"
          :key="position"
          class="position-selector__button"
          :class="{ 'position-selector__button--active': modelValue === position }"
          :aria-label="POSITION_ARIA[position]"
          @click="emit('update:modelValue', position)"
        >
          {{ POSITION_LABELS[position] }}
        </button>
      </template>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.position-selector {
  &__label {
    margin-bottom: $spacing-sm;
  }

  &__grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: $spacing-xs;
    max-width: 200px;
  }

  &__button {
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
