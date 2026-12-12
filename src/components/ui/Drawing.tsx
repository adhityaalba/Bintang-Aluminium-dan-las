import type { CSSProperties, ReactNode } from "react";
import type { DrawingKind } from "@/i18n/dictionaries/id";

type Props = {
  kind: DrawingKind;
  /** Stroke colour of the main frame; defaults to currentColor. */
  frame?: string;
  /** Adds the shared draw-in animation when the drawing scrolls into view. */
  animate?: boolean;
  className?: string;
  title?: string;
};

/** Normalized path length so CSS can animate any element with dasharray: 1. */
const P = { pathLength: 1, className: "draw" } as const;

function L({ d, i = 0, w }: { d: string; i?: number; w?: number }) {
  return <path {...P} d={d} strokeWidth={w} style={{ "--draw-i": i } as CSSProperties} />;
}

const shapes: Record<DrawingKind, (frame: string) => ReactNode> = {
  cabinet: (f) => (
    <>
      <g stroke={f} strokeWidth={2.4}>
        <L d="M50 14h100v126H50z" />
        <L d="M100 14v126" i={1} />
        <L d="M44 140h112" i={1} />
      </g>
      <L d="M57 22h36v68H57zM107 22h36v68h-36z" i={2} />
      <L d="M57 98h36v34H57zM107 98h36v34h-36z" i={3} />
      <L d="M95 50v14M105 50v14M68 115h14M118 115h14" i={4} />
      <L d="M62 30l12 -0M62 30l20 24M112 30l20 24" i={5} w={0.8} />
      <L d="M54 140v6M146 140v6" i={5} />
    </>
  ),
  window: (f) => (
    <>
      <g stroke={f} strokeWidth={3.2}>
        <L d="M42 14h116v126H42z" />
        <L d="M100 14v126M42 98h116" i={1} />
      </g>
      <L d="M50 22h42v68H50zM108 22h42v68h-42zM50 106h42v26H50zM108 106h42v26h-42z" i={2} />
      <L d="M58 34l20 22M116 34l24 26M58 46l10 11" i={3} w={0.8} />
      <L d="M90 54v12" i={4} />
    </>
  ),
  display: (f) => (
    <>
      <g stroke={f} strokeWidth={2.4}>
        <L d="M28 44h144v46H28z" />
        <L d="M28 90h144v44H28z" i={1} />
      </g>
      <L d="M28 67h144M76 44v46M124 44v46" i={2} />
      <L d="M36 52l18 12M84 52l18 12M132 52l18 12" i={3} w={0.8} />
      <L d="M76 90v44M124 90v44M34 134v8M166 134v8" i={4} />
      <L d="M48 112h12M96 112h12M144 112h12" i={5} />
    </>
  ),
  fence: (f) => (
    <>
      <g stroke={f} strokeWidth={3}>
        <L d="M24 24v118M176 24v118" />
        <L d="M18 142h164" i={1} />
      </g>
      <L d="M24 36h152M24 50h152M24 64h152M24 78h152M24 92h152M24 106h152M24 120h152" i={2} w={2} />
      <L d="M100 30v112" i={3} />
      <L d="M20 24h8M172 24h8" i={4} />
    </>
  ),
  canopy: (f) => (
    <>
      <L d="M22 10v134" w={3} />
      <g stroke={f} strokeWidth={2.6}>
        <L d="M22 40l164 22" i={1} />
        <L d="M178 61v83" i={2} />
      </g>
      <L d="M22 52l156 21M50 44l0 12M86 49v12M122 54v12M158 59v12" i={3} />
      <L d="M22 52l28 -8M50 56l36 -7M86 61l36 -7M122 66l36 -7" i={4} w={1} />
      <L d="M14 144h176" i={5} />
    </>
  ),
  railing: (f) => (
    <>
      <L d="M20 140h40l0 -20h30v-20h30v-20h30v-20h30" w={2} />
      <g stroke={f} strokeWidth={2.6}>
        <L d="M28 92l150 -76" i={1} />
      </g>
      <L d="M40 136V86M75 116V68M105 96V53M135 76V38M165 56V23" i={2} w={2} />
      <L d="M40 112l35 -18M75 92l30 -16M105 72l30 -16M135 52l30 -16" i={3} w={1} />
    </>
  ),
  bracket: (f) => (
    <>
      <L d="M70 18h60v34H70z" i={0} />
      <L d="M70 30h60" i={1} w={0.8} />
      <g stroke={f} strokeWidth={2.6}>
        <L d="M74 52l-16 90M126 52l16 90" i={1} />
      </g>
      <L d="M68 82h64M63 112h74" i={2} />
      <L d="M71 58l58 24M129 58l-58 24M68 82l69 30M132 82l-69 30" i={3} w={1} />
      <L d="M48 142h104" i={4} />
    </>
  ),
};

export function Drawing({ kind, frame = "currentColor", animate = true, className, title }: Props) {
  return (
    <svg
      viewBox="0 0 200 156"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.4}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      data-draw={animate ? "" : undefined}
    >
      {shapes[kind](frame)}
    </svg>
  );
}
