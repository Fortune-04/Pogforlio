// Every picture on the site is drawn here, one art pixel at a time.
// Light comes from the left, so right-hand sides are darker.
type Ctx = CanvasRenderingContext2D

const ink = '#231a2e'
const gold = '#f7b92e'
const goldDark = '#c97f1a'
const coral = '#e8503a'
const coralDark = '#b03330'
const paper = '#fff3d1'

function box(g: Ctx, color: string, x: number, y: number, w: number, h: number) {
  g.fillStyle = color
  g.fillRect(Math.round(x), Math.round(y), w, h)
}

/** A box with a one-pixel ink outline. */
function block(g: Ctx, color: string, x: number, y: number, w: number, h: number) {
  box(g, ink, x, y, w, h)
  box(g, color, x + 1, y + 1, w - 2, h - 2)
}

/** A gable that widens by `slope` pixels on each side per row. */
function gable(g: Ctx, light: string, dark: string, cx: number, top: number, rows: number, slope: number) {
  for (let i = 0; i < rows; i++) {
    const half = Math.round(2 + i * slope)
    // As wide as each step, so the outline has no gaps on shallow roofs
    const edge = Math.ceil(slope)
    box(g, ink, cx - half - edge, top + i, (half + edge) * 2, 1)
    box(g, light, cx - half, top + i, half, 1)
    box(g, dark, cx, top + i, half, 1)
  }
}

export function drawCoin(g: Ctx, x: number, y: number, t = 0) {
  const w = [8, 6, 2, 6][Math.floor(t / 9) % 4]
  const left = Math.round(x) - w / 2
  box(g, ink, left - 1, y - 4, w + 2, 8)
  box(g, ink, left, y - 5, w, 10)
  box(g, gold, left, y - 4, w, 8)
  if (w > 2) {
    box(g, goldDark, left + w - 2, y - 3, 2, 7)
    box(g, paper, left + 1, y - 3, 1, 4)
  }
}

function bank(g: Ctx, x: number, y: number) {
  block(g, '#8d8aa0', x, y - 5, 84, 5)
  block(g, '#b9b5c6', x + 4, y - 9, 76, 5)
  box(g, '#5a5672', x + 8, y - 42, 68, 33)
  for (let i = 0; i < 5; i++) {
    const cx = x + 8 + i * 15
    if (i === 2) continue
    block(g, '#f4ead2', cx, y - 42, 9, 34)
    box(g, '#cbbda6', cx + 5, y - 41, 3, 32)
    block(g, '#f4ead2', cx - 1, y - 43, 11, 4)
  }
  block(g, '#8a4b32', x + 35, y - 33, 14, 25)
  box(g, '#6a3528', x + 42, y - 32, 6, 23)
  box(g, gold, x + 39, y - 21, 2, 3)
  block(g, '#f4ead2', x + 3, y - 49, 78, 7)
  box(g, '#cbbda6', x + 4, y - 44, 76, 1)
  gable(g, '#f4ead2', '#d9ccb4', x + 42, y - 69, 20, 1.95)
  // Rising bars: NextLife tracks money
  for (let i = 0; i < 3; i++) box(g, '#3c7a6a', x + 36 + i * 5, y - 53 - i * 3, 3, 3 + i * 3)
}

function market(g: Ctx, x: number, y: number) {
  box(g, '#4b2f3a', x + 8, y - 42, 68, 42)
  block(g, '#8a4b32', x + 6, y - 46, 5, 46)
  block(g, '#6a3528', x + 73, y - 46, 5, 46)
  // Goods on the shelf
  for (let i = 0; i < 5; i++) {
    const c = [coral, gold, '#58a646', '#3f8fb0', paper][i]
    block(g, c, x + 14 + i * 12, y - 29, 9, 9)
    box(g, ink, x + 17 + i * 12, y - 31, 3, 2)
  }
  block(g, '#b8683c', x + 3, y - 20, 78, 20)
  box(g, '#d98d4f', x + 4, y - 19, 76, 3)
  for (let i = 1; i < 6; i++) box(g, '#8a4b32', x + 3 + i * 13, y - 16, 1, 15)
  // A sign of linked rings: Affly manages links
  box(g, ink, x + 26, y - 71, 32, 12)
  box(g, paper, x + 27, y - 70, 30, 10)
  for (const [dx, c] of [[0, '#23607d'], [9, coral]] as const) {
    box(g, c, x + 32 + dx, y - 69, 11, 8)
    box(g, paper, x + 34 + dx, y - 67, 7, 4)
  }
  box(g, '#23607d', x + 41, y - 69, 2, 5)
  box(g, ink, x + 32, y - 59, 2, 5)
  box(g, ink, x + 50, y - 59, 2, 5)
  // Awning
  box(g, ink, x, y - 54, 84, 14)
  for (let i = 0; i < 8; i++) {
    const red = i % 2 === 0
    box(g, red ? coral : paper, x + 2 + i * 10, y - 53, 10, 13)
    box(g, red ? coralDark : '#dccfae', x + 2 + i * 10, y - 43, 10, 3)
    box(g, ink, x + 2 + i * 10, y - 40, 10, 1)
    box(g, red ? coralDark : '#dccfae', x + 4 + i * 10, y - 40, 6, 2)
  }
}

function robotShop(g: Ctx, x: number, y: number, near: boolean, t: number) {
  // Workshop
  block(g, '#4f86a0', x + 4, y - 32, 76, 32)
  box(g, '#386a86', x + 58, y - 31, 21, 30)
  for (let row = 0; row < 4; row++) {
    for (let i = 0; i < 6; i++) box(g, '#386a86', x + 7 + i * 12 + (row % 2) * 5, y - 27 + row * 7, 5, 1)
  }
  block(g, ink, x + 30, y - 24, 24, 24)
  for (let i = 0; i < 5; i++) box(g, i % 2 ? '#c4c9d4' : '#9aa1b5', x + 32, y - 22 + i * 4, 20, 3)
  // Head
  box(g, ink, x + 41, y - 78, 2, 9)
  block(g, near && Math.floor(t / 14) % 2 ? gold : coral, x + 39, y - 81, 6, 6)
  block(g, '#9aa1b5', x + 11, y - 58, 6, 14)
  block(g, '#737a94', x + 67, y - 58, 6, 14)
  block(g, '#d5d9e0', x + 16, y - 70, 52, 38)
  box(g, '#9aa1b5', x + 60, y - 69, 7, 36)
  box(g, '#ffffff', x + 18, y - 68, 40, 2)
  block(g, '#2c3350', x + 21, y - 64, 38, 17)
  const blink = t % 190 > 182
  for (const dx of [0, 17]) box(g, near ? gold : '#7fe0d0', x + 27 + dx, blink ? y - 56 : y - 60, 8, blink ? 2 : 8)
  for (let i = 0; i < 5; i++) box(g, ink, x + 28 + i * 5, y - 42, 3, near ? 5 : 3)
}

function litWindow(g: Ctx, x: number, y: number, lit: boolean) {
  block(g, lit ? '#ffd75e' : '#39546b', x, y, 14, 14)
  box(g, lit ? '#fff0a8' : '#5b8096', x + 2, y + 2, 4, 4)
  box(g, ink, x + 6, y, 1, 14)
  box(g, ink, x, y + 6, 14, 1)
}

function smartHome(g: Ctx, x: number, y: number, near: boolean) {
  block(g, '#8a4b32', x + 60, y - 74, 9, 22)
  block(g, '#f2d9a4', x + 8, y - 40, 68, 40)
  box(g, '#d0ae78', x + 58, y - 39, 17, 38)
  gable(g, '#3c7a6a', '#29594f', x + 42, y - 72, 33, 1.25)
  for (let i = 1; i < 4; i++) box(g, '#21483f', x + 42 - i * 9, y - 72 + i * 8, i * 18, 1)
  litWindow(g, x + 35, y - 58, near)
  litWindow(g, x + 14, y - 29, near)
  litWindow(g, x + 56, y - 29, near)
  block(g, coral, x + 35, y - 27, 14, 27)
  box(g, coralDark, x + 43, y - 26, 5, 25)
  box(g, gold, x + 45, y - 14, 2, 2)
  block(g, near ? '#ffd75e' : '#8d8aa0', x + 39, y - 35, 6, 6)
}

/** Used for any project that has no building of its own yet. */
function cottage(g: Ctx, x: number, y: number, near: boolean) {
  block(g, '#e9dcc0', x + 10, y - 36, 64, 36)
  box(g, '#c4b28f', x + 56, y - 35, 17, 34)
  gable(g, coral, coralDark, x + 42, y - 62, 27, 1.45)
  litWindow(g, x + 17, y - 27, near)
  litWindow(g, x + 53, y - 27, near)
  block(g, '#8a4b32', x + 36, y - 25, 13, 25)
}

function arcade(g: Ctx, x: number, y: number, near: boolean, t: number) {
  block(g, '#5b3f8c', x, y - 44, 26, 44)
  box(g, '#40296b', x + 20, y - 43, 5, 42)
  block(g, gold, x + 2, y - 42, 22, 8)
  box(g, coral, x + 5, y - 39, 3, 2)
  box(g, coral, x + 11, y - 39, 3, 2)
  box(g, coral, x + 17, y - 39, 3, 2)
  block(g, '#1d2a3f', x + 3, y - 32, 19, 14)
  box(g, '#7fe0d0', x + 6, y - 28, 2, 3)
  box(g, '#7fe0d0', x + 16, y - 28, 2, 3)
  box(g, '#7fe0d0', x + 8, y - 23, near && Math.floor(t / 10) % 2 ? 6 : 8, 1)
  block(g, '#c4c9d4', x - 2, y - 17, 28, 6)
  box(g, coral, x + 3, y - 20, 3, 4)
  box(g, coral, x + 14, y - 15, 2, 2)
  box(g, gold, x + 18, y - 15, 2, 2)
}

function mailbox(g: Ctx, x: number, y: number, near: boolean) {
  block(g, '#8a4b32', x + 7, y - 20, 5, 20)
  block(g, coral, x, y - 34, 20, 15)
  box(g, coralDark, x + 1, y - 23, 18, 3)
  box(g, '#ff8a6b', x + 2, y - 33, 14, 2)
  box(g, ink, x + 4, y - 28, 8, 2)
  box(g, ink, x + 17, near ? y - 42 : y - 31, 2, 10)
  block(g, gold, x + 17, near ? y - 43 : y - 31, 7, 5)
}

export function drawPlace(g: Ctx, id: string, x: number, y: number, near = false, t = 0) {
  // Shadow on the grass
  g.fillStyle = 'rgba(35,26,46,.25)'
  g.fillRect(x + 2, y, id === 'ask' || id === 'mailbox' ? 26 : 92, 3)
  switch (id) {
    case 'nextlife': return bank(g, x, y)
    case 'affly': return market(g, x, y)
    case 'sbot': return robotShop(g, x, y, near, t)
    case 'lumi': return smartHome(g, x, y, near)
    case 'ask': return arcade(g, x, y, near, t)
    case 'mailbox': return mailbox(g, x, y, near)
    default: return cottage(g, x, y, near)
  }
}

const torso = [
  '...HHHHHH...',
  '..HHHHHHHH..',
  '..HHHHHHHHH.',
  '..HHSSSSSS..',
  '..HSSESSES..',
  '..SSSESSES..',
  '..SSSSSSSS..',
  '...SSSSSS...',
  '..CCCCCCDD..',
  '.CCCCCCCCDD.',
  '.CCCWWWCCDD.',
  '.CCCCCCCCDD.',
  '.SCCCCCCCDS.',
  '..CCCCCCDD..',
  '..PPPPPPPP..'
]
const legs = {
  stand: ['..PPP..PPP..', '..PPP..PPP..', '..PPP..PPP..', '..BBB..BBB..', '..BBBB.BBBB.'],
  stride: ['..PPPP.PPP..', '.PPP....PPP.', '.PPP.....PP.', '.BBB.....BBB', '.BB......BB.'],
  pass: ['...PPPPPP...', '...PPPPPP...', '....PPPP....', '....BBBB....', '....BBBBB...']
}
const colors: Record<string, string> = {
  H: '#2d1f2b', S: '#c98a5e', E: ink, C: coral, D: coralDark, W: gold, P: '#35507a', B: paper
}

export type Pose = keyof typeof legs

/** x is the middle of the character, y is where the feet touch. */
export function drawPlayer(g: Ctx, x: number, y: number, facing: 1 | -1 = 1, pose: Pose = 'stand') {
  const rows = [...torso, ...legs[pose]]
  const paint = (dx: number, dy: number, outline: boolean) => {
    rows.forEach((row, ry) => {
      for (let rx = 0; rx < 12; rx++) {
        const c = colors[row[facing === 1 ? rx : 11 - rx]]
        if (c) box(g, outline ? ink : c, x - 6 + rx + dx, y - rows.length + ry + dy, 1, 1)
      }
    })
  }
  for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) paint(dx, dy, true)
  paint(0, 0, false)
}

function cloud(g: Ctx, x: number, y: number, s: number) {
  box(g, '#fffbe9', x, y, 26 * s, 5)
  box(g, '#fffbe9', x + 5, y - 4, 14 * s, 4)
  box(g, '#fffbe9', x + 9, y - 7, 7 * s, 3)
  box(g, '#cfe6dc', x + 2, y + 5, 22 * s, 2)
}

function tree(g: Ctx, x: number, y: number) {
  block(g, '#8a4b32', x - 2, y - 18, 5, 18)
  for (const [dx, dy, w, h] of [[-11, -30, 23, 14], [-8, -38, 17, 10]]) block(g, '#3c7d3f', x + dx, y + dy, w, h)
  box(g, '#3c7d3f', x - 7, y - 30, 15, 3)
  box(g, '#6fbf4b', x - 9, y - 28, 8, 4)
  box(g, '#6fbf4b', x - 6, y - 36, 7, 4)
}

/** Clouds, hills and trees behind the village. `camera` gives them their depth. */
export function drawBackdrop(g: Ctx, width: number, ground: number, camera = 0, t = 0) {
  for (let i = 0; i < 5; i++) {
    const span = Math.max(width, 480) + 80
    const x = (((i * 137 - camera * 0.12 + t * 0.03) % span) + span) % span
    cloud(g, x - 50, 14 + ((i * 23) % 34), 1 + (i % 2))
  }
  for (let x = 0; x < width; x++) {
    const far = x + camera * 0.25
    const h = Math.round(44 + Math.sin(far / 47) * 13 + Math.sin(far / 19) * 4)
    box(g, '#8cc9a1', x, ground - h, 1, h)
  }
  for (let x = 0; x < width; x++) {
    const mid = x + camera * 0.5
    const h = Math.round(22 + Math.sin(mid / 31 + 2) * 9 + Math.sin(mid / 11) * 2)
    box(g, '#62ad68', x, ground - h, 1, h)
  }
}

export function drawTrees(g: Ctx, xs: number[], ground: number) {
  xs.forEach(x => tree(g, x, ground))
}

export function drawGround(g: Ctx, width: number, height: number, ground: number, camera = 0) {
  box(g, '#7ccb4d', 0, ground, width, 3)
  box(g, '#58a646', 0, ground + 3, width, 5)
  box(g, '#6e4133', 0, ground + 8, width, height - ground - 8)
  const first = Math.floor(camera / 6)
  for (let i = first; i <= first + width / 6 + 1; i++) {
    const x = i * 6 - camera
    // Whole-number noise keeps the same tuft in the same place while scrolling
    const n = ((i * 7919) % 13 + 13) % 13
    box(g, '#58a646', x, ground + 8, 3, 1 + (n % 4))
    if (n === 3) box(g, '#7ccb4d', x, ground - 2, 1, 2)
    if (n === 8) {
      box(g, '#3c7d3f', x + 1, ground - 3, 1, 3)
      box(g, '#fff3d1', x, ground - 5, 3, 2)
    }
  }
}
