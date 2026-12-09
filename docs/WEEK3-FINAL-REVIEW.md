# CampusStore Week 3 final review — Assignments 6–10

Reviewed against the [official Week 3 assignment](https://github.com/mrinal1224/React-Native-2028/blob/1c7d4e6eeb8c741d2231a363838ed713c2ac2171/assignments/2.md), [teaching notes](https://github.com/mrinal1224/React-Native-2028/blob/1c7d4e6eeb8c741d2231a363838ed713c2ac2171/docs-notes/week3.md) and [A1–A5 brief](https://github.com/mrinal1224/React-Native-2028/blob/1c7d4e6eeb8c741d2231a363838ed713c2ac2171/assignments/1.md), retrieved 9 December 2026 from upstream `main` at `1c7d4e6`. The official assignment is the grading specification; this is a source and local-check audit, **not a grade or a verified live submission**.

## Baseline and progression

Initial local `main` and `origin/main` were `804a6b3aa81edd7a497313d2798311839d530ec9`; the only pre-existing submission tag was `assignment-1`. The working tree had one pre-existing untracked `node_modules.link` symlink, left intact. Existing A1–A5 commits, approved styling, search preview, tabs, category navigation and ADD Alert were preserved. No force push or tag rewrite was used.

| Assignment | Implementation source | Backend verification | Media | Commit | Tag | Submission |
|---|---|---|---|---|---|---|
| A6 | Schema SQL and relationship guide prepared | Student reports tables, constraints, RLS and rollback checks; Codex observed public reads | Pending | [`620fd63`](https://github.com/Aparna-Singha/campusstore-mobile/commit/620fd637c6cbf6e6ad5564dd7d8405f977742a6f) | Deferred | Pending |
| A7 | Idempotent seed, queries and manual insertion guide prepared | Student reports seed and SQL exercises; Codex observed 5/15 API rows | Pending | [`39ebacd`](https://github.com/Aparna-Singha/campusstore-mobile/commit/39ebacd6567380d6e038ac8febbad651aab39b76) | Deferred | Pending |
| A8 | Read-only security SQL and sanitized Postman collection prepared | Student reports public GET and 401 PATCH; Codex observed HTTP 200 GETs | Pending | [`b5db40d`](https://github.com/Aparna-Singha/campusstore-mobile/commit/b5db40d1fcedb6bffa110cc22868d5d0df0268cf) | Deferred | Pending |
| A9 | SDK client and live Home category source prepared | Public configuration present; device behavior not verified by Codex | Pending | [`65a464c`](https://github.com/Aparna-Singha/campusstore-mobile/commit/65a464c3137b64d5ffaa1f83f4c52e4027a35d0b) | Deferred | Pending |
| A10 | Live product query source and odd-row layout prepared | Public configuration present; device behavior not verified by Codex | Pending | [`379423f`](https://github.com/Aparna-Singha/campusstore-mobile/commit/379423f770cdac8b82bd28bfcc6b47607b41ad0f) | Deferred | Pending |

## Rubric comparison (maximum 100 marks)

| Assignment | Official maximum | Source coverage | Missing proof for a submission |
|---|---:|---|---|
| A6 — schema | 20 | Two exact tables, generated IDs, FK, constraints, RLS, first-time SQL | Raw constraint/RLS/rollback output and media; student reports completion |
| A7 — seed and SQL | 20 | 5 category/15 product source rows; 4/4/4/3/0; rerun conflict handling; ten SQL exercises | Query output, manual insertion/rerun proof and media; 5/15 observed through API |
| A8 — Data API security | 20 | SELECT-only grant/RLS script, inherited-write guard, Postman placeholders | Raw 401 PATCH, privilege/policy and unchanged-price proof plus media; GETs independently observed |
| A9 — live Home | 20 | SDK, public env template, typed categories, async states, cleanup and original UI | Live category load/edit and Android interaction evidence |
| A10 — live products | 20 | Typed product model, two server reads, route reset, error/empty states and odd-grid cell | Live product filtering/edits, phone regression and media |
| **Total** | **100** | **Implementation source prepared** | **No mark or completed submission claimed** |

## Actual checks and limits

- A6–A8: locally reviewed SQL, JSON and scope; TypeScript/lint passed. `npm audit` reported three moderate, zero high and zero critical findings. Expo Doctor's first completed run was 17/20 because of local read and network errors; later no-dependency-change attempts stalled.
- A9: `npx expo install @supabase/supabase-js` installed version 2.120.0. TypeScript and lint passed. Android export passed with a 1,343-module bundle. Expo Doctor completed 19/20; the sole issue was pre-existing SDK 58 version alignment for `@expo/ui`, `expo` and `expo-router`. Audit again found three moderate, zero high/critical findings.
- A10: TypeScript, lint and `git diff --check` passed. Android export passed with a 1,341-module bundle. Expo Doctor completed 19/20 with the same three pre-existing version alignment warnings. Audit found three moderate, zero high/critical findings. See [A10 verification](assignment-10-verification.md).
- The original review had no Supabase configuration. On 9 December 2026 a local ignored `.env` was present, and Codex independently observed public HTTP 200 GET responses with 5 categories and 15 products. The student reports the A6–A8 database and PATCH checks listed above; Codex has not seen their raw results. Public reads alone do not prove constraints, effective grants or RLS.

## Security review

`.env` is ignored and `.env.example` has empty values. The mobile module accepts only a publishable key and creates a guest-only client; no database password, secret/service-role key or auth session persistence is included. The A8 script keeps RLS on, grants only SELECT, and aborts for unexpected policies or effective table/column writes. The Postman collection contains placeholders only. The student reports an HTTP 401 PATCH denial; Codex has not inspected that response, unchanged price or unavailable-product hiding.

## Remaining actions before submission tags

1. Preserve and review the student's actual A6 SQL output for tables, constraints, RLS and rollback checks. Do not rerun `database/schema.sql` on an existing catalogue.
2. Preserve the A7 SQL exercise output, manual insertion/rerun results and targeted image update result. The current public API returns 5 categories and 15 products.
3. Preserve redacted A8 GET and 401 PATCH responses, effective grants/RLS output, and before/after price. Test unavailable-product hiding/restoration if required by the assignment.
4. Keep only the project URL and publishable key in the local ignored `.env`. Verify A9 and A10 live updates and all regression flows on the student's Android phone.
5. Capture two genuine screenshots and a 30–60-second demo for **each** A6–A10 milestone using [the capture guide](WEEK3-MEDIA-CAPTURE.md). Add actual evidence to the appropriate milestone snapshot before creating its annotated `assignment-N` tag. Never point all tags at the final code or fabricate screenshots.

The [viva guide](WEEK3-VIVA.md) answers all fifteen official Week 3 prompts using this application's schema and code.
