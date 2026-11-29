// Pure port of the mockup's binary.js draw(): two crossing waves give drifting bands,
// a per cell hash keeps each digit and a dithered threshold, and a 220px soft hole clears around the pointer.
export interface Cell { w: number; h: number }
export const CELL: Cell = { w: 7.2, h: 12 }

const hash = (x: number, y: number, k: number): number => {
  let h = (x * 374761393 + y * 668265263 + k * 2147483647) | 0
  h = (h ^ (h >>> 13)) * 1274126177
  return (h ^ (h >>> 16)) >>> 0
}

export function buildField(
  cols: number,
  rows: number,
  t: number,
  pointer: { x: number; y: number } | null,
  cell: Cell = CELL,
): string {
  const out: string[] = []
  const slow = Math.floor(t * 0.6) // digits re-roll a little less than once a second
  for (let y = 0; y < rows; y++) {
    let line = ''
    for (let x = 0; x < cols; x++) {
      let v = (Math.sin(x * 0.09 + y * 0.16 + t) + Math.sin(x * 0.035 - y * 0.05 - t * 0.6)) / 4 + 0.5
      if (pointer) {
        const dx = (x * cell.w - pointer.x) / 220
        const dy = (y * cell.h - pointer.y) / 220
        const d = Math.sqrt(dx * dx + dy * dy)
        if (d < 1) v *= d * d
      }
      const threshold = ((hash(x, y, 7) % 1000) / 1000) * 0.55 + 0.25
      line += v > threshold ? ((hash(x, y, slow) & 1) ? '1' : '0') : ' '
    }
    out.push(line)
  }
  return out.join('\n')
}
