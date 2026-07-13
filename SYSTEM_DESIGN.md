# StadiumOps — System Design Document

This document provides a detailed overview of the system design choices, component hierarchies, and security models of the **StadiumOps** platform.

---

## 🛠️ Technological Foundations

### 1. Front-End: React 19 + TypeScript + Vite
- **TypeScript Strictness**: Strictly typed interfaces and enums for all state variables, preventing null pointer crashes in hot paths.
- **Micro-Animations via Motion**: Custom visual feedback for transition states, role swaps, and chat bubble additions without increasing main thread blocking.
- **Tailwind Utility Architecture**: Avoids runtime CSS-in-JS compilation overheads.

### 2. Back-End: Express.js + Google GenAI SDK
- **Isomorphic TypeScript Server**: Code and types are shared seamlessly between frontend modules and API controllers.
- **Node CJS Bundle compilation**: Bundled using `esbuild` to bypass runtime ES module resolution conflicts, resulting in an optimal server startup time of under 100 milliseconds.

---

## 🔒 Security & Defensive Engineering

1. **Strict Content Security Policy (CSP) Injections**: Prevent visual frame injection attacks.
2. **Defensive Rate-Limiter**: Prevent script-based scraping or service denial (DoS) of the underlying AI client.
3. **Fail-Safe Operational Fallback API Pattern**: When upstream AI resources are throttled or if credentials are unconfigured, the endpoint immediately catches the exception and returns highly structured operational instructions.

---

## 📊 Live Telemetry Lifecycle

```
[Stadium Telemetry Feed]
        │
        ▼ (Refreshes every 30 seconds)
[Express State In-Memory Update]
        │
        ▼ (Served via /api/telemetry or local initial load)
[React Viewport Re-render]
        │
        ▼
[Interactive SVG Stadium Map updates highlights (High Congestion -> Soft Amber/Rose)]
```
- **Performance consideration**: Zone selections and visual radar widgets are memoized, updating only when a change in selected venue or role is requested by the coordinator. This ensures zero CPU-bound lag during intensive background chat rendering.
