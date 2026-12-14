# AI log

Every time you give an AI tool a significant prompt, add an entry. Three lines each.
"Nothing was wrong" is allowed, but it is rarely true. Your instructor will read this.

## Build 1

### Prompt 1: Build 1 audit and reference generator correction
- **What I asked:** Review the existing Build 1 implementation against docs/build-1.md and identify any requirement gaps.
- **What came back:** The audit identified that the reference generator was named referenceCode() instead of the required newReference().
- **What was wrong (or "nothing"):** The function name did not match the Build 1 requirement. I renamed it, updated its imports and usages, reran all 43 tests, checked the demo, and verified the benchmark.

## Build 2

### Prompt 1: Build 2 prompt (docs/build-2.md)
- **What I asked:** Implement Build 2 according to the requirements in docs/build-2.md, including event publishing, ticket tiers, booking, merge sort, search, filtering, sorting and automated tests.
- **What came back:** The Build 2 domain functionality and automated tests were implemented.
- **What was wrong (or "nothing"):** During review, the event search test file was found to be missing its final closing bracket. We corrected it and verified that all 53 tests passed.

### Prompt 2: Build 2 requirements and test review
- **What I asked:** Review the Build 2 requirements, user stories, tests and documentation for remaining gaps.
- **What came back:** The review identified that the three S04 acceptance criteria had not been filled in and that the Build 2 AI log entries were incomplete.
- **What was wrong (or "nothing"):** The S04 criteria and AI log entries were incomplete. We filled in the three S04 criteria based on the existing implementation and tests, and documented the review findings.

### Prompt 3: Build 2 final test audit
- **What I asked:** Check for missing Build 2 acceptance-test coverage, verify merge sort stability, and run the complete test suite.
- **What came back:** The review found that price-filter tests did not explicitly cover events without ticket tiers.
- **What was wrong (or "nothing"):** Added a test for events without ticket tiers, corrected its expected result, and verified that all 54 tests passed. Merge sort stability and input immutability were also verified.

## Build 3

### Prompt 1: Build 3 prompt (docs/build-3.md)
- **What I asked:** Add the architecture diagrams, booking state machine, Node HTTP router/server, configuration, startup script, and tests.
- **What came back:** A layered architecture document, explicit booking transitions, static-file HTTP server, `/health` route, startup configuration, and `node:test` coverage.
- **What was wrong (or "nothing"):** The first server draft relied on an implicit response/request property for HEAD handling and had redundant error-status logic; both were simplified. Added a regression test proving static requests cannot escape `public/`.

## Build 4

### Prompt 1: Build 4 REST API implementation
- **What I asked:** Implement Build 4 according to `docs/build-4.md`, following the architecture rules. This included an async in-memory repository, event and booking services, mock payment gateway, REST API routes, API documentation, and automated API tests.
- **What came back:** The implementation provided the API endpoints, separated services and repositories, mock payment processing, OpenAPI documentation, and tests.
- **What was wrong (or "nothing"):** During review, minor formatting issues were found in `eventService.js`, `bookingService.js`, and `routes.js`. The in-memory repository and services were reviewed, and the complete API was manually tested with curl. All 98 automated tests passed. The known booking concurrency gap was intentionally left for Build 5, as required.

### Prompt 2: Build 4 test coverage review
- **What I asked:** Review the Build 4 tests for missing inventory coverage and verify the complete test suite.
- **What came back:** The review identified missing inventory regression tests and date-validation cases that needed explicit coverage.
- **What was wrong (or "nothing"):** Restored the missing inventory tests, added date-validation regression cases, and verified that all 102 automated tests passed.

### Prompt 3: Build 4 final review and verification
- **What I asked:** Perform a final review of the Build 4 implementation, documentation, API behavior, regression tests, and supporting tools before committing.
- **What came back:** The review covered the domain, services, repository, HTTP routes, OpenAPI document, tests, README, API examples, Hoppscotch collection, and OpenAPI export script. The live `/health`, `/docs`, and `/openapi.json` endpoints were checked. Malformed JSON correctly returned HTTP 400 with `INVALID_JSON`, and the health endpoint remained available afterward. The exported OpenAPI document and Hoppscotch files matched the upstream Build 4 versions.
- **What was wrong (or "nothing"):** The final test run passed all 105 tests across 23 suites, with no failures or skipped tests. The inventory demo also completed with the expected booking, sold-out, cancellation, and FIFO waitlist behavior. `git diff --check` reported no whitespace errors; only LF/CRLF line-ending warnings appeared. The known concurrent-booking inventory race remains intentionally deferred to Build 5. The OpenAPI booking status schema also includes future statuses (`refunded` and `checked_in`) that are not active Build 4 booking states. No staging, commit, or push was performed.

## Build 5

### Prompt 1: SQLite persistence and overselling fix
- **What I asked:** Implement Build 5 according to `docs/build-5.md`, including SQLite persistence, database constraints, atomic seat reservation, seed data, and an overselling demonstration.
- **What came back:** Added the SQLite schema, database connection, SQLite repository, server integration, seed script, overselling demo, and automated tests for persistence, constraints, and concurrent booking.
- **What was wrong (or "nothing"):** The earlier read-check-write booking flow could oversell tickets under concurrent requests. The demo reproduced the issue with 50 attempts for the final available seat. With the SQLite atomic update, exactly one attempt succeeded and 49 received `SOLD_OUT`; total bookings remained 10 for 10 seats.

### Prompt 2: Build 5 review and verification
- **What I asked:** Review the Build 5 implementation against the reference and run the existing tests to identify regressions.
- **What came back:** The review identified differences in event-search timestamp ordering and date validation. The event-search implementation and tests were aligned with the Build 5 reference, and strict ISO date validation was added and reused by event search.
- **What was wrong (or "nothing"):** The earlier search implementation compared calendar dates rather than full timestamps, and date validation accepted invalid date values. After the corrections, all 150 automated tests passed. The overselling demo confirmed one successful reservation for the final available seat and 49 `SOLD_OUT` responses. The seed script added four published events, and the generated OpenAPI document matched the upstream Build 5 version.