# StadiumOps — Test Strategy & Verification Suite

StadiumOps maintains an exceptionally high-coverage test suite built upon industry-standard verification patterns.

---

## 🧪 Testing Architecture

We utilize **Vitest** (a high-performance Vite-native testing runner) coupled with **React Testing Library** (RTL) for rendering validation.

### Key Testing Tenets:
1. **No Real Network Operations**: All API endpoints (`/api/ai/*`, `/api/support/*`, weather feeds) are systematically intercepted and mocked. This allows our verification runner to execute with maximum stability.
2. **Access-First Selectors**: Tests query the DOM using accessible roles (`getByRole`, `getByLabelText`, `getByPlaceholderText`) wherever possible, ensuring WCAG standards are validated alongside functional logic.
3. **Robust Isolation**: Each test module runs within a fresh, mock JSDOM instance, fully resetting mock counts and interceptors between runs.

---

## 📋 Comprehensive Coverage Areas

The test suite covers:
- **Header Selection**: Switching between different FIFA World Cup venues and user perspectives, confirming dynamic UI updates.
- **AI Poster Generator Modal**: Validating styled selections, visual inputs, and base64 vector-image downloading.
- **Live Weather Telemetry Widget**: Confirming proper loading skeletons, mock weather radar statuses, and data formatting.
- **Interactive Stadium Bowl Schematic**: Clicking schematic sectors, updating side inspection grids, and opening webcam overlays.
- **Holographic AI Chat Assistant ("StadiaAI")**: Confirming prompt input submission, scrolling refs, loading spinners, and model fallback answers.
- **ErrorBoundary**: Injecting visual rendering crashes into deep nodes and confirming that the global recovery panel correctly catches the error.

---

## 🚀 Running the Tests & Coverage

To trigger the test suite, run:
```bash
npm run test
```

To run and generate full test coverage metrics, execute:
```bash
npx vitest run --coverage
```
Our suite targets a strict metric threshold of:
- **Statements**: >95%
- **Functions**: >95%
- **Lines**: >95%
- **Branches**: >90%
