import { Fragment } from "react";

interface Step {
  label: string;
}

interface StepperProps {
  steps: Step[];
  /** 1-based active step. Earlier steps are filled blue; the next is grey-filled; the last is outline-only. */
  current: number;
}

/**
 * Figma lays the circles, labels and 70px connectors out as siblings in a 686px
 * row, so the connectors must not flex-shrink or they collapse next to long labels.
 */
export function Stepper({ steps, current }: StepperProps) {
  return (
    <div className="flex w-171.5 max-w-full flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-start sm:gap-1">
      {steps.map((step, index) => {
        const n = index + 1;
        const isLast = index === steps.length - 1;
        const reached = n <= current;
        const outline = isLast && !reached;
        const circleSrc = reached
          ? "/assets/step-circle-active.svg"
          : isLast
            ? "/assets/step-circle-todo.svg"
            : "/assets/step-circle-inactive.svg";
        // Only the outline circle carries a grey digit; the grey-filled next step
        // keeps its number white so it stays legible on the #98a2b3 disc.
        const numberColor = outline ? "text-step" : "text-white";
        const labelColor = reached ? "text-label" : "text-step";

        return (
          <Fragment key={step.label}>
            <div className="flex shrink-0 items-center gap-2.5">
              <span className="relative grid size-6 shrink-0 place-items-center">
                <img
                  src={circleSrc}
                  alt=""
                  className={
                    outline
                      ? "absolute -inset-px size-6.5"
                      : "absolute inset-0 size-6"
                  }
                />
                <span
                  className={`relative text-[14px] leading-[1.2] font-semibold tracking-[-0.28px] ${numberColor}`}
                >
                  {n}
                </span>
              </span>
              <span
                className={`text-[13px] sm:text-[14px] leading-[1.45] font-medium sm:whitespace-nowrap ${labelColor}`}
              >
                {step.label}
              </span>
            </div>
            {!isLast && (
              <img
                src={
                  // Both Figma frames light only the first connector, so the
                  // outgoing line of the current step stays grey on step 2+.
                  n === 1 || n < current
                    ? "/assets/step-line-active.svg"
                    : "/assets/step-line-inactive.svg"
                }
                alt=""
                className="hidden h-px w-17.5 shrink-0 sm:block"
              />
            )}
          </Fragment>
        );
      })}
    </div>
  );
}
