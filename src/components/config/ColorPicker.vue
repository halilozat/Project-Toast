<script setup lang="ts">
defineProps<{
  modelValue: string
  label: string
}>()

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

function onColorInput(event: Event): void {
  emit('update:modelValue', (event.target as HTMLInputElement).value)
}

function onHexInput(event: Event): void {
  const value = (event.target as HTMLInputElement).value
  if (/^#[0-9a-fA-F]{6}$/.test(value)) {
    emit('update:modelValue', value)
  }
}
</script>

<template>
  <div class="color-picker">
    <label class="color-picker__label">{{ label }}</label>
    <div class="color-picker__control">
      <input
        type="color"
        class="color-picker__swatch"
        :value="modelValue"
        :aria-label="`${label} color picker`"
        @input="onColorInput"
      />
      <input
        type="text"
        class="color-picker__hex"
        :value="modelValue"
        :aria-label="`${label} hex value`"
        maxlength="7"
        @change="onHexInput"
      />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.color-picker {
  &__label {
    margin-bottom: $spacing-xs;
  }

  &__control {
    display: flex;
    align-items: center;
    gap: $spacing-sm;

    @include respond-to('mobile') {
      flex-direction: column;
      align-items: stretch;
    }
  }

  &__swatch {
    width: 40px;
    height: 40px;
    border: 1px solid $color-border;
    border-radius: $border-radius-md;
    padding: 2px;
    cursor: pointer;
    background: none;

    &::-webkit-color-swatch-wrapper {
      padding: 0;
    }

    &::-webkit-color-swatch {
      border: none;
      border-radius: $border-radius-sm;
    }

    &::-moz-color-swatch {
      border: none;
      border-radius: $border-radius-sm;
    }
  }

  &__hex {
    flex: 1;
    font-family: $font-family-mono;
    font-size: $font-size-sm;
  }
}
</style>
