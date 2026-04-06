<script setup lang="ts">
import { ref } from 'vue'
import { useConfigStore } from '@/stores/configStore'

const configStore = useConfigStore()
const copied = ref(false)

async function copyToClipboard(): Promise<void> {
  try {
    await navigator.clipboard.writeText(configStore.codeExportString)
    copied.value = true
    setTimeout(() => {
      copied.value = false
    }, 2000)
  } catch {
    // Clipboard API unavailable — fail silently
  }
}
</script>

<template>
  <div class="code-export">
    <h3 class="code-export__title">Code Export</h3>

    <div class="code-export__block">
      <pre class="code-export__code">{{ configStore.codeExportString }}</pre>
    </div>

    <button
      class="code-export__copy"
      :class="{ 'code-export__copy--copied': copied }"
      @click="copyToClipboard"
    >
      {{ copied ? 'Copied!' : 'Copy to Clipboard' }}
    </button>
  </div>
</template>

<style lang="scss" scoped>
.code-export {
  &__title {
    font-size: $font-size-md;
    font-weight: $font-weight-semibold;
    margin-bottom: $spacing-sm;
  }

  &__block {
    background-color: $color-code-bg;
    border-radius: $border-radius-md;
    padding: $spacing-md;
    overflow-x: auto;
  }

  &__code {
    font-family: $font-family-mono;
    font-size: $font-size-sm;
    color: $color-white;
    line-height: 1.6;
    white-space: pre;
    margin: 0;
  }

  &__copy {
    display: flex;
    align-items: center;
    gap: $spacing-xs;
    margin-top: $spacing-sm;
    padding: $spacing-xs $spacing-md;
    font-size: $font-size-sm;
    color: $color-text-secondary;
    background-color: $color-page-bg;
    border-radius: $border-radius-md;
    cursor: pointer;
    @include transition(background-color, color);

    &:hover {
      background-color: $color-border;
    }

    &--copied {
      color: $color-success;
    }
  }
}
</style>
