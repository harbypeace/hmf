import React from 'react';

interface HeroTechNetworkSvgProps {
  className?: string;
  glowId?: string;
}

export function HeroTechNetworkSvg({
  className = 'w-full h-auto',
  glowId = 'hero-tech',
}: HeroTechNetworkSvgProps) {
  const gId = (name: string) => `${glowId}-${name}`;

  return (
    <div className={`relative overflow-hidden select-none ${className}`}>
      <svg
        viewBox="0 0 800 500"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto max-w-full drop-shadow-2xl"
        preserveAspectRatio="xMidYMid meet"
        aria-labelledby={gId('title')}
        role="img"
      >
        <title id={gId('title')}>Distributed Cloud AI & Neural Network Infrastructure</title>
        <desc>
          Architectural illustration representing distributed cloud edge nodes, secure API routing,
          neural tensor computing cores, and encrypted data bus pipelines.
        </desc>

        <defs>
          {/* Ambient Radial Backlights */}
          <radialGradient
            id={gId('coreGlow')}
            cx="50%"
            cy="50%"
            r="50%"
            fx="50%"
            fy="50%"
          >
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.35" />
            <stop offset="45%" stopColor="#0EA5E9" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#0B1933" stopOpacity="0" />
          </radialGradient>

          <radialGradient
            id={gId('edgeGlowA')}
            cx="50%"
            cy="50%"
            r="50%"
            fx="50%"
            fy="50%"
          >
            <stop offset="0%" stopColor="#6366F1" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#0F172A" stopOpacity="0" />
          </radialGradient>

          <radialGradient
            id={gId('edgeGlowB')}
            cx="50%"
            cy="50%"
            r="50%"
            fx="50%"
            fy="50%"
          >
            <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#0F172A" stopOpacity="0" />
          </radialGradient>

          {/* Gradients for Nodes and Buses */}
          <linearGradient id={gId('accentLinear')} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="50%" stopColor="#0284C7" />
            <stop offset="100%" stopColor="#6366F1" />
          </linearGradient>

          <linearGradient id={gId('cardGradient')} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0F224A" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#071224" stopOpacity="0.95" />
          </linearGradient>

          <linearGradient id={gId('busLinear1')} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.1" />
            <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#818CF8" stopOpacity="0.2" />
          </linearGradient>

          {/* Glow Filters */}
          <filter id={gId('glow')} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id={gId('intenseGlow')} x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="7" result="blur1" />
            <feGaussianBlur stdDeviation="2" result="blur2" />
            <feMerge>
              <feMergeNode in="blur1" />
              <feMergeNode in="blur2" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Grid Pattern */}
          <pattern id={gId('techGrid')} width="40" height="40" patternUnits="userSpaceOnUse">
            <line x1="0" y1="0" x2="40" y2="0" stroke="#38BDF8" strokeOpacity="0.06" strokeWidth="1" />
            <line x1="0" y1="0" x2="0" y2="40" stroke="#38BDF8" strokeOpacity="0.06" strokeWidth="1" />
            <circle cx="40" cy="40" r="1" fill="#38BDF8" fillOpacity="0.15" />
          </pattern>
        </defs>

        {/* Outer Background Canvas */}
        <rect width="800" height="500" rx="16" fill="#091326" />
        <rect width="800" height="500" rx="16" fill={`url(#${gId('techGrid')})`} />

        {/* Ambient Glow Orbs */}
        <circle cx="400" cy="250" r="220" fill={`url(#${gId('coreGlow')})`} />
        <circle cx="150" cy="120" r="140" fill={`url(#${gId('edgeGlowA')})`} />
        <circle cx="650" cy="380" r="140" fill={`url(#${gId('edgeGlowB')})`} />

        {/* Concentric Coordinate Rings around Central AI Core */}
        <g opacity="0.35">
          <circle
            cx="400"
            cy="250"
            r="160"
            stroke="#38BDF8"
            strokeWidth="1"
            strokeDasharray="4 8"
          >
            <animateTransform
              attributeName="transform"
              type="rotate"
              from="0 400 250"
              to="360 400 250"
              dur="60s"
              repeatCount="indefinite"
            />
          </circle>
          <circle
            cx="400"
            cy="250"
            r="120"
            stroke="#6366F1"
            strokeWidth="1"
            strokeDasharray="12 16"
          >
            <animateTransform
              attributeName="transform"
              type="rotate"
              from="360 400 250"
              to="0 400 250"
              dur="40s"
              repeatCount="indefinite"
            />
          </circle>
          <circle
            cx="400"
            cy="250"
            r="80"
            stroke="#38BDF8"
            strokeWidth="1.5"
            strokeOpacity="0.5"
          />
        </g>

        {/* Curved Data Bus Highways */}
        {/* Path 1: Top-Left Node to Center */}
        <path
          id={gId('path1')}
          d="M 160 120 C 260 120, 290 250, 400 250"
          stroke="#0EA5E9"
          strokeWidth="2"
          strokeOpacity="0.4"
          fill="none"
        />
        <path
          d="M 160 120 C 260 120, 290 250, 400 250"
          stroke="#38BDF8"
          strokeWidth="2.5"
          strokeDasharray="12 180"
          fill="none"
          filter={`url(#${gId('glow')})`}
        >
          <animate
            attributeName="stroke-dashoffset"
            values="192;0"
            dur="2.8s"
            repeatCount="indefinite"
          />
        </path>

        {/* Path 2: Top-Right Node to Center */}
        <path
          id={gId('path2')}
          d="M 640 120 C 540 120, 510 250, 400 250"
          stroke="#6366F1"
          strokeWidth="2"
          strokeOpacity="0.4"
          fill="none"
        />
        <path
          d="M 640 120 C 540 120, 510 250, 400 250"
          stroke="#818CF8"
          strokeWidth="2.5"
          strokeDasharray="12 180"
          fill="none"
          filter={`url(#${gId('glow')})`}
        >
          <animate
            attributeName="stroke-dashoffset"
            values="0;192"
            dur="3.2s"
            repeatCount="indefinite"
          />
        </path>

        {/* Path 3: Bottom-Left Node to Center */}
        <path
          id={gId('path3')}
          d="M 180 380 C 280 380, 300 250, 400 250"
          stroke="#0EA5E9"
          strokeWidth="2"
          strokeOpacity="0.4"
          fill="none"
        />
        <path
          d="M 180 380 C 280 380, 300 250, 400 250"
          stroke="#38BDF8"
          strokeWidth="2.5"
          strokeDasharray="14 170"
          fill="none"
          filter={`url(#${gId('glow')})`}
        >
          <animate
            attributeName="stroke-dashoffset"
            values="184;0"
            dur="3.5s"
            repeatCount="indefinite"
          />
        </path>

        {/* Path 4: Bottom-Right Node to Center */}
        <path
          id={gId('path4')}
          d="M 620 380 C 520 380, 500 250, 400 250"
          stroke="#06B6D4"
          strokeWidth="2"
          strokeOpacity="0.4"
          fill="none"
        />
        <path
          d="M 620 380 C 520 380, 500 250, 400 250"
          stroke="#22D3EE"
          strokeWidth="2.5"
          strokeDasharray="10 160"
          fill="none"
          filter={`url(#${gId('glow')})`}
        >
          <animate
            attributeName="stroke-dashoffset"
            values="170;0"
            dur="2.5s"
            repeatCount="indefinite"
          />
        </path>

        {/* Path 5: Top Center Node to Center */}
        <path
          d="M 400 70 L 400 250"
          stroke="#38BDF8"
          strokeWidth="1.5"
          strokeOpacity="0.3"
          strokeDasharray="4 6"
        />

        {/* Traveling Data Packets along Highway Curves */}
        <circle r="4" fill="#38BDF8" filter={`url(#${gId('intenseGlow')})`}>
          <animateMotion dur="2.8s" repeatCount="indefinite" path="M 160 120 C 260 120, 290 250, 400 250" />
        </circle>
        <circle r="3.5" fill="#818CF8" filter={`url(#${gId('intenseGlow')})`}>
          <animateMotion dur="3.2s" repeatCount="indefinite" path="M 640 120 C 540 120, 510 250, 400 250" />
        </circle>
        <circle r="4" fill="#22D3EE" filter={`url(#${gId('intenseGlow')})`}>
          <animateMotion dur="2.5s" repeatCount="indefinite" path="M 620 380 C 520 380, 500 250, 400 250" />
        </circle>
        <circle r="3.5" fill="#38BDF8" filter={`url(#${gId('intenseGlow')})`}>
          <animateMotion dur="3.5s" repeatCount="indefinite" path="M 180 380 C 280 380, 300 250, 400 250" />
        </circle>

        {/* Cross Highway Interlinks between outer nodes */}
        <path
          d="M 160 120 L 400 70 L 640 120"
          stroke="#38BDF8"
          strokeWidth="1"
          strokeOpacity="0.18"
          strokeDasharray="3 6"
        />
        <path
          d="M 180 380 L 400 440 L 620 380"
          stroke="#38BDF8"
          strokeWidth="1"
          strokeOpacity="0.18"
          strokeDasharray="3 6"
        />

        {/* CENTRAL AI NEURAL INFERENCE ENGINE */}
        <g transform="translate(400, 250)">
          {/* Pulsing Core Radar Shockwave */}
          <circle r="50" fill="none" stroke="#38BDF8" strokeWidth="1.5" opacity="0.6">
            <animate attributeName="r" values="36;72;36" dur="3.6s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.8;0.1;0.8" dur="3.6s" repeatCount="indefinite" />
          </circle>

          {/* Hexagonal Core Shield */}
          <polygon
            points="0,-48 41.5,-24 41.5,24 0,48 -41.5,24 -41.5,-24"
            fill={`url(#${gId('cardGradient')})`}
            stroke="#38BDF8"
            strokeWidth="2.5"
            filter={`url(#${gId('glow')})`}
          />

          {/* Inner Circuit Microchip */}
          <rect
            x="-22"
            y="-22"
            width="44"
            height="44"
            rx="8"
            fill="#091428"
            stroke="#60A5FA"
            strokeWidth="1.5"
          />

          {/* Microchip Pins */}
          <line x1="-26" y1="-12" x2="-22" y2="-12" stroke="#38BDF8" strokeWidth="2" />
          <line x1="-26" y1="0" x2="-22" y2="0" stroke="#38BDF8" strokeWidth="2" />
          <line x1="-26" y1="12" x2="-22" y2="12" stroke="#38BDF8" strokeWidth="2" />

          <line x1="22" y1="-12" x2="26" y2="-12" stroke="#38BDF8" strokeWidth="2" />
          <line x1="22" y1="0" x2="26" y2="0" stroke="#38BDF8" strokeWidth="2" />
          <line x1="22" y1="12" x2="26" y2="12" stroke="#38BDF8" strokeWidth="2" />

          <line x1="-12" y1="-26" x2="-12" y2="-22" stroke="#38BDF8" strokeWidth="2" />
          <line x1="0" y1="-26" x2="0" y2="-22" stroke="#38BDF8" strokeWidth="2" />
          <line x1="12" y1="-26" x2="12" y2="-22" stroke="#38BDF8" strokeWidth="2" />

          <line x1="-12" y1="22" x2="-12" y2="26" stroke="#38BDF8" strokeWidth="2" />
          <line x1="0" y1="22" x2="0" y2="26" stroke="#38BDF8" strokeWidth="2" />
          <line x1="12" y1="22" x2="12" y2="26" stroke="#38BDF8" strokeWidth="2" />

          {/* Neural Core Icon / AI Brain Glyphs */}
          <circle cx="0" cy="0" r="10" fill={`url(#${gId('accentLinear')})`} />
          <circle cx="-6" cy="-6" r="2.5" fill="#FFFFFF" />
          <circle cx="6" cy="-6" r="2.5" fill="#FFFFFF" />
          <circle cx="0" cy="6" r="2.5" fill="#FFFFFF" />
          <line x1="-6" y1="-6" x2="6" y2="-6" stroke="#FFFFFF" strokeWidth="1" />
          <line x1="-6" y1="-6" x2="0" y2="6" stroke="#FFFFFF" strokeWidth="1" />
          <line x1="6" y1="-6" x2="0" y2="6" stroke="#FFFFFF" strokeWidth="1" />

          {/* Central Label */}
          <text
            x="0"
            y="66"
            textAnchor="middle"
            fill="#38BDF8"
            fontSize="10"
            fontFamily="monospace"
            fontWeight="700"
            letterSpacing="1.5"
          >
            HMF NEURAL CORE v4
          </text>
        </g>

        {/* NODE 1: TOP-LEFT (Cloud Edge Node YEM-01) */}
        <g transform="translate(160, 120)">
          <rect
            x="-75"
            y="-34"
            width="150"
            height="68"
            rx="10"
            fill={`url(#${gId('cardGradient')})`}
            stroke="#38BDF8"
            strokeWidth="1.2"
            strokeOpacity="0.8"
          />
          <circle cx="-56" cy="-14" r="5" fill="#10B981" filter={`url(#${gId('glow')})`} />
          <text x="-44" y="-10" fill="#E2E8F0" fontSize="10.5" fontFamily="sans-serif" fontWeight="700">
            YEMEN EDGE NODE
          </text>
          <text x="-75" y="8" fill="#94A3B8" fontSize="8.5" fontFamily="monospace">
            {'  '}LATENCY: 14ms · TLS 1.3
          </text>
          <text x="-75" y="22" fill="#38BDF8" fontSize="8" fontFamily="monospace">
            {'  '}ROUTING: MESH OK
          </text>
        </g>

        {/* NODE 2: TOP-RIGHT (Distributed Cloud Fabric) */}
        <g transform="translate(640, 120)">
          <rect
            x="-75"
            y="-34"
            width="150"
            height="68"
            rx="10"
            fill={`url(#${gId('cardGradient')})`}
            stroke="#818CF8"
            strokeWidth="1.2"
            strokeOpacity="0.8"
          />
          <circle cx="-56" cy="-14" r="5" fill="#38BDF8" filter={`url(#${gId('glow')})`} />
          <text x="-44" y="-10" fill="#E2E8F0" fontSize="10.5" fontFamily="sans-serif" fontWeight="700">
            DISTRIBUTED FABRIC
          </text>
          <text x="-75" y="8" fill="#94A3B8" fontSize="8.5" fontFamily="monospace">
            {'  '}UPTIME: 99.99% · ACTIVE
          </text>
          <text x="-75" y="22" fill="#818CF8" fontSize="8" fontFamily="monospace">
            {'  '}EDGE REPLICAS: 8/8
          </text>
        </g>

        {/* NODE 3: BOTTOM-LEFT (Secure API Gateway & Auth) */}
        <g transform="translate(180, 380)">
          <rect
            x="-80"
            y="-34"
            width="160"
            height="68"
            rx="10"
            fill={`url(#${gId('cardGradient')})`}
            stroke="#38BDF8"
            strokeWidth="1.2"
            strokeOpacity="0.8"
          />
          <circle cx="-62" cy="-14" r="5" fill="#0EA5E9" filter={`url(#${gId('glow')})`} />
          <text x="-48" y="-10" fill="#E2E8F0" fontSize="10.5" fontFamily="sans-serif" fontWeight="700">
            SECURE API GATEWAY
          </text>
          <text x="-80" y="8" fill="#94A3B8" fontSize="8.5" fontFamily="monospace">
            {'  '}mTLS · SHA-256 SIGN
          </text>
          <text x="-80" y="22" fill="#0EA5E9" fontSize="8" fontFamily="monospace">
            {'  '}RATE-LIMIT: SHIELDED
          </text>
        </g>

        {/* NODE 4: BOTTOM-RIGHT (Encrypted Database / Audit Cluster) */}
        <g transform="translate(620, 380)">
          <rect
            x="-80"
            y="-34"
            width="160"
            height="68"
            rx="10"
            fill={`url(#${gId('cardGradient')})`}
            stroke="#22D3EE"
            strokeWidth="1.2"
            strokeOpacity="0.8"
          />
          <circle cx="-62" cy="-14" r="5" fill="#22D3EE" filter={`url(#${gId('glow')})`} />
          <text x="-48" y="-10" fill="#E2E8F0" fontSize="10.5" fontFamily="sans-serif" fontWeight="700">
            AUDIT & DB CLUSTER
          </text>
          <text x="-80" y="8" fill="#94A3B8" fontSize="8.5" fontFamily="monospace">
            {'  '}AES-256 GCM · ZERO LEAK
          </text>
          <text x="-80" y="22" fill="#22D3EE" fontSize="8" fontFamily="monospace">
            {'  '}BLOCK HASH: 0x9F4C...
          </text>
        </g>

        {/* NODE 5: TOP-CENTER (Intelligent Dispatcher Node) */}
        <g transform="translate(400, 60)">
          <rect
            x="-90"
            y="-18"
            width="180"
            height="36"
            rx="8"
            fill="#0B1A36"
            stroke="#38BDF8"
            strokeWidth="1"
            strokeDasharray="6 3"
          />
          <circle cx="-74" cy="0" r="4" fill="#38BDF8">
            <animate attributeName="opacity" values="1;0.3;1" dur="1.8s" repeatCount="indefinite" />
          </circle>
          <text x="-62" y="4" fill="#38BDF8" fontSize="9.5" fontFamily="monospace" fontWeight="700">
            AUTONOMOUS DISPATCH ENGINE
          </text>
        </g>

        {/* BOTTOM-CENTER (Consensus / Telemetry Status Bar) */}
        <g transform="translate(400, 450)">
          <rect
            x="-160"
            y="-15"
            width="320"
            height="30"
            rx="6"
            fill="#060E1E"
            stroke="#1E293B"
            strokeWidth="1"
          />
          <circle cx="-140" cy="0" r="3.5" fill="#10B981" />
          <text x="-128" y="4" fill="#94A3B8" fontSize="8.5" fontFamily="monospace">
            HMF MESH TOPOLOGY · STATUS: OPTIMAL · SYNCED
          </text>
        </g>

        {/* High-Tech Framing Brackets & Telemetry Corners */}
        {/* Top-Left Bracket */}
        <path d="M 20 40 L 20 20 L 40 20" stroke="#38BDF8" strokeWidth="1.5" strokeOpacity="0.7" fill="none" />
        <text x="24" y="34" fill="#38BDF8" fontSize="7" fontFamily="monospace" opacity="0.6">SYS.01</text>

        {/* Top-Right Bracket */}
        <path d="M 780 40 L 780 20 L 760 20" stroke="#38BDF8" strokeWidth="1.5" strokeOpacity="0.7" fill="none" />
        <text x="746" y="34" fill="#38BDF8" fontSize="7" fontFamily="monospace" opacity="0.6">ZONE.YE</text>

        {/* Bottom-Left Bracket */}
        <path d="M 20 460 L 20 480 L 40 480" stroke="#38BDF8" strokeWidth="1.5" strokeOpacity="0.7" fill="none" />

        {/* Bottom-Right Bracket */}
        <path d="M 780 460 L 780 480 L 760 480" stroke="#38BDF8" strokeWidth="1.5" strokeOpacity="0.7" fill="none" />
      </svg>
    </div>
  );
}
