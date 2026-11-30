<template>
  <template v-for="(part, index) in parts" :key="index"><span v-if="typeof part === 'object'" :lang="part.lang">{{ part.text }}</span><template v-else>{{ part }}</template></template>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Prose } from './practiceAnswers'

const props = defineProps<{ text: Prose }>()

const parts = computed(() => (typeof props.text === 'string' ? [props.text] : props.text))
</script>
