# StadiumOps — Enterprise System Architecture

This document describes the architectural layout, modular boundaries, and client-server interactions of **StadiumOps** (FIFA World Cup 2026 Smart Stadium Platform).

---

## 🏛️ System Overview

StadiumOps uses a **hybrid full-stack architecture** optimized for high-performance telemetry updates, rich real-time micro-animations, and AI-driven predictive logistics.

```
┌────────────────────────────────────────────────────────┐
│             Client Layer (React 19 + Vite)              │
│  - Role-based console viewports                        │
│  - Holographic 3D Floating AI assistant                │
│  - Reactive SVG Stadium Bowl Schematic                 │
└───────────────────────────┬────────────────────────────┘
                            │
                     HTTPS / JSON Payload
                            │
┌───────────────────────────▼────────────────────────────┐
│         Backend Server Layer (Express + Node.js)        │
│  - Real-time in-memory rate limiting & safety headers │
│  - Gemini API Gateway proxies (API Key Isolation)      │
│  - Fail-safe simulated operational fallback models     │
└───────────────────────────┬────────────────────────────┘
                            │
                   Google GenAI Client
                            │
┌───────────────────────────▼────────────────────────────┐
│         Google Gemini AI (gemini-3.5-flash)           │
│  - High-concurrency operational analytics              │
│  - Multi-language context-aware translators           │
└────────────────────────────────────────────────────────┘
```

---

## 📂 Codebase Organization

The codebase is organized into highly decoupled domains:

```
├── .github/workflows/      # Automated CI/CD deployment pipelines
├── server.ts               # Secure Node/Express entry point, security middlewares
├── src/
│   ├── main.tsx            # Main application bootloader
│   ├── App.tsx             # Root router & lazy component loader
│   ├── index.css           # Global typography & Tailwind styles
│   ├── types.ts            # Enterprise-wide type structures (strict type safety)
│   ├── __tests__/          # Vitest and RTL unit tests
│   └── components/
│       ├── Header.tsx            # Context & venue selector header
│       ├── FanConcierge.tsx      # Spectator hospitality interface
│       ├── OpsDashboard.tsx      # Venue Command Center & AI simulation
│       ├── VolunteerAssistant.tsx# Multilingual localization platform
│       ├── CrowdDensityMap.tsx   # Interactive sector heatmaps
│       ├── SustainabilityTracker.# Solar & green tracking dashboards
│       ├── VipSuitePass.tsx      # VIP high-fidelity visual cards
│       ├── TournamentBracket.tsx # Tournament fixtures and filters
│       ├── LiveWeatherWidget.tsx # Live meteorological radar watch
│       ├── GlobalFanChat.tsx     # Low-latency community chat forum
│       ├── AIGeneratorModal.tsx  # Dynamic poster vector generator
│       └── ui/
│           ├── glowing-ai-chat-assistant.tsx # Floating 3D avatar & chat widget
│           └── MouseGlow.tsx     # High-fidelity custom cursor effect
```

---

## 🔒 Security Gateways

1. **API Key Isolation**: All Gemini API keys remain securely confined to `process.env` on the server layer. The client never loads or accesses sensitive secrets, mitigating OWASP token leaks.
2. **Defensive Middlewares**:
   - **Rate Limiting**: An in-memory IP bucket tracks request frequencies, preventing denial-of-service (DoS) attempts on upstream models.
   - **Security Headers**: Strict Content Security Policies (CSP), HSTS headers, X-Frame-Options (SAMEORIGIN), and XSS protections are injected on every request.
3. **No Unsafe HTML**: Generative poster layouts are requested as secure, static base64 SVG data URIs, completely avoiding `dangerouslySetInnerHTML`.
