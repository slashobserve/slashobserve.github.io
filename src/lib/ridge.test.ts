import { describe, expect, test } from "bun:test"
import { pathFrom, random, ridgeLines, seriesPath, seriesValues } from "./ridge"

describe("random", () => {
  test("repeats for the same seed and differs between seeds", () => {
    const a = random(7)
    const b = random(7)
    const c = random(8)
    const first = [a(), a(), a()]
    expect([b(), b(), b()]).toEqual(first)
    expect(c()).not.toBe(first[0])
  })

  test("stays in [0, 1)", () => {
    const r = random(1)
    for (let i = 0; i < 1000; i++) {
      const v = r()
      expect(v).toBeGreaterThanOrEqual(0)
      expect(v).toBeLessThan(1)
    }
  })
})

describe("pathFrom", () => {
  test("starts with a move and rounds to one decimal", () => {
    expect(pathFrom([[0, 1.234], [10, 2.25]])).toBe("M0 1.2 L10 2.3")
  })
})

describe("ridgeLines", () => {
  const options = { seed: 3, width: 1000, height: 400, rows: 10, hot: 6, hotX: 0.5 }

  test("draws one line per row and lights exactly the hot row", () => {
    const lines = ridgeLines(options)
    expect(lines).toHaveLength(10)
    expect(lines.filter((line) => line.hot).map((line) => lines.indexOf(line))).toEqual([6])
  })

  test("closes each fill down to the bottom edge", () => {
    for (const line of ridgeLines(options)) {
      expect(line.fill.startsWith(line.d)).toBe(true)
      expect(line.fill.endsWith("L1000 400 L0 400 Z")).toBe(true)
    }
  })

  test("the hot row peaks near hotX", () => {
    const hot = ridgeLines(options)[6]
    const ys = hot.d.split(" L").map((p) => Number(p.replace("M", "").split(" ")[1]))
    const top = ys.indexOf(Math.min(...ys))
    expect(Math.abs(top / (ys.length - 1) - 0.5)).toBeLessThan(0.03)
  })

  test("is deterministic", () => {
    expect(ridgeLines(options)).toEqual(ridgeLines(options))
  })

  test("rejects a hot row outside the rows", () => {
    expect(() => ridgeLines({ ...options, hot: 10 })).toThrow("ridge: hot row 10 outside 0..9")
  })
})

describe("series", () => {
  test("adds the spike only inside its window", () => {
    const flat = seriesValues({ seed: 2, count: 50, base: 1, noise: 0 })
    const spiked = seriesValues({ seed: 2, count: 50, base: 1, noise: 0, spike: { from: 0.4, to: 0.6, peak: 2, after: 0 } })
    expect(spiked[0]).toBe(flat[0])
    expect(Math.max(...spiked)).toBeCloseTo(3, 1)
    expect(spiked[49]).toBe(flat[49])
  })

  test("maps values into the box, top is max", () => {
    const d = seriesPath({ seed: 1, count: 2, base: 5, noise: 0, width: 100, height: 50, max: 10 })
    expect(d).toBe("M0 25 L100 25")
  })
})
