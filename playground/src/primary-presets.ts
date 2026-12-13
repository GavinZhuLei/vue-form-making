import type { UiPrimary, UiPrimaryTheme } from '@form-making/ui/provider'

interface PrimaryPreset extends UiPrimaryTheme {
  key: string
  label: string
  title: string
  dark: UiPrimary
}

export const defaultPrimaryKey = 'blue'

const neutralLightColor = 'hsl(240 6% 20%)'
const blue: UiPrimary = { primary: '#1677ff', primaryForeground: 'color(srgb 1 1 1 / 0.847059)' }

// 使用默认文字色作为主色，让 Provider 在各个主题作用域同步焦点描边。
const neutralPrimary: UiPrimaryTheme = {
  light: { primary: 'var(--foreground)', primaryForeground: 'var(--primary-foreground-default)' },
  dark: { primary: 'var(--foreground)', primaryForeground: neutralLightColor },
}

// Amber、Sky、Violet、Lime 和 Rose 沿用 shadcn Create 的明暗主色及前景色。
// https://github.com/shadcn-ui/ui/blob/main/apps/v4/registry/themes.ts
export const primaryPresets: readonly PrimaryPreset[] = [
  {
    key: 'neutral',
    label: '中性灰',
    title: 'Neutral',
    // 色点和 Element Plus 色阶使用 UI 默认明暗文字色。
    light: { primary: neutralLightColor },
    dark: { primary: 'hsl(0 0% 92%)' },
  },
  {
    key: 'blue',
    label: '蓝',
    title: 'Blue',
    light: blue,
    dark: blue,
  },
  {
    key: 'amber',
    label: '琥珀',
    title: 'Amber',
    light: { primary: 'oklch(0.555 0.163 48.998)', primaryForeground: 'oklch(0.987 0.022 95.277)' },
    dark: { primary: 'oklch(0.473 0.137 46.201)', primaryForeground: 'oklch(0.987 0.022 95.277)' },
  },
  {
    key: 'sky',
    label: '天蓝',
    title: 'Sky',
    light: { primary: 'oklch(0.5 0.134 242.749)', primaryForeground: 'oklch(0.977 0.013 236.62)' },
    dark: { primary: 'oklch(0.443 0.11 240.79)', primaryForeground: 'oklch(0.977 0.013 236.62)' },
  },
  {
    key: 'violet',
    label: '紫罗兰',
    title: 'Violet',
    light: {
      primary: 'oklch(0.491 0.27 292.581)',
      primaryForeground: 'oklch(0.969 0.016 293.756)',
    },
    dark: {
      primary: 'oklch(0.432 0.232 292.759)',
      primaryForeground: 'oklch(0.969 0.016 293.756)',
    },
  },
  {
    key: 'lime',
    label: '青柠',
    title: 'Lime',
    light: {
      primary: 'oklch(0.841 0.238 128.85)',
      primaryForeground: 'oklch(0.405 0.101 131.063)',
    },
    dark: { primary: 'oklch(0.768 0.233 130.85)', primaryForeground: 'oklch(0.405 0.101 131.063)' },
  },
  {
    key: 'rose',
    label: '玫瑰',
    title: 'Rose',
    light: { primary: 'oklch(0.514 0.222 16.935)', primaryForeground: 'oklch(0.969 0.015 12.422)' },
    dark: { primary: 'oklch(0.455 0.188 13.697)', primaryForeground: 'oklch(0.969 0.015 12.422)' },
  },
]

export function resolvePrimaryPreset(key: string): UiPrimaryTheme | undefined {
  return key === 'neutral' ? neutralPrimary : primaryPresets.find((preset) => preset.key === key)
}
