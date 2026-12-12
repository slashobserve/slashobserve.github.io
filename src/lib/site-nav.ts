import type { DocLinks } from "./doc-links"

export type NavItem = { label: string; href: string }

export const GITHUB_URL = "https://github.com/slashobserve/slashobserve"
export const RELEASES_URL = `${GITHUB_URL}/releases`
export const MIGRATE_PATH = "/migrate/"
export const VISION_PATH = "/vision/"
export const DOCS_HOME_PATH = "/docs/"
export const LLMS_TXT_PATH = "/llms.txt"

export const HOME_SECTIONS: NavItem[] = [
  { label: "Chat and threads", href: "/#ask" },
  { label: "Observations", href: "/#keep" },
  { label: "Dashboards", href: "/#dashboards" },
  { label: "Agents", href: "/#agents" },
]

export const PRODUCT_LINKS: NavItem[] = [
  { label: "Migrate", href: MIGRATE_PATH },
  { label: "Vision", href: VISION_PATH },
]

export function getStartedHref(links: DocLinks): string | null {
  return links.quickStart ?? links.selfHost
}

export function docsHomeHref(links: DocLinks): string | null {
  return getStartedHref(links) === null ? null : DOCS_HOME_PATH
}

function navItems(entries: [label: string, href: string | null][]): NavItem[] {
  return entries.flatMap(([label, href]) => (href === null ? [] : [{ label, href }]))
}

export function isCurrentPage(href: string, pathname: string): boolean {
  return !href.includes("#") && href === pathname
}

export function headerNav(links: DocLinks): NavItem[] {
  return [
    { label: "Product", href: "/#ask" },
    { label: "Agents", href: "/#agents" },
    ...PRODUCT_LINKS,
    ...navItems([["Docs", docsHomeHref(links)]]),
    { label: "Changelog", href: RELEASES_URL },
  ]
}

export function footerColumns(links: DocLinks): { title: string; items: NavItem[] }[] {
  return [
    { title: "Product", items: [...HOME_SECTIONS, { label: "Migrate", href: MIGRATE_PATH }] },
    {
      title: "Learn",
      items: navItems([
        ["Docs", docsHomeHref(links)],
        ["Quick start", links.quickStart],
        ["Self-host", links.selfHost],
        ["Vision", VISION_PATH],
        ["llms.txt", LLMS_TXT_PATH],
      ]),
    },
    {
      title: "Project",
      items: [
        { label: "GitHub", href: GITHUB_URL },
        { label: "Changelog", href: RELEASES_URL },
        { label: "License", href: `${GITHUB_URL}/blob/main/LICENSE` },
      ],
    },
  ]
}
