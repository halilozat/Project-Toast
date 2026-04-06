<script setup lang="ts">
import { computed } from 'vue'
import { DURATION_MIN, DURATION_MAX, DURATION_STEP } from '@/constants/notification'

const props = defineProps<{
  modelValue: number
  persistent: boolean
}>()

const emit = defineEmits<{
  'update:modelValue': [value: number]
  'update:persistent': [value: boolean]
}>()

const displayValue = computed<string>(() => `${props.modelValue / 1000}s`)

const sliderValue = computed<number>({
  get: () => props.modelValue / 1000,
  set: (val: number) => emit('update:modelValue', val * 1000),
})

function onPersistentChange(event: Event): void {
  const checked = (event.target as HTMLInputElement).checked
  emit('update:persistent', checked)
  if (checked) {
    emit('update:modelValue', 0)
  } else {
    emit('update:modelValue', 3000)
  }
}
</script>

<template>
  <div class="duration-slider">
    <label class="duration-slider__label">Duration</label>
    <div class="duration-slider__control">
      <input
        type="range"
        class="duration-slider__input"
        :min="DURATION_MIN / 1000"
        :max="DURATION_MAX / 1000"
        :step="DURATION_STEP / 1000"
        :value="sliderValue"
        :disabled="persistent"
        @input="sliderValue = Number(($event.target as HTMLInputElement).value)"
      />
      <span class="duration-slider__value">{{ persistent ? '-' : displayValue }}</span>
    </div>
    <label class="duration-slider__persistent">
      <input
        type="checkbox"
        :checked="persistent"
        @change="onPersistentChange"
      />
      Persistent (no auto-dismiss)
    </label>
  </div>
</template>

<style lang="scss" scoped>
.duration-slider {
  &__label {
    margin-bottom: $spacing-sm;
  }

  &__control {
    display: flex;
    align-items: center;
    gap: $spacing-md;
  }

  &__input {
    flex: 1;
    accent-color: $color-info;
    cursor: pointer;

    &:disabled {
      opacity: 0.4;
      cursor: not-allowed;
    }
  }

  &__value {
    min-width: 2rem;
    text-align: right;
    font-size: $font-size-sm;
    font-weight: $font-weight-medium;
    color: $color-text-secondary;
  }

  &__persistent {
    display: flex;
    align-items: center;
    gap: $spacing-xs;
    margin-top: $spacing-sm;
    font-size: $font-size-sm;
    color: $color-text-secondary;
    cursor: pointer;

    input {
      accent-color: $color-info;
      cursor: pointer;
    }
  }
}
</style>
