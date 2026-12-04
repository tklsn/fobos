<script setup lang="ts">
import Modal from './Modal.vue'

/**
 * API de compatibilidade com o moon: `:is-open` + `@close`.
 * Para código novo prefira `<Modal v-model:open>`.
 */
defineProps<{
  isOpen: boolean
  title?: string
}>()

const emit = defineEmits<{ close: [value: false] }>()

function onUpdate(value: boolean) {
  if (!value) emit('close', false)
}
</script>

<template>
  <Modal
    :open="isOpen"
    :title="title"
    @update:open="onUpdate"
  >
    <slot />
  </Modal>
</template>
