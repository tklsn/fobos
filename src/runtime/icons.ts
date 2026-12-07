import { defineComponent, h, type FunctionalComponent, type SVGAttributes } from 'vue'

/**
 * Ícones essenciais embutidos como SVG (traço estilo Lucide). Não dependem
 * da API do Iconify, então aparecem já no SSR, sem atraso nem flash.
 */
type IconNode = [tag: string, attrs: Record<string, string | number>][]

function createIcon(name: string, nodes: IconNode): FunctionalComponent<SVGAttributes> {
  const icon: FunctionalComponent<SVGAttributes> = (_, { attrs }) =>
    h(
      'svg',
      {
        'xmlns': 'http://www.w3.org/2000/svg',
        'width': '1em',
        'height': '1em',
        'viewBox': '0 0 24 24',
        'fill': 'none',
        'stroke': 'currentColor',
        'stroke-width': 2,
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
        'aria-hidden': 'true',
        ...attrs,
      },
      nodes.map(([tag, a]) => h(tag, a)),
    )
  icon.displayName = `FobosIcon${name}`
  return icon
}

export const IconClose = createIcon('Close', [
  ['path', { d: 'M18 6 6 18' }],
  ['path', { d: 'm6 6 12 12' }],
])

export const IconCheck = createIcon('Check', [['path', { d: 'M20 6 9 17l-5-5' }]])

export const IconChevronDown = createIcon('ChevronDown', [['path', { d: 'm6 9 6 6 6-6' }]])

export const IconChevronRight = createIcon('ChevronRight', [['path', { d: 'm9 18 6-6-6-6' }]])

export const IconUpload = createIcon('Upload', [
  ['path', { d: 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4' }],
  ['path', { d: 'm17 8-5-5-5 5' }],
  ['path', { d: 'M12 3v12' }],
])

export const IconFile = createIcon('File', [
  ['path', { d: 'M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z' }],
  ['path', { d: 'M14 2v4a2 2 0 0 0 2 2h4' }],
])

export const IconImage = createIcon('Image', [
  ['rect', { width: 18, height: 18, x: 3, y: 3, rx: 2 }],
  ['circle', { cx: 9, cy: 9, r: 2 }],
  ['path', { d: 'm21 15-3.09-3.09a2 2 0 0 0-2.82 0L6 21' }],
])

export const IconSun = createIcon('Sun', [
  ['circle', { cx: 12, cy: 12, r: 4 }],
  ['path', { d: 'M12 2v2M12 20v2m-7.07-2.93 1.41-1.41m11.32-11.32 1.41-1.41M2 12h2m16 0h2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41' }],
])

export const IconMoon = createIcon('Moon', [['path', { d: 'M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z' }]])

export const IconMonitor = createIcon('Monitor', [
  ['rect', { width: 20, height: 14, x: 2, y: 3, rx: 2 }],
  ['path', { d: 'M8 21h8m-4-4v4' }],
])

export const IconInfo = createIcon('Info', [
  ['circle', { cx: 12, cy: 12, r: 10 }],
  ['path', { d: 'M12 16v-4m0-4h.01' }],
])

export const IconAlert = createIcon('Alert', [
  ['path', { d: 'm21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3' }],
  ['path', { d: 'M12 9v4m0 4h.01' }],
])

export const IconClock = createIcon('Clock', [
  ['circle', { cx: 12, cy: 12, r: 10 }],
  ['path', { d: 'M12 6v6l4 2' }],
])

/** Spinner animado. */
export const IconSpinner = defineComponent({
  name: 'FobosIconSpinner',
  setup(_, { attrs }) {
    return () =>
      h(
        'svg',
        {
          'xmlns': 'http://www.w3.org/2000/svg',
          'width': '1em',
          'height': '1em',
          'viewBox': '0 0 24 24',
          'fill': 'none',
          'aria-hidden': 'true',
          ...attrs,
          'class': ['animate-spin', attrs.class],
        },
        [
          h('circle', { 'cx': 12, 'cy': 12, 'r': 9, 'stroke': 'currentColor', 'stroke-width': 3, 'opacity': 0.2 }),
          h('path', { 'd': 'M21 12a9 9 0 0 0-9-9', 'stroke': 'currentColor', 'stroke-width': 3, 'stroke-linecap': 'round' }),
        ],
      )
  },
})
