<script setup lang="ts">
import { ref, computed } from 'vue'
import { useConfigStore } from '@/stores/configStore'
import { TYPE_COLORS } from '@/constants/notification'

const configStore = useConfigStore()
const copied = ref(false)

interface CodeToken {
  text: string
  type: 'keyword' | 'property' | 'string' | 'number' | 'boolean' | 'punctuation'
}

const highlightedLines = computed<CodeToken[][]>(() => {
  const config = configStore.config
  const lines: CodeToken[][] = []

  lines.push([
    { text: 'const', type: 'keyword' },
    { text: ' notification = {', type: 'punctuation' },
  ])

  const entries: Array<{ key: string; value: string | number | boolean }> = [
    { key: 'type', value: config.type },
    { key: 'title', value: config.title },
    { key: 'message', value: config.message },
    { key: 'duration', value: config.duration },
    { key: 'position', value: config.position },
    { key: 'showIcon', value: config.showIcon },
    { key: 'showCloseButton', value: config.showCloseButton },
    { key: 'animation', value: config.animation },
  ]

  if (config.backgroundColor !== TYPE_COLORS[config.type]) {
    entries.push({ key: 'backgroundColor', value: config.backgroundColor })
  }
  if (config.textColor !== '#FFFFFF') {
    entries.push({ key: 'textColor', value: config.textColor })
  }

  entries.forEach((entry, index) => {
    const tokens: CodeToken[] = [
      { text: '  ', type: 'punctuation' },
      { text: entry.key, type: 'property' },
      { text: ': ', type: 'punctuation' },
    ]

    if (typeof entry.value === 'string') {
      tokens.push({ text: `'${entry.value}'`, type: 'string' })
    } else if (typeof entry.value === 'number') {
      tokens.push({ text: String(entry.value), type: 'number' })
    } else {
      tokens.push({ text: String(entry.value), type: 'boolean' })
    }

    if (index < entries.length - 1) {
      tokens.push({ text: ',', type: 'punctuation' })
    }

    lines.push(tokens)
  })

  lines.push([{ text: '};', type: 'punctuation' }])

  return lines
})

async function copyToClipboard(): Promise<void> {
  try {
    await navigator.clipboard.writeText(configStore.codeExportString)
    copied.value = true
    setTimeout(() => {
      copied.value = false
    }, 2000)
  } catch {
    // Clipboard API unavailable
  }
}
</script>

<template>
  <div class="code-export">
    <h3 class="code-export__title">Code Export</h3>

    <div class="code-export__block">
      <pre class="code-export__code"><template
          v-for="(line, lineIdx) in highlightedLines"
          :key="lineIdx"
        ><template
            v-for="(token, tokenIdx) in line"
            :key="tokenIdx"
          ><span :class="`code-export__token--${token.type}`">{{ token.text }}</span></template>
</template></pre>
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
    line-height: 1.6;
    white-space: pre;
    margin: 0;
    color: #e2e8f0;
  }

  &__token {
    &--keyword {
      color: #c792ea;
    }

    &--property {
      color: #82aaff;
    }

    &--string {
      color: #c3e88d;
    }

    &--number {
      color: #f78c6c;
    }

    &--boolean {
      color: #89ddff;
    }

    &--punctuation {
      color: #e2e8f0;
    }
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
