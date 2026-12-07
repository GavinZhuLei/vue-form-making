interface PrimaryPreset {
  key: string
  label: string
  light: string
  dark?: string
}

export const defaultPrimaryKey = 'default'

export const primaryPresets: readonly PrimaryPreset[] = [
  { key: defaultPrimaryKey, label: '石墨', light: 'hsl(240 6% 20%)', dark: 'hsl(0 0% 92%)' },
  { key: 'blue', label: '蓝', light: '#2563eb' },
  { key: 'emerald', label: '翡翠绿', light: '#047857' },
  { key: 'rose', label: '玫瑰', light: '#e11d48' },
  { key: 'violet', label: '紫', light: '#7c3aed' },
  { key: 'orange', label: '橙', light: '#c2410c' },
]
