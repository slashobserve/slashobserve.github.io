import { describe, expect, test } from "bun:test"
import { parseTokens, readTokensCss } from "./tokens"

describe("parseTokens", () => {
  const fixture = `
:root {
  --a: #111111;
  --font: "Inter", sans-serif;
}
.other { --b: #222222; }
`

  test("reads the declarations of the :root block", () => {
    expect(parseTokens(fixture)).toEqual({ "--a": "#111111", "--font": '"Inter", sans-serif' })
  })

  test("throws without a :root block", () => {
    expect(() => parseTokens(".x { --a: #000000; }")).toThrow("tokens.css: no :root block")
  })
})

describe("tokens.css", () => {
  const tokens = parseTokens(readTokensCss())

  test("the site is dark only", () => {
    expect(tokens["color-scheme"]).toBeUndefined()
    expect(readTokensCss()).toContain("color-scheme: dark")
    expect(readTokensCss()).not.toContain("data-theme")
  })

  test("the card, muted and accent container tokens have no alias names", () => {
    for (const alias of ["--surface", "--muted-bg", "--sel", "--brand-muted", "--raise"]) {
      expect(tokens).not.toHaveProperty(alias)
    }
  })

  test("the font stacks start with the self-hosted variable fonts", () => {
    expect(tokens["--font-sans"]).toStartWith('"Inter Variable"')
    expect(tokens["--font-display"]).toStartWith('"Inter Tight Variable"')
    expect(tokens["--font-mono"]).toStartWith('"JetBrains Mono Variable"')
  })
})
