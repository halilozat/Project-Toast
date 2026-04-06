<script setup lang="ts">
import { computed } from 'vue'
import { nanoid } from 'nanoid'
import { useConfigStore } from '@/stores/configStore'
import type { NotificationConfig } from '@/types/notification'
import ToastNotification from '@/components/notification/ToastNotification.vue'
import PresetList from '@/components/preview/PresetList.vue'
import CodeExport from '@/components/preview/CodeExport.vue'

const configStore = useConfigStore()

const emit = defineEmits<{
  showNotification: []
}>()

const previewConfig = computed<NotificationConfig>(() => ({
  ...configStore.currentConfig,
  id: 'preview',
}))

const previewPositionClass = computed<string>(() => {
  const pos = configStore.config.position
  return `preview-panel__toast--${pos}`
})
</script>

<template>
  <div class="preview-panel">
    <h2 class="preview-panel__title">Preview</h2>

    <div class="preview-panel__area">
      <div class="preview-panel__toast" :class="previewPositionClass">
        <ToastNotification :config="previewConfig" />
      </div>
    </div>

    <button
      class="preview-panel__show-btn"
      @click="emit('showNotification')"
    >
      Show Notification
    </button>

    <PresetList />

    <CodeExport />
  </div>
</template>

<style lang="scss" scoped>
.preview-panel {
  &__title {
    font-size: $font-size-lg;
    margin-bottom: $spacing-lg;
  }

  &__area {
    position: relative;
    background-color: $color-preview-bg;
    border-radius: $border-radius-md;
    min-height: 250px;
    margin-bottom: $spacing-lg;
    overflow: hidden;

    @include respond-to('mobile') {
      min-height: 180px;
    }
  }

  &__toast {
    position: absolute;
    padding: $spacing-md;

    &--top-left {
      top: 0;
      left: 0;
    }

    &--top-center {
      top: 0;
      left: 50%;
      transform: translateX(-50%);
    }

    &--top-right {
      top: 0;
      right: 0;
    }

    &--bottom-left {
      bottom: 0;
      left: 0;
    }

    &--bottom-center {
      bottom: 0;
      left: 50%;
      transform: translateX(-50%);
    }

    &--bottom-right {
      bottom: 0;
      right: 0;
    }
  }

  &__show-btn {
    width: 100%;
    padding: $spacing-md;
    background-color: $color-success;
    color: $color-white;
    font-size: $font-size-md;
    font-weight: $font-weight-semibold;
    border-radius: $border-radius-md;
    cursor: pointer;
    @include transition(background-color);

    &:hover {
      background-color: $color-success-hover;
    }

    @include respond-to('mobile') {
      @include touch-target;
    }
  }
}
</style>
