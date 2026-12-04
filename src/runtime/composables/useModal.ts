import { defineComponent, h, ref, type PropType } from 'vue'
import Modal from '../components/Modal.vue'

/**
 * Cria um modal controlado por código.
 *
 * ```vue
 * const { Component: MyModal, openModal, closeModal } = useModal()
 * <MyModal title="Título">conteúdo</MyModal>
 * ```
 */
export function useModal(initialOpen = false) {
  const open = ref(initialOpen)

  const openModal = () => {
    open.value = true
  }
  const closeModal = () => {
    open.value = false
  }
  const toggleModal = () => {
    open.value = !open.value
  }

  const Component = defineComponent({
    name: 'FobosUseModal',
    inheritAttrs: false,
    props: {
      title: { type: String, required: true },
      description: { type: String, default: undefined },
      size: { type: String as PropType<'sm' | 'md' | 'lg' | 'xl' | 'full'>, default: 'md' },
    },
    setup(props, { slots, attrs }) {
      return () =>
        h(
          Modal,
          {
            ...attrs,
            'open': open.value,
            'onUpdate:open': (value: boolean) => {
              open.value = value
            },
            'title': props.title,
            'description': props.description,
            'size': props.size,
          },
          { default: slots.default, footer: slots.footer },
        )
    },
  })

  return { open, openModal, closeModal, toggleModal, Component }
}
