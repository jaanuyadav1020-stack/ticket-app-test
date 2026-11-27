# Ticket App Playwright Tests

Playwright UI and API checks for the ticket app at `http://127.0.0.1:5000`.
The observed UI is a read-only ticket table; the API exposes read-only ticket
queries for the purposes of this suite.

## Requirements

- Node.js and npm
- The ticket app running and reachable at `http://127.0.0.1:5000`
- Dependencies installed with `npm ci`
- Chromium installed with `npx playwright install chromium`

Set `TICKET_APP_URL` to override the UI URL. Set `TICKET_API_URL` to override
the API base URL; it defaults to `${TICKET_APP_URL}/api`.

## Run tests

```powershell
npm ci
npx playwright install chromium
npm test
npm run test:ui
npm run test:api
npm run test:smoke
```

`npm test` runs the 20 UI and 15 API cases once in Chromium (35 cases total).
Smoke tests are selected with the `@smoke` title tag. The Playwright HTML report
is written to `playwright-report/`; open it with:

```powershell
npm run report
```

The Playwright configuration also contains Firefox and WebKit projects. To run
the full browser matrix, install those browsers and run `npx playwright test`.
That runs each case once per configured browser.

## Five-run stability check

Keep the app running, then run:

```powershell
npm run test:repeat
```

This executes the Chromium suite five times with retries disabled, preserving
an HTML report and JSON result for each run under `reports/five-runs/run-1/`
through `run-5/`. It writes `reports/flakiness-log.md` with each case's result
per run. A test is marked flaky when it both passes and fails across the five
runs; tests that fail every run are listed separately. A failed run makes the
script exit non-zero after all five runs are recorded.

## Coverage map

| Area | Cases | Coverage |
| --- | ---: | --- |
| UI | 20 | Page title and heading; table visibility and headers; seeded row count, order, and unique IDs; row shape and expected values; title, category, priority, and status rendering |
| API | 15 | Collection status, content type, array and seed data; IDs and field shape; title/category/priority/status/date contract; detail lookup and unknown-ID 404 |
| Smoke | Tagged subset | UI page/table render and API collection availability |

The app's current UI only displays tickets, and the API's observed read endpoints
are `GET /api/tickets` and `GET /api/tickets/{id}`. The suite does not attempt
ticket creation or other mutations: the available API has no confirmed cleanup
route, so creating records would leave persistent test data behind.

## Project layout

- `tests/ui/tickets.spec.ts` — UI checks
- `tests/api/tickets.spec.ts` — API checks
- `tests/api/tickets.api.ts` — API request helper
- `tests/pages/ticket-list.page.ts` — Page Object Model
- `tests/fixtures.ts` — shared Playwright fixtures
- `tests/data/` — expected UI and API ticket data
- `scripts/run-five-times.cjs` — repeated run and flakiness report generator
- `reports/` — generated HTML reports, JSON results, and flakiness log

