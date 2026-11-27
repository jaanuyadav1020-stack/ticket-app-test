# Five-run flakiness log

- Date: 2026-11-27T13:15:30.690Z
- Runs: 5
- Unique tests observed: 35
- Flaky tests (both pass and fail across runs): 0
- Consistently failing tests: 0

| Test | Run 1 | Run 2 | Run 3 | Run 4 | Run 5 |
| --- | --- | --- | --- | --- | --- |
| api\tickets.spec.ts :: GET /tickets returns HTTP 200 @smoke | PASS | PASS | PASS | PASS | PASS |
| api\tickets.spec.ts :: GET /tickets responds with JSON | PASS | PASS | PASS | PASS | PASS |
| api\tickets.spec.ts :: GET /tickets returns an array | PASS | PASS | PASS | PASS | PASS |
| api\tickets.spec.ts :: GET /tickets returns the five seeded tickets | PASS | PASS | PASS | PASS | PASS |
| api\tickets.spec.ts :: GET /tickets preserves the seeded ticket ID order | PASS | PASS | PASS | PASS | PASS |
| api\tickets.spec.ts :: GET /tickets returns unique IDs | PASS | PASS | PASS | PASS | PASS |
| api\tickets.spec.ts :: GET /tickets returns all required ticket fields | PASS | PASS | PASS | PASS | PASS |
| api\tickets.spec.ts :: GET /tickets returns positive integer IDs | PASS | PASS | PASS | PASS | PASS |
| api\tickets.spec.ts :: GET /tickets returns non-empty and unique titles | PASS | PASS | PASS | PASS | PASS |
| api\tickets.spec.ts :: GET /tickets uses supported categories | PASS | PASS | PASS | PASS | PASS |
| api\tickets.spec.ts :: GET /tickets uses supported priorities | PASS | PASS | PASS | PASS | PASS |
| api\tickets.spec.ts :: GET /tickets uses supported statuses | PASS | PASS | PASS | PASS | PASS |
| api\tickets.spec.ts :: GET /tickets returns ISO calendar dates | PASS | PASS | PASS | PASS | PASS |
| api\tickets.spec.ts :: GET /tickets/1 matches its collection record | PASS | PASS | PASS | PASS | PASS |
| api\tickets.spec.ts :: GET /tickets/999 returns HTTP 404 | PASS | PASS | PASS | PASS | PASS |
| ui\tickets.spec.ts :: shows the ticket page heading and table @smoke | PASS | PASS | PASS | PASS | PASS |
| ui\tickets.spec.ts :: uses the Support Tickets document title | PASS | PASS | PASS | PASS | PASS |
| ui\tickets.spec.ts :: shows all five ticket column headings | PASS | PASS | PASS | PASS | PASS |
| ui\tickets.spec.ts :: renders the five seeded ticket rows | PASS | PASS | PASS | PASS | PASS |
| ui\tickets.spec.ts :: preserves the ticket ID order from the data file | PASS | PASS | PASS | PASS | PASS |
| ui\tickets.spec.ts :: renders unique ticket IDs | PASS | PASS | PASS | PASS | PASS |
| ui\tickets.spec.ts :: renders five cells for every ticket row | PASS | PASS | PASS | PASS | PASS |
| ui\tickets.spec.ts :: does not render blank ticket cells | PASS | PASS | PASS | PASS | PASS |
| ui\tickets.spec.ts :: renders ticket 1 with its expected values | PASS | PASS | PASS | PASS | PASS |
| ui\tickets.spec.ts :: renders ticket 2 with its expected values | PASS | PASS | PASS | PASS | PASS |
| ui\tickets.spec.ts :: renders ticket 5 with its expected values | PASS | PASS | PASS | PASS | PASS |
| ui\tickets.spec.ts :: renders ticket 3 with its expected values | PASS | PASS | PASS | PASS | PASS |
| ui\tickets.spec.ts :: renders ticket 4 with its expected values | PASS | PASS | PASS | PASS | PASS |
| ui\tickets.spec.ts :: renders non-empty ticket titles | PASS | PASS | PASS | PASS | PASS |
| ui\tickets.spec.ts :: renders a unique title for each ticket | PASS | PASS | PASS | PASS | PASS |
| ui\tickets.spec.ts :: renders a category for every ticket | PASS | PASS | PASS | PASS | PASS |
| ui\tickets.spec.ts :: uses only supported ticket categories | PASS | PASS | PASS | PASS | PASS |
| ui\tickets.spec.ts :: uses only supported priority values | PASS | PASS | PASS | PASS | PASS |
| ui\tickets.spec.ts :: renders a status badge for every ticket | PASS | PASS | PASS | PASS | PASS |
| ui\tickets.spec.ts :: uses only supported status values | PASS | PASS | PASS | PASS | PASS |

## Flaky tests

None observed.

## Consistently failing tests

None observed.

Each run has a separate HTML report and JSON result file under `reports/five-runs/`.
