import { defineComponent, h, ref, type PropType } from 'vue'
import Sheet from '../components/Sheet.vue'

/** Painel lateral (drawer) controlado por código — usado no menu mobile. */
export function useSideBarModal(initialOpen = false) {
  const open = ref(initialOpen)

  const openModal = () => {
    open.value = true
  }
  const closeModal = () => {
    open.value = false
  }

  const Component = defineComponent({
    name: 'FobosUseSideBarModal',
    inheritAttrs: false,
    props: {
      side: { type: String as PropType<'left' | 'right'>, default: 'left' },
      title: { type: String, default: undefined },
    },
    setup(props, { slots, attrs }) {
      return () =>
        h(
          Sheet,
          {
            ...attrs,
            'open': open.value,
            'onUpdate:open': (value: boolean) => {
              open.value = value
            },
            'side': props.side,
            'title': props.title,
          },
          { default: slots.default },
        )
    },
  })

  return { open, openModal, closeModal, Component }
}
