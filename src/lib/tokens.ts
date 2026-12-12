import { existsSync, readFileSync } from "node:fs"
import { join } from "node:path"

export type Tokens = Record<string, string>

const tokensPath = "src/styles/tokens.css"

function parseDeclarations(body: string): Tokens {
  const tokens: Tokens = {}
  for (const declaration of body.split(";")) {
    const colon = declaration.indexOf(":")
    if (colon === -1) continue
    const name = declaration.slice(0, colon).trim()
    if (!name.startsWith("--")) continue
    tokens[name] = declaration.slice(colon + 1).trim()
  }
  return tokens
}

export function parseTokens(css: string): Tokens {
  for (const [, rawSelector, body] of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    if (rawSelector.replace(/\s+/g, " ").trim() === ":root") return parseDeclarations(body)
  }
  throw new Error("tokens.css: no :root block")
}

export function readTokensCss(): string {
  const path = join(process.cwd(), tokensPath)
  if (!existsSync(path)) throw new Error(`${tokensPath} missing`)
  return readFileSync(path, "utf8")
}
