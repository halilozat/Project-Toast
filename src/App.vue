<script setup lang="ts">
</script>

<template>
  <div class="app">
    <header class="app__header">
      <h1 class="app__title">Toast Notification Builder</h1>
    </header>

    <main class="app__content">
      <section class="app__panel app__panel--config">
        <!-- ConfigurationPanel will be added in Task 2.2 -->
        <div class="app__placeholder">Configuration Panel</div>
      </section>

      <section class="app__panel app__panel--preview">
        <!-- PreviewPanel will be added in Task 3.2 -->
        <div class="app__placeholder">Preview Panel</div>
      </section>
    </main>
  </div>
</template>

<style lang="scss" scoped>
.app {
  min-height: 100vh;
  background-color: $color-page-bg;
  padding: $spacing-lg;

  &__header {
    max-width: $layout-max-width;
    margin: 0 auto $spacing-lg;
  }

  &__title {
    font-size: $font-size-xl;
    font-weight: $font-weight-semibold;
    color: $color-text-primary;
  }

  &__content {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: $spacing-lg;
    max-width: $layout-max-width;
    margin: 0 auto;

    @include respond-to('tablet') {
      gap: $spacing-md;
    }

    @include respond-to('mobile') {
      grid-template-columns: 1fr;
    }
  }

  &__panel {
    background-color: $color-panel-bg;
    border-radius: $border-radius-lg;
    padding: $spacing-lg;
    box-shadow: $shadow-card;

    @include respond-to('mobile') {
      padding: $spacing-md;
    }
  }

  &__placeholder {
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 200px;
    color: $color-text-secondary;
    font-size: $font-size-md;
  }
}
</style>
