import React, { useId } from 'react';

interface CodexMarkProps {
  className?: string;
}

/**
 * Authentic Codex 3D Origami Faceted C-Prism Mark in Sky-Cyan to Cobalt-Blue.
 */
export function CodexMark({ className = 'w-full h-full' }: CodexMarkProps) {
  const uid = useId().replace(/:/g, '');

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <linearGradient id={`${uid}-sky`} x1="18" y1="14" x2="80" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="50%" stopColor="#0EA5E9" />
          <stop offset="100%" stopColor="#0066FF" />
        </linearGradient>

        <linearGradient id={`${uid}-cobalt`} x1="18" y1="52" x2="80" y2="86" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0284C7" />
          <stop offset="50%" stopColor="#3563FF" />
          <stop offset="100%" stopColor="#1E40AF" />
        </linearGradient>

        <linearGradient id={`${uid}-core`} x1="56" y1="40" x2="78" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#3563FF" />
        </linearGradient>

        <linearGradient id={`${uid}-topHi`} x1="20" y1="16" x2="72" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
        </linearGradient>

        <linearGradient id={`${uid}-botHi`} x1="24" y1="64" x2="74" y2="84" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#BAE6FD" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#0066FF" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Upper C Origami Facet */}
      <path
        d="M 80 27 L 50 12 L 20 29 L 20 55 L 35 45 L 35 37 L 50 29 L 69 39 Z"
        fill={`url(#${uid}-sky)`}
      />
      <path
        d="M 20 29 L 50 12 L 78 26 L 68 37 L 50 24 L 27 36 Z"
        fill={`url(#${uid}-topHi)`}
        opacity="0.75"
      />

      {/* Lower C Origami Facet */}
      <path
        d="M 80 73 L 50 88 L 20 71 L 20 55 L 35 45 L 35 63 L 50 71 L 69 61 Z"
        fill={`url(#${uid}-cobalt)`}
      />
      <path
        d="M 20 71 L 50 88 L 78 74 L 68 63 L 50 76 L 27 64 Z"
        fill={`url(#${uid}-botHi)`}
        opacity="0.75"
      />

      {/* Diagonal Origami Spine Miter Shadow */}
      <path
        d="M 20 55 L 35 45 L 35 51 L 20 61 Z"
        fill="#0B224B"
        opacity="0.34"
      />

      {/* Precision Core Diamond Node inside Aperture */}
      <path
        d="M 56 50 L 67 40 L 78 50 L 67 60 Z"
        fill={`url(#${uid}-core)`}
      />
      <path
        d="M 56 50 L 67 40 L 78 50 L 67 50 Z"
        fill="#FFFFFF"
        opacity="0.22"
      />
    </svg>
  );
}
