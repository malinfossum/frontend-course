<script setup lang="ts">
import { ref, useId } from 'vue'
import { useDraft } from '@/draft/useDraft'
import { withFallback } from '@/draft/withFallback'

// The component picks the real storage. useDraft would take any DraftStorage.
// One draft per browser: two open tabs do not see each other's typing, and
// the last one to write wins.
const saveFailed = ref(false)
const draft = useDraft(
  'frontend-course-draft',
  withFallback(
    () => window.localStorage,
    () => {
      saveFailed.value = true
    },
  ),
)

// useId: unique per instance, so two DraftNotes never share an id.
const textId = useId()
const hintId = useId()
</script>

<template>
  <div class="draft">
    <label :for="textId">Draft</label>
    <textarea :id="textId" v-model="draft" rows="6" :aria-describedby="hintId"></textarea>
    <p :id="hintId" class="hint" role="status">
      <template v-if="saveFailed">
        This browser does not let the page save. The draft is gone when you close the tab.
      </template>
      <template v-else>Saved in this browser as you type. Reload the page and it is still here.</template>
    </p>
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
