# CampusStore Week 3 final review — Assignments 6–10

Reviewed against the [official Week 3 assignment](https://github.com/mrinal1224/React-Native-2028/blob/1c7d4e6eeb8c741d2231a363838ed713c2ac2171/assignments/2.md), [teaching notes](https://github.com/mrinal1224/React-Native-2028/blob/1c7d4e6eeb8c741d2231a363838ed713c2ac2171/docs-notes/week3.md) and [A1–A5 brief](https://github.com/mrinal1224/React-Native-2028/blob/1c7d4e6eeb8c741d2231a363838ed713c2ac2171/assignments/1.md), retrieved 9 December 2026 from upstream `main` at `1c7d4e6`. The official assignment is the grading specification; this is a source and local-check audit, **not a grade or a verified live submission**.

## Baseline and progression

Initial local `main` and `origin/main` were `804a6b3aa81edd7a497313d2798311839d530ec9`; the only pre-existing submission tag was `assignment-1`. The working tree had one pre-existing untracked `node_modules.link` symlink, left intact. Existing A1–A5 commits, approved styling, search preview, tabs, category navigation and ADD Alert were preserved. No force push or tag rewrite was used.

| Assignment | Implementation source | Backend verification | Media | Commit | Tag | Submission |
|---|---|---|---|---|---|---|
| A6 | Schema SQL and relationship guide prepared | BLOCKED: project not connected | Pending | [`620fd63`](https://github.com/Aparna-Singha/campusstore-mobile/commit/620fd637c6cbf6e6ad5564dd7d8405f977742a6f) | Deferred | Pending |
| A7 | Idempotent seed, queries and manual insertion guide prepared | BLOCKED: no live query results | Pending | [`39ebacd`](https://github.com/Aparna-Singha/campusstore-mobile/commit/39ebacd6567380d6e038ac8febbad651aab39b76) | Deferred | Pending |
| A8 | Read-only security SQL and sanitized Postman collection prepared | BLOCKED: grants, RLS and guest HTTP not tested | Pending | [`b5db40d`](https://github.com/Aparna-Singha/campusstore-mobile/commit/b5db40d1fcedb6bffa110cc22868d5d0df0268cf) | Deferred | Pending |
| A9 | SDK client and live Home category source prepared | BLOCKED: no configured development project | Pending | [`65a464c`](https://github.com/Aparna-Singha/campusstore-mobile/commit/65a464c3137b64d5ffaa1f83f4c52e4027a35d0b) | Deferred | Pending |
| A10 | Live product query source and odd-row layout prepared | BLOCKED: no configured development project | Pending | [`379423f`](https://github.com/Aparna-Singha/campusstore-mobile/commit/379423f770cdac8b82bd28bfcc6b47607b41ad0f) | Deferred | Pending |

## Rubric comparison (maximum 100 marks)

| Assignment | Official maximum | Source coverage | Missing proof for a submission |
|---|---:|---|---|
| A6 — schema | 20 | Two exact tables, generated IDs, FK, constraints, RLS, first-time SQL | Real project creation/application, constraint and RLS results |
| A7 — seed and SQL | 20 | 5 category/15 product source rows; 4/4/4/3/0; rerun conflict handling; ten SQL exercises | Actual counts/query output, manual Table Editor insertion, update result |
| A8 — Data API security | 20 | SELECT-only grant/RLS script, inherited-write guard, Postman placeholders | Data API exposure, real privilege/policy inspection, guest GET and denied PATCH |
| A9 — live Home | 20 | SDK, public env template, typed categories, async states, cleanup and original UI | Live category load/edit and Android interaction evidence |
| A10 — live products | 20 | Typed product model, two server reads, route reset, error/empty states and odd-grid cell | Live product filtering/edits, phone regression and media |
| **Total** | **100** | **Implementation source prepared** | **No mark or completed submission claimed** |

## Actual checks and limits

- A6–A8: locally reviewed SQL, JSON and scope; TypeScript/lint passed. `npm audit` reported three moderate, zero high and zero critical findings. Expo Doctor's first completed run was 17/20 because of local read and network errors; later no-dependency-change attempts stalled.
- A9: `npx expo install @supabase/supabase-js` installed version 2.120.0. TypeScript and lint passed. Android export passed with a 1,343-module bundle. Expo Doctor completed 19/20; the sole issue was pre-existing SDK 58 version alignment for `@expo/ui`, `expo` and `expo-router`. Audit again found three moderate, zero high/critical findings.
- A10: TypeScript, lint and `git diff --check` passed. Android export passed with a 1,341-module bundle. Expo Doctor completed 19/20 with the same three pre-existing version alignment warnings. Audit found three moderate, zero high/critical findings. See [A10 verification](assignment-10-verification.md).
- No authorized Supabase project connection or publishable configuration was available to this workspace at review time. SQL files are **not proof of deployed tables**. Proposed seed counts are **not observed database counts**. A public key alone is **not proof of secure grants or RLS**.

## Security review

`.env` is ignored and `.env.example` has empty values. The mobile module accepts only a publishable key and creates a guest-only client; no database password, secret/service-role key or auth session persistence is included. The A8 script keeps RLS on, grants only SELECT, and aborts for unexpected policies or effective table/column writes. The Postman collection contains placeholders only. Actual client write denial, unchanged price and unavailable-product hiding still require live checks.

## Remaining actions before submission tags

1. Connect the student's existing Supabase development project through an authorized integration. Inspect Table Editor, SQL Editor, Data API exposure, roles and existing policies before applying SQL. Do not touch the instructor's or a production project.
2. Apply and verify `database/schema.sql` if the project is fresh; otherwise reconcile its actual schema safely. Seed and run query exercises, including the manual insertion and targeted image update. Record actual counts and constraint failures without leaving test rows.
3. Apply reviewed permissions, inspect effective grants/RLS, run real guest Postman requests and a denied no-op PATCH, confirm the price unchanged, and test unavailable-product hiding/restoration.
4. Put only the project URL and publishable key in a local ignored `.env`. Verify A9 and A10 live updates and all regression flows on the student's Android phone.
5. Capture two genuine screenshots and a 30–60-second demo for **each** A6–A10 milestone using [the capture guide](WEEK3-MEDIA-CAPTURE.md). Add actual evidence to the appropriate milestone snapshot before creating its annotated `assignment-N` tag. Never point all tags at the final code or fabricate screenshots.

The [viva guide](WEEK3-VIVA.md) answers all fifteen official Week 3 prompts using this application's schema and code.
