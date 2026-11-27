import React from 'react';

interface TenderPipelineSvgProps {
  className?: string;
  glowId?: string;
}

export function TenderPipelineSvg({
  className = 'w-full h-auto',
  glowId = 'tender-arch',
}: TenderPipelineSvgProps) {
  const gId = (name: string) => `${glowId}-${name}`;

  return (
    <div className={`relative overflow-hidden select-none ${className}`}>
      <svg
        viewBox="0 0 940 480"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto max-w-full drop-shadow-xl"
        preserveAspectRatio="xMidYMid meet"
        aria-labelledby={gId('title')}
        role="img"
      >
        <title id={gId('title')}>
          Institutional Tender Architecture, Sealed Cryptographic Bidding & AI Scoring Pipeline
        </title>
        <desc>
          Authoritative visual architecture showing BOQ ingestion, time-locked sealed envelope encryption,
          AI normalization matrix, and cryptographic hash audit trail verification.
        </desc>

        <defs>
          {/* Linear Gradients for Cards */}
          <linearGradient id={gId('cardGrad1')} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0E2248" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#071224" stopOpacity="0.98" />
          </linearGradient>

          <linearGradient id={gId('cardGrad2')} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#142C5C" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#0A1833" stopOpacity="0.98" />
          </linearGradient>

          <linearGradient id={gId('accentSky')} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#0EA5E9" />
          </linearGradient>

          <linearGradient id={gId('accentEmerald')} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#34D399" />
            <stop offset="100%" stopColor="#10B981" />
          </linearGradient>

          <linearGradient id={gId('accentAmber')} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FBBF24" />
            <stop offset="100%" stopColor="#F59E0B" />
          </linearGradient>

          <linearGradient id={gId('accentIndigo')} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#818CF8" />
            <stop offset="100%" stopColor="#6366F1" />
          </linearGradient>

          {/* Glow Filters */}
          <filter id={gId('glow')} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id={gId('subtleGlow')} x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Pattern */}
          <pattern id={gId('diagGrid')} width="30" height="30" patternUnits="userSpaceOnUse">
            <path d="M 0 30 L 30 0 M 0 0 L 30 30" stroke="#38BDF8" strokeOpacity="0.04" strokeWidth="0.8" />
          </pattern>
        </defs>

        {/* Backdrop Panel */}
        <rect width="940" height="480" rx="16" fill="#091428" />
        <rect width="940" height="480" rx="16" fill={`url(#${gId('diagGrid')})`} />
        <rect width="940" height="480" rx="16" stroke="#1E293B" strokeWidth="1.5" />

        {/* Top Header Banner in Architecture Diagram */}
        <g transform="translate(40, 32)">
          <rect x="0" y="0" width="860" height="44" rx="8" fill="#07101E" stroke="#1E293B" strokeWidth="1" />
          <circle cx="20" cy="22" r="5" fill="#38BDF8" filter={`url(#${gId('glow')})`} />
          <text x="36" y="26" fill="#E2E8F0" fontSize="12" fontFamily="sans-serif" fontWeight="700">
            HMF ENTERPRISE TENDER & PROCUREMENT WORKFLOW ARCHITECTURE
          </text>
          <rect x="670" y="10" width="176" height="24" rx="12" fill="#0F224A" stroke="#38BDF8" strokeWidth="0.8" />
          <circle cx="682" cy="22" r="3" fill="#10B981" />
          <text x="692" y="26" fill="#38BDF8" fontSize="10" fontFamily="monospace" fontWeight="600">
            AUDIT VERIFIED · 100%
          </text>
        </g>

        {/* Connecting Data Highway (Horizontal Pipeline) */}
        <line x1="220" y1="230" x2="260" y2="230" stroke="#38BDF8" strokeWidth="2" strokeDasharray="4 4" opacity="0.6" />
        <line x1="440" y1="230" x2="480" y2="230" stroke="#38BDF8" strokeWidth="2" strokeDasharray="4 4" opacity="0.6" />
        <line x1="660" y1="230" x2="700" y2="230" stroke="#38BDF8" strokeWidth="2" strokeDasharray="4 4" opacity="0.6" />

        {/* Animated Flow Particles between stages */}
        <circle cx="240" cy="230" r="3" fill="#38BDF8" filter={`url(#${gId('glow')})`}>
          <animate attributeName="cx" values="220;260" dur="1.8s" repeatCount="indefinite" />
        </circle>
        <circle cx="460" cy="230" r="3" fill="#818CF8" filter={`url(#${gId('glow')})`}>
          <animate attributeName="cx" values="440;480" dur="1.8s" repeatCount="indefinite" />
        </circle>
        <circle cx="680" cy="230" r="3" fill="#34D399" filter={`url(#${gId('glow')})`}>
          <animate attributeName="cx" values="660;700" dur="1.8s" repeatCount="indefinite" />
        </circle>

        {/* ============================================================== */}
        {/* STAGE 1: BOQ INGESTION & TENDER SPEC DEFINITION                */}
        {/* ============================================================== */}
        <g transform="translate(40, 100)">
          {/* Card Border & Background */}
          <rect
            x="0"
            y="0"
            width="180"
            height="260"
            rx="12"
            fill={`url(#${gId('cardGrad1')})`}
            stroke="#38BDF8"
            strokeWidth="1.2"
          />

          {/* Step Pill */}
          <rect x="14" y="14" width="70" height="20" rx="4" fill="#0284C7" fillOpacity="0.25" stroke="#38BDF8" strokeWidth="0.8" />
          <text x="22" y="28" fill="#38BDF8" fontSize="9" fontFamily="monospace" fontWeight="700">
            STAGE 01
          </text>

          {/* Title */}
          <text x="14" y="56" fill="#F8FAFC" fontSize="13" fontFamily="sans-serif" fontWeight="700">
            BOQ & Specs
          </text>
          <text x="14" y="72" fill="#94A3B8" fontSize="9.5" fontFamily="sans-serif">
            Digital Ingestion
          </text>

          {/* Graphic: Structured Document / BOQ Table */}
          <g transform="translate(14, 88)">
            <rect x="0" y="0" width="152" height="96" rx="6" fill="#08152D" stroke="#1E293B" strokeWidth="1" />
            {/* Table Header */}
            <rect x="0" y="0" width="152" height="20" rx="6" fill="#0F2248" />
            <text x="8" y="14" fill="#38BDF8" fontSize="8" fontFamily="monospace">ITEM</text>
            <text x="60" y="14" fill="#94A3B8" fontSize="8" fontFamily="monospace">QTY</text>
            <text x="100" y="14" fill="#94A3B8" fontSize="8" fontFamily="monospace">SPEC</text>

            {/* Row 1 */}
            <line x1="0" y1="36" x2="152" y2="36" stroke="#1E293B" strokeWidth="0.8" />
            <text x="8" y="30" fill="#E2E8F0" fontSize="8" fontFamily="monospace">01. Server Rack</text>
            <text x="60" y="30" fill="#38BDF8" fontSize="8" fontFamily="monospace">12U</text>
            <text x="100" y="30" fill="#10B981" fontSize="8" fontFamily="monospace">ISO-9001</text>

            {/* Row 2 */}
            <line x1="0" y1="56" x2="152" y2="56" stroke="#1E293B" strokeWidth="0.8" />
            <text x="8" y="50" fill="#E2E8F0" fontSize="8" fontFamily="monospace">02. Fiber Switch</text>
            <text x="60" y="50" fill="#38BDF8" fontSize="8" fontFamily="monospace">48p</text>
            <text x="100" y="50" fill="#10B981" fontSize="8" fontFamily="monospace">10GbE</text>

            {/* Row 3 */}
            <line x1="0" y1="76" x2="152" y2="76" stroke="#1E293B" strokeWidth="0.8" />
            <text x="8" y="70" fill="#E2E8F0" fontSize="8" fontFamily="monospace">03. Dual UPS</text>
            <text x="60" y="70" fill="#38BDF8" fontSize="8" fontFamily="monospace">3kVA</text>
            <text x="100" y="70" fill="#10B981" fontSize="8" fontFamily="monospace">Online</text>

            {/* Auto Parse Badge */}
            <circle cx="12" cy="86" r="3" fill="#10B981" />
            <text x="20" y="89" fill="#94A3B8" fontSize="7.5" fontFamily="sans-serif">
              Auto-parsed from PDF/Excel
            </text>
          </g>

          {/* Bottom Feature Pill */}
          <g transform="translate(14, 204)">
            <rect x="0" y="0" width="152" height="42" rx="6" fill="#0A1832" stroke="#1E3A8A" strokeWidth="0.8" />
            <text x="8" y="16" fill="#38BDF8" fontSize="8.5" fontFamily="monospace" fontWeight="600">
              SHA-256 SPEC SEED
            </text>
            <text x="8" y="30" fill="#64748B" fontSize="8" fontFamily="monospace">
              0x8a9f...e41c (Verified)
            </text>
          </g>
        </g>

        {/* ============================================================== */}
        {/* STAGE 2: SEALED ENVELOPE TIME-LOCKED ENCRYPTION               */}
        {/* ============================================================== */}
        <g transform="translate(260, 100)">
          <rect
            x="0"
            y="0"
            width="180"
            height="260"
            rx="12"
            fill={`url(#${gId('cardGrad1')})`}
            stroke="#F59E0B"
            strokeWidth="1.2"
          />

          {/* Step Pill */}
          <rect x="14" y="14" width="70" height="20" rx="4" fill="#D97706" fillOpacity="0.25" stroke="#F59E0B" strokeWidth="0.8" />
          <text x="22" y="28" fill="#FBBF24" fontSize="9" fontFamily="monospace" fontWeight="700">
            STAGE 02
          </text>

          {/* Title */}
          <text x="14" y="56" fill="#F8FAFC" fontSize="13" fontFamily="sans-serif" fontWeight="700">
            Sealed Bidding
          </text>
          <text x="14" y="72" fill="#94A3B8" fontSize="9.5" fontFamily="sans-serif">
            Time-Locked Cryptography
          </text>

          {/* Graphic: Sealed Cryptographic Vault Box */}
          <g transform="translate(14, 88)">
            <rect x="0" y="0" width="152" height="96" rx="6" fill="#141E33" stroke="#B45309" strokeWidth="1" />

            {/* Time-Lock Envelope Graphic */}
            <rect x="18" y="14" width="116" height="52" rx="4" fill="#1E293B" stroke="#F59E0B" strokeWidth="1.2" />
            <path d="M 18 14 L 76 44 L 134 14" stroke="#F59E0B" strokeWidth="1.2" fill="none" />

            {/* Glowing Padlock Icon */}
            <circle cx="76" cy="40" r="10" fill="#0F172A" stroke="#F59E0B" strokeWidth="1.2" filter={`url(#${gId('glow')})`} />
            <path d="M 73 38 L 73 35 C 73 33.3 74.3 32 76 32 C 77.7 32 79 33.3 79 35 L 79 38" stroke="#FBBF24" strokeWidth="1" fill="none" />
            <rect x="72" y="38" width="8" height="6" rx="1" fill="#F59E0B" />

            <text x="76" y="80" textAnchor="middle" fill="#FBBF24" fontSize="8" fontFamily="monospace" fontWeight="700">
              AES-256 GCM SEAL
            </text>
            <text x="76" y="90" textAnchor="middle" fill="#94A3B8" fontSize="7" fontFamily="monospace">
              OPEN: 2026-11-20 10:00 AST
            </text>
          </g>

          {/* Bottom Feature Pill */}
          <g transform="translate(14, 204)">
            <rect x="0" y="0" width="152" height="42" rx="6" fill="#1C180C" stroke="#78350F" strokeWidth="0.8" />
            <text x="8" y="16" fill="#FBBF24" fontSize="8.5" fontFamily="monospace" fontWeight="600">
              ZERO-KNOWLEDGE PROOF
            </text>
            <text x="8" y="30" fill="#94A3B8" fontSize="8" fontFamily="monospace">
              Tamper seal unbroken
            </text>
          </g>
        </g>

        {/* ============================================================== */}
        {/* STAGE 3: AI SCORING & COMPLIANCE NORMALIZATION                */}
        {/* ============================================================== */}
        <g transform="translate(480, 100)">
          <rect
            x="0"
            y="0"
            width="180"
            height="260"
            rx="12"
            fill={`url(#${gId('cardGrad1')})`}
            stroke="#818CF8"
            strokeWidth="1.2"
          />

          {/* Step Pill */}
          <rect x="14" y="14" width="70" height="20" rx="4" fill="#4338CA" fillOpacity="0.25" stroke="#818CF8" strokeWidth="0.8" />
          <text x="22" y="28" fill="#A5B4FC" fontSize="9" fontFamily="monospace" fontWeight="700">
            STAGE 03
          </text>

          {/* Title */}
          <text x="14" y="56" fill="#F8FAFC" fontSize="13" fontFamily="sans-serif" fontWeight="700">
            AI Normalization
          </text>
          <text x="14" y="72" fill="#94A3B8" fontSize="9.5" fontFamily="sans-serif">
            Scoring & Compliance Matrix
          </text>

          {/* Graphic: Algorithmic Comparative Scoring Bars */}
          <g transform="translate(14, 88)">
            <rect x="0" y="0" width="152" height="96" rx="6" fill="#0C142A" stroke="#1E293B" strokeWidth="1" />

            {/* Vendor A Bar */}
            <text x="8" y="20" fill="#E2E8F0" fontSize="8" fontFamily="sans-serif">Bidder #01 (HMF Cloud)</text>
            <rect x="8" y="24" width="136" height="8" rx="4" fill="#1E293B" />
            <rect x="8" y="24" width="124" height="8" rx="4" fill="url(#tender-arch-accentSky)" />
            <text x="108" y="18" fill="#38BDF8" fontSize="7.5" fontFamily="monospace" fontWeight="700">96.8%</text>

            {/* Vendor B Bar */}
            <text x="8" y="46" fill="#94A3B8" fontSize="8" fontFamily="sans-serif">Bidder #02 (Vendor B)</text>
            <rect x="8" y="50" width="136" height="8" rx="4" fill="#1E293B" />
            <rect x="8" y="50" width="102" height="8" rx="4" fill="#6366F1" />
            <text x="108" y="44" fill="#818CF8" fontSize="7.5" fontFamily="monospace" fontWeight="700">84.2%</text>

            {/* Vendor C Bar */}
            <text x="8" y="72" fill="#94A3B8" fontSize="8" fontFamily="sans-serif">Bidder #03 (Vendor C)</text>
            <rect x="8" y="76" width="136" height="8" rx="4" fill="#1E293B" />
            <rect x="8" y="76" width="86" height="8" rx="4" fill="#475569" />
            <text x="108" y="70" fill="#94A3B8" fontSize="7.5" fontFamily="monospace" fontWeight="700">71.0%</text>

            {/* Anomaly check badge */}
            <circle cx="12" cy="89" r="2.5" fill="#34D399" />
            <text x="18" y="91" fill="#34D399" fontSize="7" fontFamily="sans-serif">
              Collusion detection: Clean
            </text>
          </g>

          {/* Bottom Feature Pill */}
          <g transform="translate(14, 204)">
            <rect x="0" y="0" width="152" height="42" rx="6" fill="#121832" stroke="#3730A3" strokeWidth="0.8" />
            <text x="8" y="16" fill="#A5B4FC" fontSize="8.5" fontFamily="monospace" fontWeight="600">
              MULTI-PARAM RANKING
            </text>
            <text x="8" y="30" fill="#94A3B8" fontSize="8" fontFamily="monospace">
              Financial + Tech Weighting
            </text>
          </g>
        </g>

        {/* ============================================================== */}
        {/* STAGE 4: CRYPTOGRAPHIC AUDIT TRAIL & AWARDING                 */}
        {/* ============================================================== */}
        <g transform="translate(700, 100)">
          <rect
            x="0"
            y="0"
            width="200"
            height="260"
            rx="12"
            fill={`url(#${gId('cardGrad1')})`}
            stroke="#10B981"
            strokeWidth="1.2"
          />

          {/* Step Pill */}
          <rect x="14" y="14" width="70" height="20" rx="4" fill="#065F46" fillOpacity="0.25" stroke="#10B981" strokeWidth="0.8" />
          <text x="22" y="28" fill="#34D399" fontSize="9" fontFamily="monospace" fontWeight="700">
            STAGE 04
          </text>

          {/* Title */}
          <text x="14" y="56" fill="#F8FAFC" fontSize="13" fontFamily="sans-serif" fontWeight="700">
            Award & Ledger
          </text>
          <text x="14" y="72" fill="#94A3B8" fontSize="9.5" fontFamily="sans-serif">
            Immutable Audit Trail
          </text>

          {/* Graphic: Official Awarding Seal & Hash Blocks */}
          <g transform="translate(14, 88)">
            <rect x="0" y="0" width="172" height="96" rx="6" fill="#091E1E" stroke="#047857" strokeWidth="1" />

            {/* Official Institutional Award Medal */}
            <g transform="translate(26, 40)">
              <circle cx="0" cy="0" r="18" fill="#064E3B" stroke="#10B981" strokeWidth="1.5" filter={`url(#${gId('glow')})`} />
              <path d="M -6 0 L -2 4 L 7 -5" stroke="#34D399" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </g>

            <g transform="translate(56, 18)">
              <text x="0" y="10" fill="#34D399" fontSize="9" fontFamily="monospace" fontWeight="700">
                OFFICIAL AWARD
              </text>
              <text x="0" y="22" fill="#E2E8F0" fontSize="8" fontFamily="sans-serif">
                Approved by Committee
              </text>
              <text x="0" y="34" fill="#6EE7B7" fontSize="7.5" fontFamily="monospace">
                Tender ID: #YE-2026-92
              </text>
            </g>

            {/* Hash Ledger Nodes */}
            <g transform="translate(10, 68)">
              <rect x="0" y="0" width="152" height="20" rx="4" fill="#042F2E" stroke="#059669" strokeWidth="0.8" />
              <text x="6" y="13" fill="#6EE7B7" fontSize="7.5" fontFamily="monospace">
                BLOCK HASH: 0x7FA2...9C3D
              </text>
            </g>
          </g>

          {/* Bottom Feature Pill */}
          <g transform="translate(14, 204)">
            <rect x="0" y="0" width="172" height="42" rx="6" fill="#062C24" stroke="#047857" strokeWidth="0.8" />
            <text x="8" y="16" fill="#34D399" fontSize="8.5" fontFamily="monospace" fontWeight="600">
              TAMPER-PROOF DISPATCH
            </text>
            <text x="8" y="30" fill="#A7F3D0" fontSize="8" fontFamily="monospace">
              Legal Tender Enforceability
            </text>
          </g>
        </g>

        {/* ============================================================== */}
        {/* BOTTOM METRIC STRIP (Speed, Integrity, Governance)            */}
        {/* ============================================================== */}
        <g transform="translate(40, 386)">
          <rect x="0" y="0" width="860" height="66" rx="10" fill="#060E1A" stroke="#1E293B" strokeWidth="1" />

          {/* Metric 1 */}
          <g transform="translate(30, 16)">
            <text x="0" y="14" fill="#38BDF8" fontSize="14" fontFamily="monospace" fontWeight="700">
              &lt; 100ms
            </text>
            <text x="0" y="32" fill="#94A3B8" fontSize="9.5" fontFamily="sans-serif">
              Instant BOQ Ingestion & Parsing
            </text>
          </g>

          <line x1="280" y1="12" x2="280" y2="54" stroke="#1E293B" strokeWidth="1" />

          {/* Metric 2 */}
          <g transform="translate(310, 16)">
            <text x="0" y="14" fill="#FBBF24" fontSize="14" fontFamily="monospace" fontWeight="700">
              256-Bit Key
            </text>
            <text x="0" y="32" fill="#94A3B8" fontSize="9.5" fontFamily="sans-serif">
              Cryptographic Envelopes Sealed
            </text>
          </g>

          <line x1="570" y1="12" x2="570" y2="54" stroke="#1E293B" strokeWidth="1" />

          {/* Metric 3 */}
          <g transform="translate(600, 16)">
            <text x="0" y="14" fill="#34D399" fontSize="14" fontFamily="monospace" fontWeight="700">
              100% Audit
            </text>
            <text x="0" y="32" fill="#94A3B8" fontSize="9.5" fontFamily="sans-serif">
              Zero Bid Leakage & Full Transparency
            </text>
          </g>
        </g>
      </svg>
    </div>
  );
}
