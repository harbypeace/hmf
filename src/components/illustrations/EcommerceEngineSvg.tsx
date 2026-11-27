import React from 'react';

interface EcommerceEngineSvgProps {
  className?: string;
  glowId?: string;
}

export function EcommerceEngineSvg({
  className = 'w-full h-auto',
  glowId = 'ecom-engine',
}: EcommerceEngineSvgProps) {
  const gId = (name: string) => `${glowId}-${name}`;

  return (
    <div className={`relative overflow-hidden select-none ${className}`}>
      <svg
        viewBox="0 0 880 500"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto max-w-full drop-shadow-2xl"
        preserveAspectRatio="xMidYMid meet"
        aria-labelledby={gId('title')}
        role="img"
      >
        <title id={gId('title')}>
          Automated E-Commerce Engine, Storefront Synchronizers, Multi-Currency Pipelines & Inventory Bots
        </title>
        <desc>
          Architectural illustration showing automated multi-currency checkout, autonomous inventory bots,
          instant WhatsApp order dispatch, and live ERP database synchronization.
        </desc>

        <defs>
          {/* Gradients */}
          <linearGradient id={gId('cardGrad')} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0F2147" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#071224" stopOpacity="0.98" />
          </linearGradient>

          <linearGradient id={gId('storefrontGrad')} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1E293B" />
            <stop offset="100%" stopColor="#0B132B" />
          </linearGradient>

          <linearGradient id={gId('emeraldGrad')} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#34D399" />
            <stop offset="100%" stopColor="#059669" />
          </linearGradient>

          <linearGradient id={gId('skyGrad')} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#0284C7" />
          </linearGradient>

          <linearGradient id={gId('purpleGrad')} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#C084FC" />
            <stop offset="100%" stopColor="#7C3AED" />
          </linearGradient>

          {/* Glow Filters */}
          <filter id={gId('glow')} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id={gId('strongGlow')} x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="6" result="blur1" />
            <feGaussianBlur stdDeviation="2" result="blur2" />
            <feMerge>
              <feMergeNode in="blur1" />
              <feMergeNode in="blur2" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Tech Grid */}
          <pattern id={gId('grid')} width="36" height="36" patternUnits="userSpaceOnUse">
            <line x1="0" y1="0" x2="36" y2="0" stroke="#38BDF8" strokeOpacity="0.05" strokeWidth="1" />
            <line x1="0" y1="0" x2="0" y2="36" stroke="#38BDF8" strokeOpacity="0.05" strokeWidth="1" />
          </pattern>
        </defs>

        {/* Background Frame */}
        <rect width="880" height="500" rx="16" fill="#081326" />
        <rect width="880" height="500" rx="16" fill={`url(#${gId('grid')})`} />
        <rect width="880" height="500" rx="16" stroke="#1E293B" strokeWidth="1.2" />

        {/* Ambient Glow Aura */}
        <circle cx="440" cy="240" r="180" fill="#0284C7" opacity="0.12" filter={`url(#${gId('strongGlow')})`} />
        <circle cx="160" cy="140" r="120" fill="#10B981" opacity="0.1" filter={`url(#${gId('strongGlow')})`} />
        <circle cx="720" cy="140" r="120" fill="#8B5CF6" opacity="0.1" filter={`url(#${gId('strongGlow')})`} />

        {/* Connective Highway Curves */}
        {/* Left (Payment Gateway) to Center Storefront */}
        <path
          d="M 230 150 C 310 150, 320 220, 350 240"
          stroke="#10B981"
          strokeWidth="2"
          strokeOpacity="0.4"
          fill="none"
        />
        <path
          d="M 230 150 C 310 150, 320 220, 350 240"
          stroke="#34D399"
          strokeWidth="2.5"
          strokeDasharray="10 120"
          fill="none"
          filter={`url(#${gId('glow')})`}
        >
          <animate attributeName="stroke-dashoffset" values="130;0" dur="2.2s" repeatCount="indefinite" />
        </path>

        {/* Right (Inventory Bot) to Center Storefront */}
        <path
          d="M 650 150 C 570 150, 560 220, 530 240"
          stroke="#8B5CF6"
          strokeWidth="2"
          strokeOpacity="0.4"
          fill="none"
        />
        <path
          d="M 650 150 C 570 150, 560 220, 530 240"
          stroke="#C084FC"
          strokeWidth="2.5"
          strokeDasharray="10 120"
          fill="none"
          filter={`url(#${gId('glow')})`}
        >
          <animate attributeName="stroke-dashoffset" values="0;130" dur="2.4s" repeatCount="indefinite" />
        </path>

        {/* Center Storefront to Bottom WhatsApp Engine */}
        <path
          d="M 440 370 L 440 400"
          stroke="#38BDF8"
          strokeWidth="2"
          strokeOpacity="0.6"
          strokeDasharray="4 4"
        />
        <circle cx="440" cy="385" r="3.5" fill="#38BDF8" filter={`url(#${gId('glow')})`}>
          <animate attributeName="cy" values="370;400" dur="1.2s" repeatCount="indefinite" />
        </circle>

        {/* ============================================================== */}
        {/* COMPONENT 1: MULTI-CURRENCY PAYMENT PIPELINE (TOP-LEFT)       */}
        {/* ============================================================== */}
        <g transform="translate(40, 60)">
          <rect
            x="0"
            y="0"
            width="210"
            height="180"
            rx="12"
            fill={`url(#${gId('cardGrad')})`}
            stroke="#10B981"
            strokeWidth="1.2"
          />

          {/* Header Pill */}
          <rect x="14" y="14" width="86" height="20" rx="4" fill="#065F46" fillOpacity="0.3" stroke="#10B981" strokeWidth="0.8" />
          <text x="22" y="28" fill="#34D399" fontSize="9" fontFamily="monospace" fontWeight="700">
            PAYMENT GATE
          </text>

          <text x="14" y="54" fill="#F8FAFC" fontSize="12" fontFamily="sans-serif" fontWeight="700">
            Multi-Currency Settlement
          </text>

          {/* Currency Badges */}
          <g transform="translate(14, 66)">
            {/* YER Badge */}
            <rect x="0" y="0" width="56" height="30" rx="6" fill="#0A221C" stroke="#059669" strokeWidth="1" />
            <text x="28" y="15" textAnchor="middle" fill="#34D399" fontSize="9" fontFamily="monospace" fontWeight="700">
              YER ﷼
            </text>
            <text x="28" y="24" textAnchor="middle" fill="#6EE7B7" fontSize="6.5" fontFamily="sans-serif">
              Floos/Kuraimi
            </text>

            {/* SAR Badge */}
            <rect x="64" y="0" width="56" height="30" rx="6" fill="#091F38" stroke="#0284C7" strokeWidth="1" />
            <text x="92" y="15" textAnchor="middle" fill="#38BDF8" fontSize="9" fontFamily="monospace" fontWeight="700">
              SAR ر.س
            </text>
            <text x="92" y="24" textAnchor="middle" fill="#93C5FD" fontSize="6.5" fontFamily="sans-serif">
              Mada/Cards
            </text>

            {/* USD Badge */}
            <rect x="128" y="0" width="54" height="30" rx="6" fill="#18152D" stroke="#7C3AED" strokeWidth="1" />
            <text x="155" y="15" textAnchor="middle" fill="#C084FC" fontSize="9" fontFamily="monospace" fontWeight="700">
              USD $
            </text>
            <text x="155" y="24" textAnchor="middle" fill="#DDD6FE" fontSize="6.5" fontFamily="sans-serif">
              Stripe/Intl
            </text>
          </g>

          {/* Micro Telemetry Console */}
          <g transform="translate(14, 110)">
            <rect x="0" y="0" width="182" height="54" rx="6" fill="#061614" stroke="#065F46" strokeWidth="0.8" />
            <circle cx="12" cy="16" r="3" fill="#10B981" />
            <text x="20" y="19" fill="#E2E8F0" fontSize="8" fontFamily="monospace">
              TX #8892: SETTLED IN 0.8s
            </text>
            <text x="20" y="32" fill="#34D399" fontSize="7.5" fontFamily="monospace">
              SPLIT ROUTING: AUTOMATIC
            </text>
            <text x="20" y="44" fill="#94A3B8" fontSize="7" fontFamily="monospace">
              ZERO-FAILURE ESCROW PROTOCOL
            </text>
          </g>
        </g>

        {/* ============================================================== */}
        {/* COMPONENT 2: AUTONOMOUS INVENTORY & SYNC BOTS (TOP-RIGHT)      */}
        {/* ============================================================== */}
        <g transform="translate(630, 60)">
          <rect
            x="0"
            y="0"
            width="210"
            height="180"
            rx="12"
            fill={`url(#${gId('cardGrad')})`}
            stroke="#8B5CF6"
            strokeWidth="1.2"
          />

          {/* Header Pill */}
          <rect x="14" y="14" width="86" height="20" rx="4" fill="#5B21B6" fillOpacity="0.3" stroke="#8B5CF6" strokeWidth="0.8" />
          <text x="22" y="28" fill="#C084FC" fontSize="9" fontFamily="monospace" fontWeight="700">
            INVENTORY BOT
          </text>

          <text x="14" y="54" fill="#F8FAFC" fontSize="12" fontFamily="sans-serif" fontWeight="700">
            Autonomous SKU Syncer
          </text>

          {/* Bot Graphic & SKU Rows */}
          <g transform="translate(14, 66)">
            {/* Robot Core Icon */}
            <g transform="translate(16, 20)">
              <rect x="-14" y="-14" width="28" height="28" rx="6" fill="#1E163B" stroke="#A855F7" strokeWidth="1.2" />
              <circle cx="-5" cy="-2" r="2.5" fill="#38BDF8" />
              <circle cx="5" cy="-2" r="2.5" fill="#38BDF8" />
              <line x1="-5" y1="5" x2="5" y2="5" stroke="#34D399" strokeWidth="1.5" strokeLinecap="round" />
              <circle cx="0" cy="-14" r="2" fill="#F43F5E" />
              <line x1="0" y1="-14" x2="0" y2="-10" stroke="#A855F7" strokeWidth="1" />
            </g>

            {/* SKU Status List */}
            <g transform="translate(42, 4)">
              <rect x="0" y="0" width="140" height="36" rx="4" fill="#100C24" stroke="#4C1D95" strokeWidth="0.8" />
              <text x="6" y="14" fill="#E2E8F0" fontSize="7.5" fontFamily="monospace">
                SKU-9942 (Oud Perfume)
              </text>
              <text x="6" y="26" fill="#34D399" fontSize="7" fontFamily="monospace">
                Stock: 142 items (SYNCED)
              </text>
            </g>
          </g>

          {/* Webhook Sync Stream */}
          <g transform="translate(14, 114)">
            <rect x="0" y="0" width="182" height="50" rx="6" fill="#0C0A1C" stroke="#4C1D95" strokeWidth="0.8" />
            <text x="8" y="16" fill="#C084FC" fontSize="7.5" fontFamily="monospace">
              WEBHOOK: /api/inventory/sync
            </text>
            <text x="8" y="28" fill="#94A3B8" fontSize="7.5" fontFamily="monospace">
              Multi-Branch: Sana'a / Aden / Hodeidah
            </text>
            <text x="8" y="40" fill="#38BDF8" fontSize="7" fontFamily="monospace">
              Auto-reserve on checkout: ENABLED
            </text>
          </g>
        </g>

        {/* ============================================================== */}
        {/* COMPONENT 3: CENTRAL COMMERCE STOREFRONT ENGINE               */}
        {/* ============================================================== */}
        <g transform="translate(320, 80)">
          {/* Main Storefront Device Mockup */}
          <rect
            x="0"
            y="0"
            width="240"
            height="280"
            rx="16"
            fill={`url(#${gId('storefrontGrad')})`}
            stroke="#38BDF8"
            strokeWidth="1.8"
            filter={`url(#${gId('glow')})`}
          />

          {/* Browser / App Header */}
          <rect x="0" y="0" width="240" height="32" rx="16" fill="#0F172A" />
          <circle cx="16" cy="16" r="3.5" fill="#EF4444" />
          <circle cx="28" cy="16" r="3.5" fill="#F59E0B" />
          <circle cx="40" cy="16" r="3.5" fill="#10B981" />

          {/* URL Bar */}
          <rect x="56" y="8" width="168" height="16" rx="4" fill="#1E293B" />
          <text x="64" y="20" fill="#94A3B8" fontSize="7.5" fontFamily="monospace">
            store.hmf-yem.com/checkout
          </text>

          {/* Storefront Hero Product Card */}
          <g transform="translate(16, 46)">
            <rect x="0" y="0" width="208" height="96" rx="8" fill="#0F2042" stroke="#1E3A8A" strokeWidth="1" />

            {/* Product Image Placeholder */}
            <rect x="10" y="10" width="60" height="76" rx="6" fill="#0A162E" stroke="#38BDF8" strokeWidth="0.8" />
            <circle cx="40" cy="42" r="16" fill="#0284C7" opacity="0.3" />
            <path d="M 28 52 L 36 38 L 44 46 L 52 34" stroke="#38BDF8" strokeWidth="1.5" fill="none" />
            <text x="40" y="74" textAnchor="middle" fill="#38BDF8" fontSize="6.5" fontFamily="sans-serif">
              PREMIUM
            </text>

            {/* Product Meta */}
            <g transform="translate(80, 14)">
              <text x="0" y="12" fill="#F8FAFC" fontSize="9.5" fontFamily="sans-serif" fontWeight="700">
                Al-Montaser Pro Suite
              </text>
              <text x="0" y="26" fill="#94A3B8" fontSize="7.5" fontFamily="sans-serif">
                Instant Digital Delivery
              </text>
              <text x="0" y="44" fill="#38BDF8" fontSize="12" fontFamily="monospace" fontWeight="700">
                12,500 YER <tspan fill="#64748B" fontSize="8">/ $50</tspan>
              </text>
              {/* Instant Buy Button */}
              <rect x="0" y="52" width="118" height="22" rx="4" fill="#0284C7" />
              <text x="59" y="66" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontFamily="sans-serif" fontWeight="700">
                ⚡ Quick Buy / شراء فوري
              </text>
            </g>
          </g>

          {/* Real-Time Conversion Metrics Inside Storefront */}
          <g transform="translate(16, 152)">
            <rect x="0" y="0" width="208" height="54" rx="6" fill="#0B1528" stroke="#1E293B" strokeWidth="1" />
            {/* Conversion Stats */}
            <text x="10" y="18" fill="#94A3B8" fontSize="7.5" fontFamily="sans-serif">
              Checkout Speed: <tspan fill="#34D399" fontWeight="700">0.9s (Optimized)</tspan>
            </text>
            <text x="10" y="32" fill="#94A3B8" fontSize="7.5" fontFamily="sans-serif">
              Mobile Cart Abandonment: <tspan fill="#38BDF8" fontWeight="700">-38%</tspan>
            </text>
            <text x="10" y="46" fill="#94A3B8" fontSize="7.5" fontFamily="sans-serif">
              Localization: <tspan fill="#C084FC" fontWeight="700">Arabic RTL / English</tspan>
            </text>
          </g>

          {/* Synchronizer Status Badge */}
          <g transform="translate(16, 218)">
            <rect x="0" y="0" width="208" height="48" rx="6" fill="#07101E" stroke="#0284C7" strokeWidth="0.8" />
            <circle cx="14" cy="18" r="3.5" fill="#34D399">
              <animate attributeName="opacity" values="1;0.4;1" dur="1.5s" repeatCount="indefinite" />
            </circle>
            <text x="24" y="21" fill="#E2E8F0" fontSize="8" fontFamily="monospace" fontWeight="700">
              STOREFRONT ENGINE: ONLINE
            </text>
            <text x="24" y="36" fill="#64748B" fontSize="7.5" fontFamily="monospace">
              Continuous Vercel Edge Cache
            </text>
          </g>
        </g>

        {/* ============================================================== */}
        {/* COMPONENT 4: AUTOMATED WHATSAPP DISPATCH & NOTIFICATIONS (BOT) */}
        {/* ============================================================== */}
        <g transform="translate(240, 400)">
          <rect
            x="0"
            y="0"
            width="400"
            height="80"
            rx="12"
            fill={`url(#${gId('cardGrad')})`}
            stroke="#10B981"
            strokeWidth="1.2"
          />

          {/* WhatsApp Icon Circle */}
          <g transform="translate(26, 40)">
            <circle cx="0" cy="0" r="18" fill="#065F46" stroke="#10B981" strokeWidth="1.2" filter={`url(#${gId('glow')})`} />
            {/* WhatsApp Chat Bubble Icon */}
            <path
              d="M -7 -7 C -11 -3 -11 3 -7 7 C -4 9 0 9 3 8 L 8 9 L 7 4 C 9 1 9 -3 7 -7 C 3 -11 -3 -11 -7 -7 Z"
              fill="#34D399"
            />
            <circle cx="-1" cy="0" r="1.5" fill="#065F46" />
            <circle cx="2" cy="0" r="1.5" fill="#065F46" />
            <circle cx="-4" cy="0" r="1.5" fill="#065F46" />
          </g>

          {/* Chat Bubble / Notification Content */}
          <g transform="translate(56, 16)">
            <text x="0" y="14" fill="#34D399" fontSize="10.5" fontFamily="sans-serif" fontWeight="700">
              WhatsApp Order & Invoice Bot
            </text>
            <text x="0" y="30" fill="#E2E8F0" fontSize="8.5" fontFamily="sans-serif">
              "تم تأكيد طلبك #8892 بنجاح! رابط الفاتورة الإلكترونية والمتابعة:"
            </text>
            <text x="0" y="46" fill="#38BDF8" fontSize="8" fontFamily="monospace">
              hmf-yem.com/inv/8892 · PDF Generated in 240ms
            </text>
          </g>

          {/* Dispatch Badge */}
          <rect x="306" y="24" width="78" height="26" rx="6" fill="#042F2E" stroke="#10B981" strokeWidth="0.8" />
          <text x="345" y="41" textAnchor="middle" fill="#6EE7B7" fontSize="8" fontFamily="monospace" fontWeight="700">
            AUTO-SENT
          </text>
        </g>
      </svg>
    </div>
  );
}
