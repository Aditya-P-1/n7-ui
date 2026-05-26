/**
 * iPhone 13 Pro frame component.
 * Renders a realistic iPhone 13 Pro frame with the proper notch,
 * silver metallic bezel, side buttons, and rounded corners.
 *
 * Usage:
 *   <IPhone13ProFrame>
 *     <img src="/images/card-toni-kross.png" alt="..." className="w-full h-full object-cover" />
 *   </IPhone13ProFrame>
 */

import { ReactNode } from "react";

interface IPhone13ProFrameProps {
  children: ReactNode;
  className?: string;
  width?: number;
  height?: number;
  variant?: "silver" | "black";
  showHomeIndicator?: boolean;
}

export default function IPhone13ProFrame({
  children,
  className = "",
  width = 280,
  height = 580,
  variant = "silver",
  showHomeIndicator = true,
}: IPhone13ProFrameProps) {
  const isBlack = variant === "black";
  const scale = width / 280;
  const radius = 52 * scale;
  const innerRadius = 47 * scale;
  const screenRadius = 42 * scale;
  const innerInset = 5 * scale;
  const screenInset = 11 * scale;
  const buttonBg = isBlack
    ? "linear-gradient(90deg, #050505 0%, #252525 55%, #0A0A0A 100%)"
    : "linear-gradient(90deg, #8B9298 0%, #C8CDD2 55%, #F4F5F6 100%)";

  return (
    <div className={`relative select-none ${className}`} style={{ width, height }}>
      {/* Hardware buttons sit outside the bezel, so the phone wrapper must not clip. */}
      <div
        className="absolute rounded-l-[3px]"
        style={{
          top: 108 * scale,
          left: -4 * scale,
          width: 4 * scale,
          height: 27 * scale,
          background: buttonBg,
          boxShadow: "inset 1px 0 1px rgba(255,255,255,0.6), -1px 1px 2px rgba(0,0,0,0.25)",
        }}
        aria-hidden="true"
      />

      <div
        className="absolute rounded-l-[3px]"
        style={{
          top: 157 * scale,
          left: -5 * scale,
          width: 5 * scale,
          height: 56 * scale,
          background: buttonBg,
          boxShadow: "inset 1px 0 1px rgba(255,255,255,0.6), -1px 1px 2px rgba(0,0,0,0.25)",
        }}
        aria-hidden="true"
      />

      <div
        className="absolute rounded-l-[3px]"
        style={{
          top: 226 * scale,
          left: -5 * scale,
          width: 5 * scale,
          height: 56 * scale,
          background: buttonBg,
          boxShadow: "inset 1px 0 1px rgba(255,255,255,0.6), -1px 1px 2px rgba(0,0,0,0.25)",
        }}
        aria-hidden="true"
      />

      <div
        className="absolute rounded-r-[3px]"
        style={{
          top: 170 * scale,
          right: -5 * scale,
          width: 5 * scale,
          height: 82 * scale,
          background: isBlack
            ? "linear-gradient(90deg, #0A0A0A 0%, #252525 45%, #050505 100%)"
            : "linear-gradient(90deg, #F4F5F6 0%, #C8CDD2 45%, #8B9298 100%)",
          boxShadow: "inset -1px 0 1px rgba(255,255,255,0.55), 1px 1px 2px rgba(0,0,0,0.25)",
        }}
        aria-hidden="true"
      />

      {/* Outer metallic bezel */}
      <div
        className="absolute inset-0"
        style={{
          borderRadius: radius,
          background:
            isBlack
              ? "linear-gradient(145deg, #111 0%, #030303 40%, #232323 72%, #050505 100%)"
              : "linear-gradient(145deg, #F8F8F6 0%, #CDD2D7 26%, #8E969D 49%, #EEF0F2 73%, #9AA1A7 100%)",
          boxShadow:
            isBlack
              ? "0 18px 34px -14px rgba(0,0,0,0.72), inset 0 0 0 1px rgba(255,255,255,0.18), inset 0 0 0 3px rgba(0,0,0,0.86)"
              : "0 32px 70px -16px rgba(0,0,0,0.45), inset 0 0 0 1px rgba(255,255,255,0.72), inset 0 0 0 3px rgba(0,0,0,0.12)",
        }}
      />

      {/* Inner dark bezel ring */}
      <div
        className="absolute"
        style={{
          top: innerInset,
          left: innerInset,
          right: innerInset,
          bottom: innerInset,
          borderRadius: innerRadius,
          background: "#0A0A0A",
        }}
      />

      {/* Screen area */}
      <div
        className="absolute overflow-hidden bg-white"
        style={{
          top: screenInset,
          left: screenInset,
          right: screenInset,
          bottom: screenInset,
          borderRadius: screenRadius,
        }}
      >
        {children}
      </div>

      {/* Notch */}
      <div
        className="absolute left-1/2 -translate-x-1/2 z-30 flex items-center justify-center"
        style={{
          top: screenInset,
          width: 116 * scale,
          height: 31 * scale,
          background: "#050505",
          borderRadius: `0 0 ${18 * scale}px ${18 * scale}px`,
          boxShadow: "0 1px 0 rgba(255,255,255,0.06)",
        }}
      >
        {/* Speaker */}
        <div
          className="rounded-full bg-[#262A2F] shadow-inner"
          style={{ width: 39 * scale, height: 4 * scale, marginRight: 12 * scale }}
        />
        {/* Camera */}
        <div
          className="flex items-center justify-center rounded-full border border-[#30363d] bg-[#111827]"
          style={{ width: 11 * scale, height: 11 * scale }}
        >
          <div className="rounded-full bg-[#0B2E5C]" style={{ width: 5 * scale, height: 5 * scale }} />
        </div>
      </div>

      {/* Home indicator bar */}
      {showHomeIndicator ? (
        <div
          className="absolute left-1/2 z-30 -translate-x-1/2 rounded-full bg-black/25"
          style={{ bottom: 18 * scale, width: 104 * scale, height: 4 * scale }}
        />
      ) : null}
    </div>
  );
}
