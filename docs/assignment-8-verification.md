# Assignment 8 verification — read-only Data API

Official specification: [Week 3 Assignment 8](https://github.com/mrinal1224/React-Native-2028/blob/main/assignments/2.md#assignment-8--secure-and-test-the-campusstore-data-api).

## Security setup

In the student's development project, inspect Data API settings, exposed schemas/tables, existing grants, inherited roles and policies before running `database/permissions.sql`. Enable the Data API and expose `public.category` and `public.products` explicitly where supported. Do not apply this script to the instructor's project or production. The script is safe to rerun for its own two named SELECT policies. It stops if unrelated catalogue policies or effective client write privileges remain; review those in the dashboard before retrying. It never creates a client write policy or disables RLS.

Data API exposure makes a table addressable by HTTP. A database GRANT allows an operation such as SELECT. RLS policies choose which rows that operation can see. The publishable key identifies the project and sends guest requests as `anon`; it is not a secret and does not override grants or RLS. Secret and legacy service-role keys are privileged and must never appear in the Expo bundle, Postman export, screenshots or repository. SQL Editor queries usually run with elevated access, so success there does not prove guest API access.

Expected after applying permissions on the A6 schema: `anon` and `authenticated` can SELECT both tables, cannot INSERT/UPDATE/DELETE either table, RLS is on, all categories are readable, and only `is_available = true` products are readable. Record **actual** introspection output from the queries at the end of `database/permissions.sql` before claiming this state.

## Postman procedure

Import [`evidence/assignment-8/postman-collection.json`](../evidence/assignment-8/postman-collection.json). In a **local Postman environment**, fill `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`, an actual seeded `CATEGORY_ID`, an actual `PRODUCT_ID`, and that product's `ORIGINAL_PRICE`. Keep the exported collection placeholders empty. Choose No Auth; the collection sends only the `apikey` header. Run the five GET requests and compare returned IDs, categories and prices to the actual seeded SQL results. Use the selected-price GET to record the price before and after the carefully controlled no-op PATCH. A 200 response with zero updated rows is **not** write-denial proof; require an explicit 401/403 permission failure and confirm the unchanged price plus effective database privileges.

If using the optional availability demonstration, have an authorized administrator temporarily set one development product's `is_available` to false, confirm it disappears from a guest GET, and restore the original value. Record both rows and restoration. Never test this on production.

If Postman is unavailable but authorized API access is available, equivalent real `curl` requests may be recorded as CLI tests, accurately labeled. Do not publish live keys, authorization headers or tokens in logs.

| Check | Status |
|---|---|
| SQL and sanitized Postman collection reviewed locally | PASS — source review only |
| JSON parsing, `npx tsc --noEmit`, `npm run lint`, `git diff --check` | PASS — executed locally |
| Expo Doctor | A8 attempt stalled reading local dependencies and was stopped; the completed A6 run returned 17/20 due file-read and network errors |
| Data API exposure and public GET | PASS — Codex observed HTTP 200 for both tables on 9 December 2026 |
| Grants, policies and RLS in development project | UNCONFIRMED — raw introspection output not supplied |
| Denied PATCH (HTTP 401) | STUDENT-REPORTED PASS — response not reviewed by Codex |
| Unchanged price after denied PATCH | UNCONFIRMED — no before/after result supplied |
| Unavailable product hidden and restored | NOT EXECUTED |
| Two genuine screenshots and 30–60-second demo | PENDING — no A8 media in repository |

Save redacted real request/response evidence under `evidence/assignment-8/`, screenshots under `screenshots/assignment-8/`, and a real walkthrough under `demo/assignment-8/`. A local SQL file or a screenshot alone does not prove the API's security. This implementation checkpoint is not a verified submission tag.

## Student-reported completion (9 December 2026)

The student reports successful public GET tests and a **401 response to PATCH**. Codex independently made read-only guest GET requests using the locally ignored publishable configuration: both `category` and `products` returned HTTP 200, with 5 and 15 rows respectively. Codex did not execute PATCH or inspect the student's Postman response, effective grants, RLS policy output, or before/after price. The denied write is **student-reported**; the detailed security configuration and unchanged-price confirmation remain unconfirmed. Redacted response evidence, genuine screenshots and a demo are still absent; no A8 submission tag has been created.
