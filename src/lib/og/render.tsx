import { readFileSync } from "node:fs"
import { createRequire } from "node:module"
import path from "node:path"
import { Resvg, initWasm } from "@resvg/resvg-wasm"
import satori from "satori"
import { parseTokens, readTokensCss } from "../tokens"
import { CARD_HEIGHT, CARD_WIDTH } from "./cards"
import { cardColors } from "./colors"
import { SocialCardImage } from "./SocialCard"
import { ridgeLines } from "../ridge"

const resolve = createRequire(path.join(process.cwd(), "package.json")).resolve

const fontFiles = [
  { name: "Inter", file: "@fontsource/inter/files/inter-latin-400-normal.woff", weight: 400 },
  { name: "Inter Tight", file: "@fontsource/inter-tight/files/inter-tight-latin-600-normal.woff", weight: 600 },
  { name: "JetBrains Mono", file: "@fontsource/jetbrains-mono/files/jetbrains-mono-latin-400-normal.woff", weight: 400 },
] as const

let fonts: Promise<Parameters<typeof satori>[1]["fonts"]> | undefined
let wasm: Promise<void> | undefined

function loadFonts() {
  fonts ??= Promise.resolve(
    fontFiles.map(({ name, file, weight }) => ({
      name,
      data: readFileSync(resolve(file)),
      weight,
      style: "normal" as const,
    })),
  )
  return fonts
}

function loadWasm() {
  wasm ??= initWasm(readFileSync(resolve("@resvg/resvg-wasm/index_bg.wasm")))
  return wasm
}

function cardTrace(title: string): string {
  let seed = 0
  for (const ch of title) seed = (seed * 31 + ch.charCodeAt(0)) >>> 0
  const [line] = ridgeLines({ seed, width: 1200, height: 985, rows: 1, hot: 0, hotX: 0.78, amp: 1.2 }).map((l) => l.d)
  return line
}

export async function renderCard(card: { section: string; title: string }): Promise<Uint8Array<ArrayBuffer>> {
  const [cardFonts] = await Promise.all([loadFonts(), loadWasm()])
  const colors = cardColors(parseTokens(readTokensCss()))
  const svg = await satori(<SocialCardImage section={card.section} title={card.title} colors={colors} trace={cardTrace(card.title)} />, {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    fonts: cardFonts,
  })
  const png = new Resvg(svg, { fitTo: { mode: "width", value: CARD_WIDTH } }).render().asPng()
  return new Uint8Array(png)
}
