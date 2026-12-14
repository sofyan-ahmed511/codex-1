'use client';

import React from 'react';

export function AboutArchitectureVisual({ itemId }: { itemId: string | null }) {
  switch (itemId) {
    case 'studio-overview':
      return (
        <svg viewBox="0 0 320 132" fill="none" className="w-full h-full" aria-hidden="true">
          <rect x="24" y="16" width="272" height="100" rx="10" fill="#111623" stroke="rgba(255,255,255,0.12)" />
          <rect x="38" y="30" width="96" height="72" rx="8" fill="#141B2D" stroke="rgba(53,99,255,0.45)" />
          <rect x="48" y="42" width="54" height="7" rx="3.5" fill="rgba(255,255,255,0.9)" />
          <rect x="48" y="55" width="74" height="5" rx="2.5" fill="rgba(255,255,255,0.28)" />
          <rect x="48" y="65" width="62" height="5" rx="2.5" fill="rgba(255,255,255,0.18)" />
          <rect x="48" y="79" width="44" height="12" rx="6" fill="#3563FF" />
          <rect x="148" y="30" width="62" height="32" rx="6" fill="rgba(53,99,255,0.16)" stroke="rgba(53,99,255,0.4)" />
          <rect x="158" y="40" width="32" height="7" rx="3.5" fill="#0EA5E9" />
          <rect x="158" y="51" width="42" height="4" rx="2" fill="rgba(255,255,255,0.35)" />
          <rect x="220" y="30" width="62" height="32" rx="6" fill="rgba(255,255,255,0.06)" />
          <rect x="230" y="40" width="28" height="7" rx="3.5" fill="rgba(255,255,255,0.85)" />
          <rect x="230" y="51" width="40" height="4" rx="2" fill="rgba(255,255,255,0.28)" />
          <rect x="148" y="70" width="134" height="32" rx="6" fill="rgba(255,255,255,0.05)" />
          <path d="M164 90L192 80L220 86L252 76L268 82" stroke="#0EA5E9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="252" cy="76" r="3" fill="#3563FF" />
        </svg>
      );

    case 'delivery-process':
      return (
        <svg viewBox="0 0 320 132" fill="none" className="w-full h-full" aria-hidden="true">
          <path d="M56 66H264" stroke="rgba(53,99,255,0.45)" strokeWidth="1.5" strokeDasharray="4 4" />
          <rect x="26" y="34" width="54" height="64" rx="8" fill="#111623" stroke="rgba(255,255,255,0.14)" />
          <rect x="36" y="46" width="18" height="6" rx="3" fill="#0EA5E9" />
          <rect x="36" y="59" width="34" height="5" rx="2.5" fill="rgba(255,255,255,0.65)" />
          <rect x="36" y="70" width="26" height="5" rx="2.5" fill="rgba(255,255,255,0.22)" />

          <rect x="97" y="28" width="56" height="76" rx="8" fill="#141B2D" stroke="#3563FF" strokeWidth="1.3" />
          <rect x="107" y="41" width="18" height="6" rx="3" fill="#3563FF" />
          <rect x="107" y="54" width="36" height="6" rx="3" fill="rgba(255,255,255,0.88)" />
          <rect x="107" y="66" width="28" height="5" rx="2.5" fill="rgba(255,255,255,0.28)" />
          <rect x="107" y="80" width="36" height="10" rx="5" fill="rgba(53,99,255,0.3)" />

          <rect x="170" y="34" width="54" height="64" rx="8" fill="#111623" stroke="rgba(255,255,255,0.14)" />
          <rect x="180" y="46" width="18" height="6" rx="3" fill="#3563FF" />
          <rect x="180" y="59" width="34" height="5" rx="2.5" fill="rgba(255,255,255,0.65)" />
          <rect x="180" y="70" width="24" height="5" rx="2.5" fill="rgba(255,255,255,0.22)" />

          <rect x="240" y="34" width="54" height="64" rx="8" fill="#111623" stroke="rgba(14,165,233,0.45)" />
          <rect x="250" y="46" width="18" height="6" rx="3" fill="#0EA5E9" />
          <rect x="250" y="59" width="34" height="5" rx="2.5" fill="rgba(255,255,255,0.82)" />
          <rect x="250" y="70" width="28" height="5" rx="2.5" fill="rgba(53,99,255,0.65)" />
        </svg>
      );

    case 'pricing-estimator':
      return (
        <svg viewBox="0 0 320 132" fill="none" className="w-full h-full" aria-hidden="true">
          <rect x="28" y="28" width="76" height="86" rx="8" fill="#111623" stroke="rgba(255,255,255,0.12)" />
          <rect x="38" y="40" width="32" height="5" rx="2.5" fill="rgba(255,255,255,0.35)" />
          <rect x="38" y="52" width="44" height="9" rx="3" fill="rgba(255,255,255,0.75)" />
          <rect x="38" y="70" width="56" height="4" rx="2" fill="rgba(255,255,255,0.18)" />
          <rect x="38" y="80" width="48" height="4" rx="2" fill="rgba(255,255,255,0.18)" />
          <rect x="38" y="94" width="56" height="10" rx="5" fill="rgba(255,255,255,0.1)" />

          <rect x="118" y="14" width="84" height="104" rx="9" fill="#151D31" stroke="#3563FF" strokeWidth="1.4" />
          <rect x="130" y="26" width="36" height="5" rx="2.5" fill="#0EA5E9" />
          <rect x="130" y="38" width="52" height="11" rx="3" fill="#FFFFFF" />
          <rect x="130" y="58" width="60" height="5" rx="2.5" fill="rgba(255,255,255,0.35)" />
          <rect x="130" y="69" width="54" height="5" rx="2.5" fill="rgba(255,255,255,0.28)" />
          <rect x="130" y="80" width="58" height="5" rx="2.5" fill="rgba(255,255,255,0.22)" />
          <rect x="130" y="94" width="60" height="14" rx="7" fill="#3563FF" />

          <rect x="216" y="28" width="76" height="86" rx="8" fill="#111623" stroke="rgba(255,255,255,0.12)" />
          <rect x="226" y="40" width="36" height="5" rx="2.5" fill="#3563FF" />
          <rect x="226" y="52" width="48" height="9" rx="3" fill="rgba(255,255,255,0.8)" />
          <rect x="226" y="70" width="56" height="4" rx="2" fill="rgba(255,255,255,0.18)" />
          <rect x="226" y="80" width="46" height="4" rx="2" fill="rgba(255,255,255,0.18)" />
          <rect x="226" y="94" width="56" height="10" rx="5" fill="rgba(14,165,233,0.25)" />
        </svg>
      );

    case 'careers':
      return (
        <svg viewBox="0 0 320 132" fill="none" className="w-full h-full" aria-hidden="true">
          <rect x="30" y="18" width="260" height="28" rx="7" fill="#141A29" stroke="rgba(53,99,255,0.45)" />
          <rect x="44" y="29" width="84" height="6" rx="3" fill="rgba(255,255,255,0.88)" />
          <rect x="234" y="26" width="42" height="12" rx="6" fill="#3563FF" />

          <rect x="30" y="54" width="260" height="28" rx="7" fill="#111623" stroke="rgba(255,255,255,0.12)" />
          <rect x="44" y="65" width="102" height="6" rx="3" fill="rgba(255,255,255,0.65)" />
          <rect x="234" y="62" width="42" height="12" rx="6" fill="rgba(14,165,233,0.28)" />

          <rect x="30" y="90" width="260" height="28" rx="7" fill="#111623" stroke="rgba(255,255,255,0.12)" />
          <rect x="44" y="101" width="76" height="6" rx="3" fill="rgba(255,255,255,0.55)" />
          <rect x="234" y="98" width="42" height="12" rx="6" fill="rgba(255,255,255,0.12)" />
        </svg>
      );

    case 'insights':
      return (
        <svg viewBox="0 0 320 132" fill="none" className="w-full h-full" aria-hidden="true">
          <rect x="28" y="16" width="160" height="100" rx="9" fill="#141A29" stroke="rgba(53,99,255,0.42)" />
          <rect x="40" y="28" width="136" height="42" rx="6" fill="rgba(53,99,255,0.16)" />
          <path d="M52 56L84 42L116 54L154 36" stroke="#0EA5E9" strokeWidth="2" strokeLinecap="round" />
          <rect x="40" y="79" width="104" height="7" rx="3.5" fill="rgba(255,255,255,0.88)" />
          <rect x="40" y="92" width="124" height="5" rx="2.5" fill="rgba(255,255,255,0.28)" />
          <rect x="40" y="102" width="84" height="5" rx="2.5" fill="rgba(255,255,255,0.18)" />

          <rect x="198" y="16" width="94" height="46" rx="8" fill="#111623" stroke="rgba(255,255,255,0.12)" />
          <rect x="210" y="28" width="38" height="5" rx="2.5" fill="#3563FF" />
          <rect x="210" y="39" width="68" height="5" rx="2.5" fill="rgba(255,255,255,0.65)" />
          <rect x="210" y="49" width="52" height="4" rx="2" fill="rgba(255,255,255,0.22)" />

          <rect x="198" y="70" width="94" height="46" rx="8" fill="#111623" stroke="rgba(255,255,255,0.12)" />
          <rect x="210" y="82" width="38" height="5" rx="2.5" fill="#0EA5E9" />
          <rect x="210" y="93" width="68" height="5" rx="2.5" fill="rgba(255,255,255,0.65)" />
          <rect x="210" y="103" width="44" height="4" rx="2" fill="rgba(255,255,255,0.22)" />
        </svg>
      );

    case 'contact':
      return (
        <svg viewBox="0 0 320 132" fill="none" className="w-full h-full" aria-hidden="true">
          <rect x="32" y="18" width="144" height="96" rx="9" fill="#111623" stroke="rgba(255,255,255,0.12)" />
          <rect x="44" y="30" width="62" height="6" rx="3" fill="rgba(255,255,255,0.8)" />
          <rect x="44" y="44" width="120" height="16" rx="5" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.1)" />
          <rect x="44" y="66" width="120" height="16" rx="5" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.1)" />
          <rect x="44" y="89" width="68" height="14" rx="7" fill="#3563FF" />

          <rect x="188" y="18" width="100" height="44" rx="9" fill="#141A29" stroke="#3563FF" strokeWidth="1.2" />
          <rect x="200" y="30" width="44" height="5" rx="2.5" fill="#0EA5E9" />
          <rect x="200" y="41" width="74" height="6" rx="3" fill="rgba(255,255,255,0.82)" />

          <rect x="188" y="70" width="100" height="44" rx="9" fill="#111623" stroke="rgba(255,255,255,0.12)" />
          <rect x="200" y="82" width="40" height="5" rx="2.5" fill="#3563FF" />
          <rect x="200" y="93" width="66" height="6" rx="3" fill="rgba(255,255,255,0.65)" />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 320 132" fill="none" className="w-full h-full" aria-hidden="true">
          <rect x="28" y="16" width="264" height="100" rx="10" fill="#111623" stroke="rgba(255,255,255,0.12)" />
          <path d="M56 84C88 42 132 42 160 66C188 90 232 90 264 46" stroke="#3563FF" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="160" cy="66" r="5" fill="#0EA5E9" />
          <circle cx="56" cy="84" r="3.5" fill="#3563FF" />
          <circle cx="264" cy="46" r="3.5" fill="#38BDF8" />
          <rect x="46" y="28" width="74" height="6" rx="3" fill="rgba(255,255,255,0.8)" />
          <rect x="46" y="98" width="112" height="5" rx="2.5" fill="rgba(255,255,255,0.2)" />
          <rect x="214" y="98" width="60" height="5" rx="2.5" fill="rgba(53,99,255,0.5)" />
        </svg>
      );
  }
}
