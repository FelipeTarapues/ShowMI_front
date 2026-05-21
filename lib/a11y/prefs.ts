export type FontScale = 'normal' | 'large' | 'xlarge'

const FONT_KEY = 'showmi_a11y_font'
const CONTRAST_KEY = 'showmi_a11y_contrast'

export function getA11yPrefs() {
  if (typeof window === 'undefined') {
    return { fontScale: 'normal' as FontScale, highContrast: false }
  }
  const font = (localStorage.getItem(FONT_KEY) as FontScale) || 'normal'
  const highContrast = localStorage.getItem(CONTRAST_KEY) === 'true'
  return {
    fontScale: ['normal', 'large', 'xlarge'].includes(font) ? font : 'normal',
    highContrast,
  }
}

export function applyA11yPrefs(fontScale: FontScale, highContrast: boolean) {
  const html = document.documentElement
  html.dataset.a11yFont = fontScale
  html.dataset.a11yContrast = highContrast ? 'true' : 'false'
}

export function saveFontScale(scale: FontScale) {
  localStorage.setItem(FONT_KEY, scale)
  applyA11yPrefs(scale, localStorage.getItem(CONTRAST_KEY) === 'true')
}

export function saveHighContrast(enabled: boolean) {
  localStorage.setItem(CONTRAST_KEY, enabled ? 'true' : 'false')
  const font = (localStorage.getItem(FONT_KEY) as FontScale) || 'normal'
  applyA11yPrefs(font, enabled)
}
