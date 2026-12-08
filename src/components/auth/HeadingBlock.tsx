interface HeadingBlockProps {
  heading: string;
  sub: string;
  /** Figma darkens the flow headings (Forgot / OTP / Reset) to #1b1818. */
  tone?: "ink" | "ink-alt";
  emoji?: boolean;
  /** Fixed heading box width from Figma; the emoji hangs off its right edge. */
  headingWidth?: number;
  emojiLeft?: number;
  emojiTop?: number;
  subWidth?: number;
  /** Figma renders the forgot-password subtitle at 16px / 1.5 instead of 14px / 24px. */
  subSize?: 14 | 16;
}

export function HeadingBlock({
  heading,
  sub,
  tone = "ink",
  emoji = false,
  headingWidth,
  emojiLeft = 0,
  emojiTop = 0,
  subWidth,
  subSize = 14,
}: HeadingBlockProps) {
  return (
    // Figma tightens the Forgot / OTP / Reset headings to a 6px gap.
    <div
      className={`flex w-full flex-col items-center ${
        tone === "ink-alt" ? "gap-1.5" : "gap-2"
      }`}
    >
      <div className="relative flex w-full justify-center">
        <div
          className="relative w-full"
          style={headingWidth ? { width: headingWidth, maxWidth: "100%" } : undefined}
        >
          <h1
            className={`text-center text-[28px] sm:text-[36px] font-semibold ${
              tone === "ink"
                ? "leading-normal tracking-[0.5px] text-ink"
                : "leading-[1.2] font-medium tracking-[-1.44px] text-ink-alt"
            }`}
          >
            {heading}
          </h1>
          {emoji && (
            <img
              src="/assets/beaming-face.png"
              alt=""
              className="absolute h-9.5 w-9.25 object-cover"
              style={{ left: emojiLeft, top: emojiTop }}
            />
          )}
        </div>
      </div>
      <p
        className={`text-center text-muted ${
          subSize === 16
            ? "text-[16px] leading-normal text-muted-alt"
            : "text-[14px] leading-6"
        }`}
        style={subWidth ? { width: subWidth, maxWidth: "100%" } : undefined}
      >
        {sub}
      </p>
    </div>
  );
}
