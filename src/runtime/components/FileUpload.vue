<script setup lang="ts">
import { computed, ref, useId } from 'vue'
import { cn } from '../composables/cn'
import { useFobosLocale } from '../composables/useFobosLocale'
import { IconClose, IconFile, IconImage, IconUpload } from '../icons'
import { focusRing } from '../variants'
import Button from './Button.vue'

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
  /** Texto auxiliar abaixo do título (ex.: "PNG ou JPG até 5 MB"). */
  hint?: string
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
const dragDepth = ref(0)
const dragging = computed(() => dragDepth.value > 0)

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
  dragDepth.value = 0
  addFiles(event.dataTransfer?.files)
}

function openPicker() {
  input.value?.click()
}

function formatSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`
  const units = ['KB', 'MB', 'GB']
  let value = bytes / 1024
  let unit = 0
  while (value >= 1024 && unit < units.length - 1) {
    value /= 1024
    unit++
  }
  return `${value.toFixed(value < 10 ? 1 : 0)} ${units[unit]}`
}

function extension(file: File) {
  return file.name.includes('.') ? file.name.split('.').pop()!.toUpperCase() : ''
}
</script>

<template>
  <div class="flex w-full flex-col gap-3">
    <div
      :class="cn(
        'group relative flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed border-border-strong bg-surface-muted/60 px-6 py-8 text-center transition-colors',
        'hover:border-primary/50 hover:bg-primary-soft/40',
        dragging && 'border-primary bg-primary-soft',
        disabled && 'pointer-events-none opacity-50',
      )"
      :data-dragging="dragging ? '' : undefined"
      :data-disabled="disabled ? '' : undefined"
      @dragenter.prevent="dragDepth++"
      @dragover.prevent
      @dragleave.prevent="dragDepth = Math.max(0, dragDepth - 1)"
      @drop.prevent="onDrop"
    >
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
        class="flex size-12 items-center justify-center rounded-full bg-surface text-primary shadow-xs ring-1 ring-border transition-transform duration-200 group-hover:-translate-y-0.5"
        :class="{ '-translate-y-0.5 scale-110': dragging }"
      >
        <IconUpload class="size-5" />
      </div>

      <div class="flex flex-col gap-1">
        <span class="text-sm font-medium text-foreground">{{ t('dropHere') }}</span>
        <span
          v-if="hint"
          class="text-xs text-muted"
        >{{ hint }}</span>
      </div>

      <div class="flex w-full max-w-48 items-center gap-3 text-xs text-muted">
        <span class="h-px flex-1 bg-border-strong" />
        {{ t('or') }}
        <span class="h-px flex-1 bg-border-strong" />
      </div>

      <Button
        size="sm"
        variant="outlined"
        :disabled="disabled"
        :aria-controls="inputId"
        @click="openPicker"
      >
        {{ t('addFile') }}
      </Button>
    </div>

    <TransitionGroup
      v-if="files.length"
      tag="ul"
      class="flex flex-col gap-2"
      enter-from-class="opacity-0 -translate-y-1"
      enter-active-class="transition duration-200"
      leave-to-class="opacity-0"
      leave-active-class="transition duration-150"
    >
      <li
        v-for="file in files"
        :key="`${file.name}-${file.size}-${file.lastModified}`"
        class="flex items-center gap-3 rounded-lg border border-border bg-surface p-2.5 pr-3 shadow-xs"
      >
        <div class="relative flex size-10 shrink-0 items-center justify-center rounded-md bg-primary-soft text-primary">
          <IconImage
            v-if="file.type.startsWith('image/')"
            class="size-5"
          />
          <IconFile
            v-else
            class="size-5"
          />
        </div>
        <div class="flex min-w-0 flex-1 flex-col">
          <span class="truncate text-sm font-medium">{{ file.name }}</span>
          <span class="text-xs text-muted">
            <template v-if="extension(file)">{{ extension(file) }} · </template>{{ formatSize(file.size) }}
          </span>
        </div>
        <button
          type="button"
          :class="cn('inline-flex size-8 items-center justify-center rounded-md text-muted transition-colors hover:bg-danger-soft hover:text-danger', focusRing)"
          :aria-label="`${t('delete')} ${file.name}`"
          @click="removeFile(file)"
        >
          <IconClose class="size-4" />
        </button>
      </li>
    </TransitionGroup>
  </div>
</template>
