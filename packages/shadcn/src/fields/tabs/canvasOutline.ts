interface OutlineRect {
  left: number
  top: number
  right: number
  bottom: number
  corners: [number, number, number, number]
}

type Corner = [x: number, y: number, radius: number]

function transpose(rect: OutlineRect): OutlineRect {
  const [topLeft, topRight, bottomRight, bottomLeft] = rect.corners

  return {
    left: rect.top,
    top: rect.left,
    right: rect.bottom,
    bottom: rect.right,
    corners: [topLeft, bottomLeft, bottomRight, topRight],
  }
}

function distance(a: Corner, b: Corner): number {
  return Math.hypot(b[0] - a[0], b[1] - a[1])
}

export function connectTabOutline(
  title: OutlineRect,
  content: OutlineRect,
  vertical: boolean,
): string | undefined {
  const tab = vertical ? transpose(title) : title
  const body = vertical ? transpose(content) : content
  const gap = body.top - tab.bottom
  if (gap <= 0 || tab.right - tab.left < 1 || body.right - body.left < 1) return

  // 标题较长、滚动裁剪或纵向位置较低时，接缝仍落在正文的可见边上。
  const jointWidth = Math.min(6, tab.right - tab.left, body.right - body.left)
  const left = Math.max(body.left, Math.min(tab.left, body.right - jointWidth))
  const right = Math.min(body.right, Math.max(tab.right, left + jointWidth))
  const radius = Math.min(6, gap / 2)
  const nearTitle = tab.bottom + gap / 3
  const nearBody = body.top - gap / 3
  const corners: Corner[] = [
    [body.left, body.top, body.corners[0]],
    [left, body.top, radius],
    ...(left === tab.left
      ? []
      : ([
          [left, nearBody, radius],
          [tab.left, nearTitle, radius],
        ] satisfies Corner[])),
    [tab.left, tab.top, tab.corners[0]],
    [tab.right, tab.top, tab.corners[1]],
    ...(right === tab.right
      ? []
      : ([
          [tab.right, nearTitle, radius],
          [right, nearBody, radius],
        ] satisfies Corner[])),
    [right, body.top, radius],
    [body.right, body.top, body.corners[1]],
    [body.right, body.bottom, body.corners[2]],
    [body.left, body.bottom, body.corners[3]],
  ]
  const points = corners.filter(
    (point, i) => distance(point, corners[(i + corners.length - 1) % corners.length]!) > 0,
  )

  const coordinates = (x: number, y: number) => {
    const point = vertical ? [y, x] : [x, y]

    return point.map((value) => Number(value.toFixed(2))).join(' ')
  }

  const commands = points.map((point, i) => {
    const [x, y, maxRadius] = point
    const previous = points[(i + points.length - 1) % points.length]!
    const next = points[(i + 1) % points.length]!
    const radius = Math.min(maxRadius, distance(previous, point) / 2, distance(next, point) / 2)

    const toward = (other: Corner) => {
      const scale = radius / distance(other, point)

      return coordinates(x + (other[0] - x) * scale, y + (other[1] - y) * scale)
    }

    const start = `${i === 0 ? 'M' : 'L'}${toward(previous)}`

    return radius > 0 ? `${start}Q${coordinates(x, y)} ${toward(next)}` : start
  })

  return `${commands.join('')}Z`
}

function cornerRadius(value: string, width: number, height: number): number {
  const [x, y = x] = value.split(' ')

  const pixels = (length: string | undefined, dimension: number) => {
    const number = Number.parseFloat(length ?? '')

    return Number.isFinite(number)
      ? length?.endsWith('%')
        ? (number * dimension) / 100
        : number
      : 0
  }

  return Math.min(pixels(x, width), pixels(y, height))
}

function readRect(element: HTMLElement, origin: DOMRect): OutlineRect {
  const { left, top, right, bottom, width, height } = element.getBoundingClientRect()
  const style = getComputedStyle(element)

  return {
    left: left - origin.left,
    top: top - origin.top,
    right: right - origin.left,
    bottom: bottom - origin.top,
    corners: [
      cornerRadius(style.borderTopLeftRadius, width, height),
      cornerRadius(style.borderTopRightRadius, width, height),
      cornerRadius(style.borderBottomRightRadius, width, height),
      cornerRadius(style.borderBottomLeftRadius, width, height),
    ],
  }
}

export function measureTabOutline(
  root: HTMLElement,
  viewport: HTMLElement,
  trigger: HTMLElement,
  pane: HTMLElement,
  vertical: boolean,
) {
  const origin = root.getBoundingClientRect()
  const clip = viewport.getBoundingClientRect()
  const title = readRect(trigger, origin)
  const content = readRect(pane, origin)
  const clipLeft = clip.left - origin.left
  const clipRight = clip.right - origin.left
  if (!vertical && title.left < clipLeft) {
    title.left = clipLeft
    title.corners[0] = title.corners[3] = 0
  }
  if (!vertical && title.right > clipRight) {
    title.right = clipRight
    title.corners[1] = title.corners[2] = 0
  }
  if (title.bottom <= title.top || content.bottom <= content.top) return

  const path = connectTabOutline(title, content, vertical)
  if (path) return { path, viewBox: `0 0 ${origin.width} ${origin.height}` }
}
