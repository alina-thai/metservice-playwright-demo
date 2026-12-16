# MetService Playwright TypeScript Demo

End-to-end and network-layer test automation framework built with **Playwright**, **TypeScript**, and **GitHub Actions**, targeting [MetService](https://metservice.com).

## Key Architecture & Features
- **Page Object Model (POM):** Encapsulates resilient user-facing locators (`getByRole`, `getByText`) and business flows inside `pages/ForecastPage.ts`.
- **Live E2E & Network Interception:** Combines live NZ city forecast navigation with `page.route()` API error simulation (`500 Internal Server Error`) to verify UI resilience safely.
- **Cross-Browser & Mobile Viewports:** Configured in `playwright.config.ts` for Desktop Chrome and Mobile Safari (`iPhone 14`).
- **CI/CD Integration:** Automated test execution and downloadable HTML/Trace artifacts via `.github/workflows/playwright.yml` on every push, PR, or manual `workflow_dispatch`.

## Running Tests Locally
```bash
npm ci
npx playwright test
npx playwright show-report
```
