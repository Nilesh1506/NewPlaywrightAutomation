# Playwright + TypeScript Framework (Page Object Model)

## Structure
```
playwright.config.ts      Chrome config, reporter, screenshot/video/trace on failure
src/config/env.ts         Environment values (.env)
src/pages/                Page objects (BasePage, HomePage, SearchResultsPage, ProductDetailPage)
src/utils/                ElementActions (click/fill/getText), Logger
src/fixtures/             Custom test with page objects injected
src/data/                 Test data
tests/                    Spec files
reports/html/             HTML execution report (generated)
test-results/             Screenshots, videos, traces for failures (generated)
```

## Setup
```
npm install
npx playwright install chrome
cp .env.example .env
```

## Run
```
npm test               # run in Chrome
npm run test:headed    # watch the browser
npm run report         # open the HTML report
```

Set `BASE_URL=https://www.amazon.com` in `.env` to target another region.
