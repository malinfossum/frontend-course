<script setup lang="ts">
import { useDraft } from '@/draft/useDraft'

// The component picks the real storage. useDraft would take any DraftStorage.
const draft = useDraft('frontend-course-draft', window.localStorage)
</script>

<template>
  <div class="draft">
    <label for="draft-text">Draft</label>
    <textarea id="draft-text" v-model="draft" rows="6"></textarea>
    <p class="hint">Saved in this browser as you type. Reload the page and it is still here.</p>
  </div>
</template>

<style scoped>
.draft {
  display: grid;
  gap: 0.5rem;
}

label {
  font-weight: 600;
}

textarea {
  width: 100%;
  min-height: 44px;
  padding: 0.5rem 0.75rem;
  border: 1px solid color-mix(in srgb, currentColor 40%, transparent);
  border-radius: 0.375rem;
  font: inherit;
  resize: vertical;
}

.hint {
  margin: 0;
  font-size: 0.875rem;
  opacity: 0.75;
}
</style>
