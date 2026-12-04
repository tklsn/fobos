import { defineComponent, h, ref, type PropType } from 'vue'
import PopoverBase from '../components/PopoverBase.vue'
import type { PopoverPlacement } from '../types'

/**
 * Popover controlado por código. O slot `default` é o gatilho e o slot
 * `content` é o conteúdo flutuante.
 */
export function usePopover(_id?: string, placement: PopoverPlacement = 'bottom-end') {
  const open = ref(false)

  const toggle = () => {
    open.value = !open.value
  }
  const show = () => {
    open.value = true
  }
  const hide = () => {
    open.value = false
  }

  const Popover = defineComponent({
    name: 'FobosUsePopover',
    inheritAttrs: false,
    props: {
      placement: { type: String as PropType<PopoverPlacement>, default: placement },
    },
    setup(props, { slots, attrs }) {
      return () =>
        h(
          PopoverBase,
          {
            ...attrs,
            'open': open.value,
            'onUpdate:open': (value: boolean | undefined) => {
              open.value = !!value
            },
            'placement': props.placement,
          },
          { default: slots.default, content: slots.content },
        )
    },
  })

  return { open, toggle, show, hide, Popover }
}
