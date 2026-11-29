<template>
  <Icon name="fluent:bot-sparkle-24-regular" :class="props.class" />
</template>

<script setup lang="ts">
import type { HTMLAttributes } from 'vue'

const props = defineProps<{ class?: HTMLAttributes['class'] }>()
</script>
