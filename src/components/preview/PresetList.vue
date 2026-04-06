<script setup lang="ts">
import { ref } from 'vue'
import { usePresetStore } from '@/stores/presetStore'
import { TYPE_COLORS } from '@/constants/notification'

const presetStore = usePresetStore()
const presetName = ref('')

function handleSave(): void {
  if (!presetName.value.trim()) return
  presetStore.savePreset(presetName.value)
  presetName.value = ''
}

function formatDuration(duration: number): string {
  if (duration === 0) return 'Persistent'
  return `${duration / 1000}s`
}

function formatPosition(position: string): string {
  return position
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}
</script>

<template>
  <div class="preset-list">
    <h3 class="preset-list__title">Saved Presets</h3>

    <div v-if="presetStore.presets.length" class="preset-list__items">
      <div
        v-for="preset in presetStore.presets"
        :key="preset.id"
        class="preset-list__item"
      >
        <span
          class="preset-list__dot"
          :style="{ backgroundColor: TYPE_COLORS[preset.config.type] }"
        />
        <div class="preset-list__info">
          <span class="preset-list__name">{{ preset.name }}</span>
          <span class="preset-list__meta">
            {{ formatDuration(preset.config.duration) }} &middot; {{ formatPosition(preset.config.position) }}
          </span>
        </div>
        <div class="preset-list__actions">
          <button
            class="preset-list__btn preset-list__btn--load"
            @click="presetStore.loadPreset(preset.id)"
          >
            Load
          </button>
          <button
            class="preset-list__btn preset-list__btn--delete"
            @click="presetStore.deletePreset(preset.id)"
          >
            Delete
          </button>
        </div>
      </div>
    </div>

    <p v-else class="preset-list__empty">No saved presets yet.</p>

    <div class="preset-list__save">
      <input
        v-model="presetName"
        type="text"
        class="preset-list__input"
        placeholder="Preset name..."
        @keyup.enter="handleSave"
      />
      <button
        class="preset-list__btn preset-list__btn--save"
        :disabled="!presetName.trim()"
        @click="handleSave"
      >
        Save
      </button>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.preset-list {
  &__title {
    font-size: $font-size-md;
    font-weight: $font-weight-semibold;
    margin-bottom: $spacing-md;
  }

  &__items {
    display: flex;
    flex-direction: column;
    gap: $spacing-sm;
    margin-bottom: $spacing-md;
  }

  &__item {
    display: flex;
    align-items: center;
    gap: $spacing-sm;
    padding: $spacing-sm $spacing-md;
    border: 1px solid $color-border;
    border-radius: $border-radius-md;
  }

  &__dot {
    flex-shrink: 0;
    width: 10px;
    height: 10px;
    border-radius: $border-radius-full;
  }

  &__info {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
  }

  &__name {
    font-size: $font-size-sm;
    font-weight: $font-weight-semibold;
    color: $color-text-primary;
    @include truncate;
  }

  &__meta {
    font-size: $font-size-xs;
    color: $color-text-secondary;
  }

  &__actions {
    display: flex;
    gap: $spacing-xs;
    flex-shrink: 0;
  }

  &__btn {
    padding: $spacing-xs $spacing-sm;
    font-size: $font-size-xs;
    font-weight: $font-weight-medium;
    border-radius: $border-radius-sm;
    cursor: pointer;
    @include transition(background-color, color);

    &--load {
      background-color: $color-page-bg;
      color: $color-text-primary;

      &:hover {
        background-color: $color-border;
      }
    }

    &--delete {
      background-color: $color-page-bg;
      color: $color-text-secondary;

      &:hover {
        background-color: $color-error;
        color: $color-white;
      }
    }

    &--save {
      padding: $spacing-sm $spacing-lg;
      background-color: $color-success;
      color: $color-white;
      font-size: $font-size-sm;
      font-weight: $font-weight-semibold;
      border-radius: $border-radius-md;

      &:hover:not(:disabled) {
        background-color: $color-success-hover;
      }

      &:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }
    }
  }

  &__empty {
    font-size: $font-size-sm;
    color: $color-text-secondary;
    margin-bottom: $spacing-md;
  }

  &__save {
    display: flex;
    gap: $spacing-sm;

    @include respond-to('small') {
      flex-direction: column;
    }
  }

  &__input {
    flex: 1;
  }
}
</style>
