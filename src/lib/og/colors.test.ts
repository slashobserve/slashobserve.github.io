import { describe, expect, test } from "bun:test"
import { parseTokens, readTokensCss } from "../tokens"
import { cardColors } from "./colors"

describe("cardColors", () => {
  test("maps the site tokens", () => {
    const colors = cardColors(parseTokens(readTokensCss()))
    expect(colors.bg).toBe("#0b0c0a")
    expect(colors.canvas).toBe("#10110e")
    expect(colors.brand).toBe("#d4f25a")
    expect(Object.keys(colors).sort()).toEqual(["bg", "border", "brand", "canvas", "fg", "mfg"])
  })

  test("names the missing token", () => {
    expect(() => cardColors({})).toThrow("tokens.css: --bg missing for the social card")
  })

  test("throws when only one token is absent", () => {
    const light = parseTokens(readTokensCss())
    delete light["--brand"]
    expect(() => cardColors(light)).toThrow("tokens.css: --brand missing for the social card")
  })
})
