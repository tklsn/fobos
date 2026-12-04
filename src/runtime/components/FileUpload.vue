<script setup lang="ts">
import { computed, ref, useId } from 'vue'
import { useFobosLocale } from '../composables/useFobosLocale'
import Button from './Button.vue'
import CardBase from './CardBase.vue'
import Icon from './Icon.vue'

/**
 * Upload de arquivos com arrastar-e-soltar.
 * `accept` aceita o formato do moon (`{ 'image/*': ['.png'] }`) ou uma string
 * no formato do atributo HTML `accept`.
 */
const props = withDefaults(defineProps<{
  maxFiles?: number
  accept?: Record<string, string[]> | string
  disabled?: boolean
  name?: string
}>(), {
  maxFiles: 1,
})

const emit = defineEmits<{
  /** Compatível com o moon: `@on-file-change`. */
  onFileChange: [files: File[]]
  reject: [files: File[]]
}>()

const files = defineModel<File[]>({ default: () => [] })

const { t } = useFobosLocale()
const inputId = useId()
const input = ref<HTMLInputElement>()
const dragging = ref(false)

const acceptList = computed<string[]>(() => {
  if (!props.accept) return []
  if (typeof props.accept === 'string') {
    return props.accept.split(',').map(s => s.trim()).filter(Boolean)
  }
  return Object.entries(props.accept).flatMap(([mime, exts]) => [mime, ...exts])
})

const acceptAttr = computed(() => acceptList.value.join(',') || undefined)

function isAccepted(file: File) {
  if (!acceptList.value.length) return true
  const name = file.name.toLowerCase()
  return acceptList.value.some((rule) => {
    const r = rule.toLowerCase()
    if (r.startsWith('.')) return name.endsWith(r)
    if (r.endsWith('/*')) return file.type.startsWith(r.slice(0, -1))
    return file.type === r
  })
}

function addFiles(list: FileList | File[] | null | undefined) {
  if (!list || props.disabled) return
  const incoming = Array.from(list)
  const accepted = incoming.filter(isAccepted)
  const rejected = incoming.filter(f => !isAccepted(f))

  const pool = props.maxFiles === 1 ? accepted : [...files.value, ...accepted]
  const next = pool.length ? pool.slice(0, props.maxFiles) : files.value
  const overflow = pool.slice(props.maxFiles)

  if (rejected.length || overflow.length) emit('reject', [...rejected, ...overflow])
  if (!accepted.length) return

  files.value = next
  emit('onFileChange', next)
}

function removeFile(file: File) {
  files.value = files.value.filter(f => f !== file)
  emit('onFileChange', files.value)
}

function onChange(event: Event) {
  const target = event.target as HTMLInputElement
  addFiles(target.files)
  target.value = ''
}

function onDrop(event: DragEvent) {
  dragging.value = false
  addFiles(event.dataTransfer?.files)
}

function openPicker() {
  input.value?.click()
}

function fileIcon(file: File) {
  const sub = file.type.split('/')[1]
  return sub ? `bxs:file-${sub}` : 'mdi:file'
}
</script>

<template>
  <div
    class="w-full rounded-md border border-dashed border-primary/70 p-3 transition-all hover:bg-primary/10"
    :class="{
      'border-2 bg-primary/40': dragging,
      'pointer-events-none opacity-50': disabled,
    }"
    :data-dragging="dragging ? '' : undefined"
    :data-disabled="disabled ? '' : undefined"
    @dragover.prevent="dragging = true"
    @dragenter.prevent="dragging = true"
    @dragleave.prevent="dragging = false"
    @drop.prevent="onDrop"
  >
    <div class="flex h-full flex-col items-center justify-center gap-2 text-center">
      <input
        :id="inputId"
        ref="input"
        type="file"
        class="sr-only"
        tabindex="-1"
        :name="name"
        :accept="acceptAttr"
        :multiple="maxFiles > 1"
        :disabled="disabled"
        @change="onChange"
      />

      <div
        v-if="!files.length"
        class="flex flex-col"
      >
        <span class="text-center font-serif text-lg">{{ t('dropHere') }}</span>
        <span class="text-center">{{ t('or') }}</span>
      </div>

      <ul
        v-else
        class="flex flex-wrap justify-center gap-3"
      >
        <li
          v-for="file in files"
          :key="`${file.name}-${file.size}-${file.lastModified}`"
        >
          <CardBase class="relative aspect-square w-28 flex-col p-2 underline decoration-primary">
            <button
              type="button"
              class="absolute top-1 right-1 rounded p-0.5 hover:text-red-600"
              :aria-label="`${t('delete')} ${file.name}`"
              @click="removeFile(file)"
            >
              <Icon icon="mdi:close" />
            </button>
            <div class="flex flex-1 items-center justify-center">
              <Icon
                :icon="fileIcon(file)"
                class="text-4xl"
              />
            </div>
            <div class="truncate text-sm">
              {{ file.name }}
            </div>
          </CardBase>
        </li>
      </ul>

      <Button
        :disabled="disabled"
        :aria-controls="inputId"
        @click="openPicker"
      >
        {{ t('addFile') }}
      </Button>
    </div>
  </div>
</template>
