"use client";

import { motion, type MotionValue, useTransform } from "framer-motion";

type SceneProps = {
  progress: MotionValue<number>;
};

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative mx-auto aspect-[5/4] w-full max-w-lg overflow-hidden rounded-2xl border border-card-border bg-card shadow-sm">
      <svg
        viewBox="0 0 400 320"
        className="h-full w-full"
        aria-hidden="true"
      >
        {children}
      </svg>
    </div>
  );
}

export function DiscoveryScene({ progress }: SceneProps) {
  const bubble1 = useTransform(progress, [0, 0.28], [0, 1]);
  const bubble2 = useTransform(progress, [0.18, 0.48], [0, 1]);
  const doc = useTransform(progress, [0.4, 0.7], [0, 1]);
  const check1 = useTransform(progress, [0.55, 0.7], [0, 1]);
  const check2 = useTransform(progress, [0.65, 0.8], [0, 1]);
  const check3 = useTransform(progress, [0.75, 0.92], [0, 1]);
  const line = useTransform(progress, [0.3, 0.6], [0, 1]);

  return (
    <Frame>
      <rect width="400" height="320" fill="#FFFFFF" />
      <motion.g style={{ opacity: bubble1 }}>
        <circle cx="64" cy="72" r="18" fill="#E9E8FF" />
        <circle cx="64" cy="72" r="8" fill="#4F46E5" />
        <rect x="92" y="48" width="120" height="44" rx="14" fill="#F1F3F8" />
        <rect x="104" y="60" width="72" height="6" rx="3" fill="#626979" />
        <rect x="104" y="74" width="48" height="6" rx="3" fill="#E1E4EA" />
      </motion.g>
      <motion.g style={{ opacity: bubble2 }}>
        <circle cx="336" cy="118" r="18" fill="#E9E8FF" />
        <circle cx="336" cy="118" r="8" fill="#4F46E5" />
        <rect x="188" y="96" width="128" height="44" rx="14" fill="#4F46E5" />
        <rect x="204" y="108" width="80" height="6" rx="3" fill="#FFFFFF" />
        <rect x="204" y="122" width="52" height="6" rx="3" fill="#E9E8FF" />
      </motion.g>
      <motion.path
        d="M120 108 C160 148, 240 148, 280 128"
        fill="none"
        stroke="#E1E4EA"
        strokeWidth="2"
        strokeDasharray="6 6"
        style={{ pathLength: line }}
      />
      <motion.g style={{ opacity: doc }}>
        <rect x="118" y="168" width="164" height="118" rx="12" fill="#FFFFFF" stroke="#E1E4EA" strokeWidth="1.5" />
        <rect x="118" y="168" width="164" height="28" rx="12" fill="#E9E8FF" />
        <rect x="118" y="184" width="164" height="12" fill="#E9E8FF" />
        <rect x="138" y="176" width="72" height="7" rx="3" fill="#4F46E5" />
        <g>
          <motion.rect x="138" y="216" width="12" height="12" rx="3" fill="#4F46E5" style={{ opacity: check1 }} />
          <rect x="158" y="219" width="88" height="6" rx="3" fill="#E1E4EA" />
          <motion.rect x="138" y="240" width="12" height="12" rx="3" fill="#4F46E5" style={{ opacity: check2 }} />
          <rect x="158" y="243" width="70" height="6" rx="3" fill="#E1E4EA" />
          <motion.rect x="138" y="264" width="12" height="12" rx="3" fill="#4F46E5" style={{ opacity: check3 }} />
          <rect x="158" y="267" width="80" height="6" rx="3" fill="#E1E4EA" />
        </g>
      </motion.g>
    </Frame>
  );
}

export function DesignScene({ progress }: SceneProps) {
  const board = useTransform(progress, [0, 0.25], [0, 1]);
  const wire = useTransform(progress, [0.15, 0.45], [0, 1]);
  const fill = useTransform(progress, [0.4, 0.7], [0, 1]);
  const swatch = useTransform(progress, [0.6, 0.85], [0, 1]);
  const cursorX = useTransform(progress, [0.2, 0.9], [210, 292]);
  const cursorY = useTransform(progress, [0.2, 0.9], [88, 168]);

  return (
    <Frame>
      <rect width="400" height="320" fill="#F8F9FC" />
      <motion.g style={{ opacity: board }}>
        <rect x="48" y="36" width="220" height="168" rx="10" fill="#FFFFFF" stroke="#E1E4EA" />
        <rect x="132" y="72" width="220" height="176" rx="10" fill="#FFFFFF" stroke="#4F46E5" strokeWidth="1.5" />
      </motion.g>
      <motion.g style={{ opacity: wire }}>
        <rect x="152" y="92" width="88" height="10" rx="4" fill="#E1E4EA" />
        <rect x="152" y="112" width="176" height="8" rx="4" fill="#E1E4EA" />
        <rect x="152" y="128" width="140" height="8" rx="4" fill="#E1E4EA" />
        <rect x="152" y="156" width="80" height="56" rx="8" fill="#F1F3F8" />
        <rect x="244" y="156" width="80" height="56" rx="8" fill="#F1F3F8" />
      </motion.g>
      <motion.g style={{ opacity: fill }}>
        <rect x="152" y="156" width="80" height="56" rx="8" fill="#E9E8FF" />
        <rect x="244" y="156" width="80" height="56" rx="8" fill="#4F46E5" />
        <rect x="152" y="92" width="88" height="10" rx="4" fill="#4F46E5" />
      </motion.g>
      <motion.g style={{ opacity: swatch }}>
        <circle cx="168" cy="268" r="12" fill="#4F46E5" />
        <circle cx="200" cy="268" r="12" fill="#626979" />
        <circle cx="232" cy="268" r="12" fill="#E9E8FF" stroke="#E1E4EA" />
        <circle cx="264" cy="268" r="12" fill="#171A22" />
      </motion.g>
      <motion.polygon
        points="0,0 0,18 5,14 9,22 12,21 8,12 16,12"
        fill="#171A22"
        style={{ x: cursorX, y: cursorY }}
      />
    </Frame>
  );
}

export function DevelopmentScene({ progress }: SceneProps) {
  const pane = useTransform(progress, [0, 0.2], [0, 1]);
  const line1 = useTransform(progress, [0.15, 0.35], [0.15, 1]);
  const line2 = useTransform(progress, [0.28, 0.48], [0.15, 1]);
  const line3 = useTransform(progress, [0.4, 0.58], [0.15, 1]);
  const line4 = useTransform(progress, [0.5, 0.68], [0.15, 1]);
  const browser = useTransform(progress, [0.45, 0.7], [0, 1]);
  const block1 = useTransform(progress, [0.6, 0.78], [0, 1]);
  const block2 = useTransform(progress, [0.72, 0.9], [0, 1]);

  return (
    <Frame>
      <rect width="400" height="320" fill="#171A22" />
      <motion.g style={{ opacity: pane }}>
        <rect x="16" y="20" width="168" height="280" rx="10" fill="#1E2230" />
        <circle cx="32" cy="38" r="4" fill="#626979" />
        <circle cx="46" cy="38" r="4" fill="#E1E4EA" />
        <circle cx="60" cy="38" r="4" fill="#4F46E5" />
        <motion.rect x="32" y="64" width="120" height="8" rx="4" fill="#4F46E5" style={{ scaleX: line1, transformOrigin: "0% 50%", transformBox: "fill-box" }} />
        <motion.rect x="32" y="84" width="96" height="8" rx="4" fill="#626979" style={{ scaleX: line2, transformOrigin: "0% 50%", transformBox: "fill-box" }} />
        <motion.rect x="32" y="104" width="132" height="8" rx="4" fill="#E9E8FF" style={{ scaleX: line3, transformOrigin: "0% 50%", transformBox: "fill-box" }} />
        <motion.rect x="32" y="124" width="84" height="8" rx="4" fill="#4F46E5" style={{ scaleX: line4, transformOrigin: "0% 50%", transformBox: "fill-box" }} />
        <rect x="32" y="152" width="108" height="8" rx="4" fill="#2D3344" />
        <rect x="32" y="172" width="72" height="8" rx="4" fill="#2D3344" />
      </motion.g>
      <motion.g style={{ opacity: browser }}>
        <rect x="196" y="20" width="188" height="280" rx="10" fill="#FFFFFF" />
        <rect x="196" y="20" width="188" height="36" rx="10" fill="#F1F3F8" />
        <rect x="196" y="44" width="188" height="12" fill="#F1F3F8" />
        <circle cx="214" cy="38" r="4" fill="#E1E4EA" />
        <circle cx="228" cy="38" r="4" fill="#E1E4EA" />
        <circle cx="242" cy="38" r="4" fill="#E1E4EA" />
        <rect x="258" y="32" width="108" height="12" rx="6" fill="#F8F9FC" />
      </motion.g>
      <motion.rect
        x="216"
        y="76"
        width="148"
        height="72"
        rx="10"
        fill="#E9E8FF"
        style={{ opacity: block1 }}
      />
      <motion.rect
        x="216"
        y="164"
        width="148"
        height="108"
        rx="10"
        fill="#4F46E5"
        style={{ opacity: block2 }}
      />
    </Frame>
  );
}

export function QaScene({ progress }: SceneProps) {
  const devices = useTransform(progress, [0, 0.25], [0, 1]);
  const scan = useTransform(progress, [0.2, 0.75], [56, 248]);
  const scanOp = useTransform(progress, [0.15, 0.25, 0.7, 0.85], [0, 1, 1, 0]);
  const check1 = useTransform(progress, [0.45, 0.6], [0, 1]);
  const check2 = useTransform(progress, [0.58, 0.74], [0, 1]);
  const check3 = useTransform(progress, [0.72, 0.9], [0, 1]);
  const bug = useTransform(progress, [0.1, 0.55, 0.7], [1, 1, 0]);

  return (
    <Frame>
      <rect width="400" height="320" fill="#F8F9FC" />
      <motion.g style={{ opacity: devices }}>
        <rect x="48" y="48" width="200" height="140" rx="10" fill="#FFFFFF" stroke="#E1E4EA" />
        <rect x="48" y="48" width="200" height="22" rx="10" fill="#F1F3F8" />
        <rect x="48" y="62" width="200" height="8" fill="#F1F3F8" />
        <rect x="64" y="88" width="168" height="80" rx="6" fill="#F1F3F8" />
        <rect x="272" y="72" width="80" height="148" rx="12" fill="#FFFFFF" stroke="#E1E4EA" />
        <rect x="284" y="88" width="56" height="100" rx="4" fill="#F1F3F8" />
        <circle cx="312" cy="204" r="5" fill="#E1E4EA" />
      </motion.g>
      <motion.rect
        x="48"
        y="0"
        width="304"
        height="4"
        rx="2"
        fill="#4F46E5"
        style={{ translateY: scan, opacity: scanOp }}
      />
      <motion.circle cx="228" cy="168" r="14" fill="#4F46E5" style={{ opacity: check1 }} />
      <motion.path
        d="M222 168 l4 4 l8 -10"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.5"
        strokeLinecap="round"
        style={{ opacity: check1, pathLength: check1 }}
      />
      <motion.circle cx="312" cy="132" r="14" fill="#4F46E5" style={{ opacity: check2 }} />
      <motion.path
        d="M306 132 l4 4 l8 -10"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.5"
        strokeLinecap="round"
        style={{ opacity: check2, pathLength: check2 }}
      />
      <motion.circle cx="96" cy="260" r="14" fill="#4F46E5" style={{ opacity: check3 }} />
      <motion.path
        d="M90 260 l4 4 l8 -10"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.5"
        strokeLinecap="round"
        style={{ opacity: check3, pathLength: check3 }}
      />
      <motion.circle cx="160" cy="248" r="10" fill="#626979" style={{ opacity: bug, scale: bug }} />
    </Frame>
  );
}

export function ProductionScene({ progress }: SceneProps) {
  const ring = useTransform(progress, [0, 0.35], [0.6, 1]);
  const ringOp = useTransform(progress, [0, 0.35], [0, 1]);
  const bar = useTransform(progress, [0.2, 0.5], [0, 1]);
  const live = useTransform(progress, [0.5, 0.75], [0, 1]);
  const pulse = useTransform(progress, [0.65, 1], [0.85, 1.15]);

  return (
    <Frame>
      <rect width="400" height="320" fill="#F8F9FC" />
      <motion.circle
        cx="200"
        cy="142"
        r="88"
        fill="none"
        stroke="#E9E8FF"
        strokeWidth="10"
        style={{ opacity: ringOp, scale: ring, transformOrigin: "50% 50%", transformBox: "fill-box" }}
      />
      <motion.circle
        cx="200"
        cy="142"
        r="58"
        fill="none"
        stroke="#4F46E5"
        strokeWidth="3"
        style={{ opacity: ringOp, scale: pulse, transformOrigin: "50% 50%", transformBox: "fill-box" }}
      />
      <motion.g style={{ opacity: bar }}>
        <rect x="96" y="118" width="208" height="48" rx="12" fill="#FFFFFF" stroke="#E1E4EA" />
        <circle cx="120" cy="142" r="8" fill="none" stroke="#4F46E5" strokeWidth="2" />
        <path d="M120 138 v8" stroke="#4F46E5" strokeWidth="2" strokeLinecap="round" />
        <rect x="140" y="134" width="132" height="8" rx="4" fill="#E1E4EA" />
      </motion.g>
      <motion.g style={{ opacity: live }}>
        <rect x="148" y="228" width="104" height="36" rx="18" fill="#4F46E5" />
        <circle cx="172" cy="246" r="5" fill="#F8F9FC" />
        <rect x="186" y="242" width="46" height="8" rx="4" fill="#FFFFFF" />
      </motion.g>
    </Frame>
  );
}

export const PROCESS_SCENES = {
  discovery: DiscoveryScene,
  design: DesignScene,
  development: DevelopmentScene,
  qa: QaScene,
  production: ProductionScene,
} as const;
