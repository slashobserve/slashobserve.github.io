import { describe, expect, test } from "bun:test"
import { readdirSync, readFileSync } from "node:fs"
import { join } from "node:path"

const PAGE_LAYOUT_CLASSES = new Set([
  "open",
  "open-actions",
  "section",
  "section-band",
  "section-head",
  "split",
  "split-copy",
  "split-end",
  "rev",
  "hero",
  "wrap",
  "band",
  "sunk",
  "ruled",
  "lined",
  "lined-3",
  "lined-4",
  "lined-6",
  "lined-7",
  "cols2",
  "cols3",
  "box-grid",
  "flow",
  "eyebrow",
  "lead",
])

const productDir = import.meta.dir

function classNamesIn(source: string): Set<string> {
  const names = new Set<string>()
  for (const [, value] of source.matchAll(/\bclass="([^"]*)"/g)) {
    for (const name of value.split(/\s+/)) if (name) names.add(name)
  }
  for (const [, list] of source.matchAll(/class:list=\{\[([\s\S]*?)\]\}/g)) {
    for (const [, name] of list.matchAll(/"([\w-]+)"/g)) names.add(name)
    for (const [, name] of list.matchAll(/([\w-]+)\s*:/g)) names.add(name)
    for (const [, name] of list.matchAll(/[{,]\s*([\w-]+)\s*(?=[,}])/g)) names.add(name)
  }
  return names
}

describe("classNamesIn", () => {
  test("reads plain classes, class:list strings, object keys and shorthand keys", () => {
    const names = classNamesIn('<a class="x y"></a><b class:list={["bell", { open }, { pressed: on }]} />')
    expect([...names].sort()).toEqual(["bell", "open", "pressed", "x", "y"])
  })
})

describe("product drawings", () => {
  const files = readdirSync(productDir).filter((file) => file.endsWith(".astro"))

  test.each(files)("%s uses no page layout class from marketing.css", (file) => {
    const used = classNamesIn(readFileSync(join(productDir, file), "utf8"))
    expect([...used].filter((name) => PAGE_LAYOUT_CLASSES.has(name))).toEqual([])
  })
})
