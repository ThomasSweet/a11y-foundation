<template>
  <article class="criterion" :aria-labelledby="headingId">
    <header class="criterion-header">
      <component :is="headingTag" :id="headingId" class="criterion-title">
        <span class="criterion-id">{{ id }}</span> {{ name }}
      </component>
      <!-- Metadata as text chips — never color-only; the words carry it. -->
      <ul class="criterion-tags" role="list" aria-label="Criterion metadata">
        <li class="tag tag--principle">{{ principle }}</li>
        <li class="tag">Level {{ level }}</li>
        <li class="tag">{{ version }}</li>
      </ul>
    </header>

    <p class="criterion-requirement">{{ requirement }}</p>

    <a class="criterion-demo-focus" :href="`#${demoId}`" @click.prevent="focusDemo">
      Focus the demo<span class="visually-hidden"> — {{ id }} {{ name }}</span>
    </a>

    <!-- `broken` passes to the demo via the slot prop so it regresses its own
         styles; the wrapper class is just the frame's danger outline. -->
    <div
      :id="demoId"
      ref="demoEl"
      class="criterion-demo"
      :class="{ 'is-broken': broken }"
      tabindex="-1"
    >
      <slot :broken="broken" />
    </div>

    <div class="criterion-control">
      <label class="break-toggle">
        <input v-model="broken" type="checkbox" />
        <span>{{ broken ? restoreLabel : breakLabel }}</span>
      </label>
      <!-- role="status" announces the pass/fail change to screen readers,
           so the state of the demo is itself perceivable. -->
      <p class="criterion-status" :class="{ 'is-failing': broken }" role="status">
        {{ broken ? failText : passText }}
      </p>
    </div>

    <ul v-if="links.length" class="criterion-links" role="list">
      <li v-for="link in links" :key="link.href">
        <a :href="link.href" target="_blank" rel="noreferrer">
          {{ link.label }}
          <span class="visually-hidden">(opens in a new tab)</span>
        </a>
      </li>
    </ul>
  </article>
</template>

<script setup lang="ts">
import { computed, ref, useId } from 'vue'

interface CriterionLink {
  label: string
  href: string
}

const props = withDefaults(
  defineProps<{
    id: string // e.g. "2.5.8"
    name: string
    level: string // "A" | "AA" | "AAA"
    version: string // e.g. "WCAG 2.2"
    principle: string // Perceivable | Operable | …
    requirement: string
    breakLabel?: string
    restoreLabel?: string
    // Pass/fail copy per criterion — the failure text is the teaching moment.
    passText: string
    failText: string
    links?: CriterionLink[]
    headingLevel?: number
  }>(),
  {
    breakLabel: 'Break this rule',
    restoreLabel: 'Restore compliance',
    links: () => [],
    headingLevel: 3,
  },
)

const broken = ref(false)
const headingId = useId()
const demoId = useId()
const demoEl = ref<HTMLElement | null>(null)
const focusDemo = () => demoEl.value?.focus()
const headingTag = computed(() => `h${props.headingLevel}`)
</script>

<style scoped lang="scss" src="./CriterionFrame.scss"></style>
