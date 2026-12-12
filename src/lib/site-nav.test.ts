import { describe, expect, test } from "bun:test"
import { resolveDocLinks } from "./doc-links"
import { docsHomeHref, footerColumns, getStartedHref, headerNav, isCurrentPage, PRODUCT_LINKS } from "./site-nav"

const withDocs = new Set(["docs/get-started/quick-start", "docs/get-started/install"])

describe("headerNav", () => {
  test("lists Product, Agents, Migrate, Vision, Docs and Changelog", () => {
    expect(headerNav(resolveDocLinks(withDocs)).map((item) => item.label)).toEqual([
      "Product",
      "Agents",
      "Migrate",
      "Vision",
      "Docs",
      "Changelog",
    ])
  })

  test("drops Docs when no docs exist", () => {
    expect(headerNav(resolveDocLinks(new Set())).map((item) => item.label)).not.toContain("Docs")
  })
})

describe("PRODUCT_LINKS", () => {
  test("are the product pages that have their own social card", () => {
    expect(PRODUCT_LINKS.map((item) => item.href)).toEqual(["/migrate/", "/vision/"])
  })
})

describe("getStartedHref", () => {
  test("prefers the quick start, then self-host", () => {
    expect(getStartedHref(resolveDocLinks(withDocs))).toBe("/docs/get-started/quick-start/")
    expect(getStartedHref(resolveDocLinks(new Set(["docs/get-started/install"])))).toBe("/docs/get-started/install/")
    expect(getStartedHref(resolveDocLinks(new Set()))).toBeNull()
  })

  test("docs home needs a page to start from", () => {
    expect(docsHomeHref(resolveDocLinks(withDocs))).toBe("/docs/")
    expect(docsHomeHref(resolveDocLinks(new Set()))).toBeNull()
  })
})

describe("isCurrentPage", () => {
  test("matches the exact path and never a hash link", () => {
    expect(isCurrentPage("/vision/", "/vision/")).toBe(true)
    expect(isCurrentPage("/#agents", "/")).toBe(false)
  })
})

describe("footerColumns", () => {
  test("has Product, Learn and Project, and skips missing docs", () => {
    const columns = footerColumns(resolveDocLinks(new Set()))
    expect(columns.map((column) => column.title)).toEqual(["Product", "Learn", "Project"])
    expect(columns[1].items.map((item) => item.label)).toEqual(["Vision", "llms.txt"])
  })
})
