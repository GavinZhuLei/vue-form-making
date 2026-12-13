import { defineAsyncComponent, type Component } from 'vue'
import { Check } from 'lucide-vue-next'
import { defineIcons, type IconOption } from '@form-making/core'
import { iconT } from './icons.locale'

const loadLucide = () => import('./lucide-icons')

type LucideName = keyof Awaited<ReturnType<typeof loadLucide>>

function lucide(name: LucideName, label: string, category?: string): IconOption<Component> {
  return {
    label,
    category,
    component: defineAsyncComponent({
      loader: () => loadLucide().then((icons) => icons[name]),

      // 图标已有文字占位和失败回退，不阻塞画布的整体加载。
      suspensible: false,
    }),
  }
}

const actions = iconT('categories.actions')
const tools = iconT('categories.tools')

export const icons = defineIcons({
  'lucide:check': { label: iconT('labels.check'), component: Check, category: actions },
  'lucide:rocket': lucide('Rocket', iconT('labels.rocket'), actions),
  'lucide:search': lucide('Search', iconT('labels.search'), actions),
  'lucide:plus': lucide('Plus', iconT('labels.plus'), actions),
  'lucide:send': lucide('Send', iconT('labels.send'), actions),
  'lucide:download': lucide('Download', iconT('labels.download'), actions),
  'lucide:upload': lucide('Upload', iconT('labels.upload'), actions),
  'lucide:archive': lucide('Archive', iconT('labels.archive'), actions),
  'lucide:bell': lucide('Bell', iconT('labels.bell'), tools),
  'lucide:bookmark': lucide('Bookmark', iconT('labels.bookmark'), tools),
  'lucide:calendar': lucide('Calendar', iconT('labels.calendar'), tools),
  'lucide:camera': lucide('Camera', iconT('labels.camera'), tools),
  'lucide:clipboard': lucide('Clipboard', iconT('labels.clipboard'), tools),
  'lucide:compass': lucide('Compass', iconT('labels.compass'), tools),
  'lucide:copy': lucide('Copy', iconT('labels.copy'), tools),
  'lucide:eye': lucide('Eye', iconT('labels.eye'), tools),
  'lucide:file-text': lucide('FileText', iconT('labels.file-text'), tools),
  'lucide:flag': lucide('Flag', iconT('labels.flag'), tools),
  'lucide:folder': lucide('Folder', iconT('labels.folder'), tools),
  'lucide:heart': lucide('Heart', iconT('labels.heart'), tools),
  'lucide:house': lucide('House', iconT('labels.house'), tools),
  'lucide:image': lucide('Image', iconT('labels.image'), tools),
  'lucide:link': lucide('Link', iconT('labels.link'), tools),
  'lucide:lock': lucide('Lock', iconT('labels.lock'), tools),
  'lucide:mail': lucide('Mail', iconT('labels.mail'), tools),
  'lucide:map-pin': lucide('MapPin', iconT('labels.map-pin'), tools),
  'lucide:moon': lucide('Moon', iconT('labels.moon'), tools),
  'lucide:orbit': lucide('Orbit', iconT('labels.orbit'), tools),
  'lucide:pencil': lucide('Pencil', iconT('labels.pencil'), tools),
  'lucide:printer': lucide('Printer', iconT('labels.printer'), tools),
  'lucide:settings': lucide('Settings', iconT('labels.settings'), tools),
  'lucide:squirrel': lucide('Squirrel', iconT('labels.squirrel'), tools),
  'lucide:star': lucide('Star', iconT('labels.star'), tools),
  'lucide:sun': lucide('Sun', iconT('labels.sun'), tools),
  'lucide:trash-2': lucide('Trash2', iconT('labels.trash-2'), tools),
  'lucide:user': lucide('User', iconT('labels.user')),
})
