<script setup lang="ts">
import { computed } from 'vue'
import { useConfigStore } from '@/stores/configStore'
import type { NotificationType, AnimationStyle, Position } from '@/types/notification'
import TypeSelector from '@/components/config/TypeSelector.vue'
import PositionSelector from '@/components/config/PositionSelector.vue'
import DurationSlider from '@/components/config/DurationSlider.vue'
import ColorPicker from '@/components/config/ColorPicker.vue'
import AnimationSelector from '@/components/config/AnimationSelector.vue'

const configStore = useConfigStore()

const isPersistent = computed<boolean>(() => configStore.config.duration === 0)

function onTypeChange(type: NotificationType): void {
  configStore.setType(type)
}

function onPositionChange(position: Position): void {
  configStore.updateConfig({ position })
}

function onDurationChange(duration: number): void {
  configStore.updateConfig({ duration })
}

function onPersistentChange(persistent: boolean): void {
  configStore.updateConfig({ duration: persistent ? 0 : 3000 })
}

function onAnimationChange(animation: AnimationStyle): void {
  configStore.updateConfig({ animation })
}
</script>

<template>
  <div class="config-panel">
    <h2 class="config-panel__title">Configuration</h2>

    <div class="config-panel__section">
      <TypeSelector
        :model-value="configStore.config.type"
        @update:model-value="onTypeChange"
      />
    </div>

    <div class="config-panel__section">
      <label class="config-panel__label">Title</label>
      <input
        type="text"
        :value="configStore.config.title"
        @input="configStore.updateConfig({ title: ($event.target as HTMLInputElement).value })"
      />
    </div>

    <div class="config-panel__section">
      <label class="config-panel__label">Message</label>
      <textarea
        :value="configStore.config.message"
        @input="configStore.updateConfig({ message: ($event.target as HTMLTextAreaElement).value })"
      />
    </div>

    <div class="config-panel__section">
      <DurationSlider
        :model-value="configStore.config.duration"
        :persistent="isPersistent"
        @update:model-value="onDurationChange"
        @update:persistent="onPersistentChange"
      />
    </div>

    <div class="config-panel__section">
      <PositionSelector
        :model-value="configStore.config.position"
        @update:model-value="onPositionChange"
      />
    </div>

    <div class="config-panel__section">
      <h3 class="config-panel__subtitle">Style</h3>
      <div class="config-panel__colors">
        <ColorPicker
          label="Background"
          :model-value="configStore.config.backgroundColor"
          @update:model-value="configStore.updateConfig({ backgroundColor: $event })"
        />
        <ColorPicker
          label="Text Color"
          :model-value="configStore.config.textColor"
          @update:model-value="configStore.updateConfig({ textColor: $event })"
        />
      </div>
    </div>

    <div class="config-panel__section">
      <h3 class="config-panel__subtitle">Options</h3>
      <div class="config-panel__options">
        <label class="config-panel__checkbox">
          <input
            type="checkbox"
            :checked="configStore.config.showIcon"
            @change="configStore.updateConfig({ showIcon: ($event.target as HTMLInputElement).checked })"
          />
          Show Icon
        </label>
        <label class="config-panel__checkbox">
          <input
            type="checkbox"
            :checked="configStore.config.showCloseButton"
            @change="configStore.updateConfig({ showCloseButton: ($event.target as HTMLInputElement).checked })"
          />
          Show Close Button
        </label>
      </div>
    </div>

    <div class="config-panel__section">
      <AnimationSelector
        :model-value="configStore.config.animation"
        @update:model-value="onAnimationChange"
      />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.config-panel {
  &__title {
    font-size: $font-size-lg;
    margin-bottom: $spacing-lg;
  }

  &__subtitle {
    font-size: $font-size-md;
    font-weight: $font-weight-medium;
    margin-bottom: $spacing-sm;
  }

  &__section {
    margin-bottom: $spacing-lg;
  }

  &__label {
    margin-bottom: $spacing-xs;
  }

  &__colors {
    display: flex;
    gap: $spacing-lg;

    @include respond-to('mobile') {
      flex-direction: column;
      gap: $spacing-md;
    }
  }

  &__options {
    display: flex;
    gap: $spacing-lg;

    @include respond-to('small') {
      flex-direction: column;
      gap: $spacing-sm;
    }
  }

  &__checkbox {
    display: flex;
    align-items: center;
    gap: $spacing-xs;
    font-size: $font-size-sm;
    color: $color-text-primary;
    cursor: pointer;

    input {
      accent-color: $color-info;
      cursor: pointer;
    }
  }
}
</style>
