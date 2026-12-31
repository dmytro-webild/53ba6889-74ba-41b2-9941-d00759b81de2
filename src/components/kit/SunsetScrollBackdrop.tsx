"use client";

import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";

const SunsetScrollBackdrop = () => {
  const reduce = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 28, mass: 0.5 });
  const progress = reduce ? scrollYProgress : smooth;

  const skyOpacity = useTransform(progress, [0, 0.28, 0.55], [0.42, 0.22, 0]);
  const goldenOpacity = useTransform(progress, [0.06, 0.34, 0.62, 0.85], [0, 0.36, 0.28, 0.08]);
  const roseOpacity = useTransform(progress, [0.35, 0.64, 0.88, 1], [0, 0.34, 0.28, 0.14]);
  const duskOpacity = useTransform(progress, [0.68, 0.92, 1], [0, 0.2, 0.26]);

  const orbX = useTransform(progress, [0, 1], ["78vw", "22vw"]);
  const orbY = useTransform(progress, [0, 1], ["8vh", "74vh"]);
  const orbScale = useTransform(progress, [0, 0.5, 1], [0.9, 1.18, 1.0]);
  const orbOpacity = useTransform(progress, [0, 0.18, 0.65, 1], [0.16, 0.36, 0.32, 0.18]);

  const silkOneY = useTransform(progress, [0, 1], ["-6vh", "12vh"]);
  const silkOneRotate = useTransform(progress, [0, 1], [-4, 5]);
  const silkTwoY = useTransform(progress, [0, 1], ["8vh", "-10vh"]);
  const silkTwoRotate = useTransform(progress, [0, 1], [4, -5]);

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] bg-transparent"
      >
        <motion.div
          style={{
            scaleX: progress,
            background:
              "linear-gradient(90deg, var(--accent) 0%, #ffd29d 38%, #ff9d7a 72%, #c986b5 100%)",
          }}
          className="h-full origin-left"
        />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-[9] overflow-hidden select-none"
      >
        {/* Airy morning sky tint */}
        <motion.div
          style={{
            opacity: skyOpacity,
            background:
              "radial-gradient(62% 52% at 22% 14%, color-mix(in srgb, var(--accent) 72%, transparent), transparent 72%), radial-gradient(50% 42% at 86% 24%, color-mix(in srgb, #ffe3c4 65%, transparent), transparent 70%)",
          }}
          className="absolute inset-0"
        />

        {/* Golden hour sunlit wash */}
        <motion.div
          style={{
            opacity: goldenOpacity,
            background:
              "radial-gradient(68% 54% at 72% 38%, rgba(255, 206, 148, 0.68), transparent 72%), radial-gradient(58% 48% at 18% 78%, rgba(255, 179, 138, 0.45), transparent 74%)",
          }}
          className="absolute inset-0"
        />

        {/* Coral-rose sunset horizon */}
        <motion.div
          style={{
            opacity: roseOpacity,
            background:
              "radial-gradient(74% 52% at 48% 82%, rgba(255, 152, 128, 0.52), transparent 72%), radial-gradient(56% 44% at 82% 28%, rgba(217, 155, 197, 0.42), transparent 70%)",
          }}
          className="absolute inset-0"
        />

        {/* Calm twilight dusk */}
        <motion.div
          style={{
            opacity: duskOpacity,
            background:
              "radial-gradient(85% 58% at 50% 100%, color-mix(in srgb, var(--deep) 48%, rgba(164, 120, 172, 0.35)), transparent 75%), radial-gradient(55% 40% at 14% 22%, rgba(196, 148, 198, 0.25), transparent 72%)",
          }}
          className="absolute inset-0"
        />

        {/* Soft descending sun orb */}
        <motion.div
          style={{
            x: reduce ? "68vw" : orbX,
            y: reduce ? "28vh" : orbY,
            scale: reduce ? 1 : orbScale,
            opacity: orbOpacity,
            background:
              "radial-gradient(circle, rgba(255, 232, 196, 0.92) 0%, rgba(255, 182, 128, 0.58) 38%, rgba(235, 140, 158, 0.2) 66%, transparent 78%)",
          }}
          className="absolute -left-[22vw] -top-[22vw] size-[44vw] max-h-[34rem] max-w-[34rem] min-h-[16rem] min-w-[16rem] rounded-full blur-[48px]"
        />

        {/* Flowing silk veil ribbons */}
        <motion.div
          style={reduce ? undefined : { y: silkOneY, rotate: silkOneRotate }}
          className="absolute -inset-x-[12%] top-[18%] h-[42vh] opacity-[0.34] will-change-transform"
        >
          <svg
            viewBox="0 0 1440 420"
            preserveAspectRatio="none"
            className={`size-full blur-[22px] ${reduce ? "" : "animate-silk-drift"}`}
          >
            <defs>
              <linearGradient id="silk-ribbon-a" x1="0%" y1="50%" x2="100%" y2="50%">
                <stop offset="0%" stopColor="rgba(143, 208, 255, 0)" />
                <stop offset="28%" stopColor="rgba(143, 208, 255, 0.55)" />
                <stop offset="58%" stopColor="rgba(255, 208, 156, 0.65)" />
                <stop offset="82%" stopColor="rgba(255, 158, 134, 0.45)" />
                <stop offset="100%" stopColor="rgba(209, 146, 194, 0)" />
              </linearGradient>
            </defs>
            <path
              d="M0,210 C240,60 480,350 760,180 C1020,25 1240,290 1440,150 L1440,250 C1230,380 1000,140 740,275 C460,425 220,165 0,295 Z"
              fill="url(#silk-ribbon-a)"
            />
          </svg>
        </motion.div>

        <motion.div
          style={reduce ? undefined : { y: silkTwoY, rotate: silkTwoRotate }}
          className="absolute -inset-x-[12%] bottom-[12%] h-[36vh] opacity-[0.28] will-change-transform"
        >
          <svg
            viewBox="0 0 1440 380"
            preserveAspectRatio="none"
            className={`size-full blur-[26px] ${reduce ? "" : "animate-silk-drift-reverse"}`}
          >
            <defs>
              <linearGradient id="silk-ribbon-b" x1="100%" y1="50%" x2="0%" y2="50%">
                <stop offset="0%" stopColor="rgba(209, 146, 194, 0)" />
                <stop offset="30%" stopColor="rgba(235, 158, 178, 0.5)" />
                <stop offset="60%" stopColor="rgba(255, 212, 168, 0.55)" />
                <stop offset="85%" stopColor="rgba(143, 208, 255, 0.45)" />
                <stop offset="100%" stopColor="rgba(143, 208, 255, 0)" />
              </linearGradient>
            </defs>
            <path
              d="M0,160 C260,310 540,40 820,195 C1090,340 1260,90 1440,210 L1440,295 C1240,185 1060,400 790,265 C510,125 240,365 0,235 Z"
              fill="url(#silk-ribbon-b)"
            />
          </svg>
        </motion.div>
      </div>
    </>
  );
};

export default SunsetScrollBackdrop;
