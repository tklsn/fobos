import { computed } from 'vue'

/** Texto de copyright do rodapé: `2023 - <ano atual>` (ou só `2023`). */
export function useFooterDate(startYear = 2023) {
  return computed(() => {
    const year = new Date().getFullYear()
    return year > startYear ? `${startYear} - ${year}` : `${year}`
  })
}
