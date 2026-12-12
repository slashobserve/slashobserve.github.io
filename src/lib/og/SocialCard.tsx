import type { CardColors } from "./colors"

type Props = { section: string; title: string; colors: CardColors; trace: string }

export function SocialCardImage({ section, title, colors, trace }: Props) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        position: "relative",
        width: "100%",
        height: "100%",
        boxSizing: "border-box",
        padding: "72px 80px",
        backgroundColor: colors.bg,
        color: colors.fg,
        fontFamily: "Inter",
      }}
    >
      <svg width="1200" height="630" viewBox="0 0 1200 630" style={{ position: "absolute", left: 0, top: 0 }}>
        <path d={trace} fill="none" stroke={colors.brand} strokeWidth="2" />
      </svg>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", fontFamily: "Inter Tight", fontSize: 44, fontWeight: 600, letterSpacing: "-0.035em" }}>
          <span style={{ color: colors.brand }}>/</span>
          <span>observe</span>
        </div>
        <div
          style={{
            display: "flex",
            fontFamily: "JetBrains Mono",
            fontSize: 18,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: colors.mfg,
          }}
        >
          {section}
        </div>
      </div>
      <div
        style={{
          display: "flex",
          fontFamily: "Inter Tight",
          fontSize: 76,
          fontWeight: 600,
          letterSpacing: "-0.045em",
          lineHeight: 1.0,
          maxWidth: 980,
          textWrap: "balance",
          marginBottom: 90,
        }}
      >
        {title}
      </div>
      <div style={{ display: "flex", fontSize: 22, color: colors.mfg }}>slashobserve.com</div>
    </div>
  )
}
