import { useRef, useState } from "react";
import { OTP_LENGTH } from "../../lib/validation";

interface OtpInputProps {
  value: string;
  onChange: (value: string) => void;
  error?: string;
  disabled?: boolean;
}

/** Figma renders four 70×70 boxes (rounded 15, 16px apart) with a 38px digit. */
export function OtpInput({ value, onChange, error, disabled }: OtpInputProps) {
  const inputs = useRef<Array<HTMLInputElement | null>>([]);
  const [focus, setFocus] = useState(-1);

  function setDigit(index: number, digit: string) {
    const chars = value.padEnd(OTP_LENGTH, " ").split("");
    chars[index] = digit;
    onChange(chars.join("").replace(/\s+$/, ""));
  }

  function handleChange(index: number, raw: string) {
    const digit = raw.replace(/\D/g, "").slice(-1);
    if (!digit && raw !== "") return;
    setDigit(index, digit);
    if (digit && index < OTP_LENGTH - 1) inputs.current[index + 1]?.focus();
  }

  function handleKeyDown(index: number, event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Backspace" && !value[index] && index > 0) {
      event.preventDefault();
      inputs.current[index - 1]?.focus();
      setDigit(index - 1, "");
    }
    if (event.key === "ArrowLeft" && index > 0) inputs.current[index - 1]?.focus();
    if (event.key === "ArrowRight" && index < OTP_LENGTH - 1)
      inputs.current[index + 1]?.focus();
  }

  function handlePaste(event: React.ClipboardEvent<HTMLInputElement>) {
    event.preventDefault();
    const pasted = event.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, OTP_LENGTH);
    if (!pasted) return;
    onChange(pasted);
    inputs.current[Math.min(pasted.length, OTP_LENGTH - 1)]?.focus();
  }

  return (
    <div className="flex w-full flex-col items-center gap-[24px]">
      <div className="flex items-center gap-[16px]">
        {Array.from({ length: OTP_LENGTH }, (_, index) => {
          const char = value[index] ?? "";
          const active = focus === index && !disabled;
          return (
            <div
              key={index}
              className={`relative size-[70px] shrink-0 overflow-hidden rounded-[15px] border bg-white ${
                error
                  ? "border-required"
                  : active
                    ? "border-[1.5px] border-primary"
                    : "border-otp-box"
              }`}
            >
              <input
                ref={(el) => {
                  inputs.current[index] = el;
                }}
                value={char}
                inputMode="numeric"
                autoComplete="one-time-code"
                aria-label={`Digit ${index + 1}`}
                disabled={disabled}
                maxLength={1}
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                onPaste={handlePaste}
                onFocus={() => setFocus(index)}
                onBlur={() => setFocus((prev) => (prev === index ? -1 : prev))}
                className="absolute inset-0 size-full bg-transparent text-center font-viet text-[38px] leading-none font-bold tracking-[0.5px] text-ink caret-transparent outline-none disabled:opacity-70"
                style={{ paddingTop: 7 }}
              />
              {active && !char && (
                <img
                  src="/assets/otp-caret.svg"
                  alt=""
                  className="pointer-events-none absolute top-1/2 left-1/2 h-[29px] w-[1px] -translate-x-1/2 -translate-y-1/2"
                />
              )}
            </div>
          );
        })}
      </div>
      {error && (
        <p className="text-[12px] leading-[1.45] text-required" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
