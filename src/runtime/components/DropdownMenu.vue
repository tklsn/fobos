<script setup lang="ts">
import { DropdownMenuRoot } from 'reka-ui'

/** Menu de ações (Reka UI). `modal` bloqueia a página enquanto aberto. */
defineProps<{
  modal?: boolean
}>()

const open = defineModel<boolean>('open')
</script>

<template>
  <DropdownMenuRoot
    v-model:open="open"
    :modal="modal"
  >
    <slot />
  </DropdownMenuRoot>
</template>
