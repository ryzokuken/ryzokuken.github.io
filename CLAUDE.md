# ryzokuken.github.io

Personal website for Ujjwal Sharma (ryzokuken), built with [Eleventy](https://www.11ty.dev/) 3.x and LiquidJS templates. Deployed to GitHub Pages via GitHub Actions.

Product context (audience, purpose, constraints) lives in `PRODUCT.md`.

## Workflow

Work on a branch and open a pull request against `main`. A merge to `main` deploys the live site, so never merge or push to `main` without Ujjwal's explicit yes. `pnpm validate` gates the merge and the deploy, but it does not notice changed wording, missing entries or a different look. The `changes` job in CI reports those: read its summary, and tell Ujjwal about anything the task didn't ask for. Hooks come from `pnpm install`. `pnpm lint:actions` (also run on push) needs `actionlint` and `zizmor` installed on the machine. The link crawl, `pnpm test:links`, is not part of `validate`; a weekly workflow runs it.

## Development rules

- Validate source files in `src/`, not the generated output in `_site/`.
- Agent working files (walkthroughs, plans, `.impeccable/critique/`, `.claude/settings.local.json`) stay out of the repo; the last two are gitignored.
- To verify speaker or event data, use the source list in the `fixing-dead-links` skill before making changes.

## Data conventions

### `src/_data/talks.json`

- **date**: ISO 8601 year and month, `"YYYY-MM"`. Always include the month. Store dates this way and format them only in templates, with the `formatMonth` filter.
- **location**: `"City, CC"` using ISO 3166-1 alpha-2 country codes. Use `"Online"` for virtual events.
- **flag**: Emoji flag matching the country code. Use `🌐` only for events with no geographic association.
- **links**: Include `conf`, `video`, `slides`, `meetup`, or `event` as applicable. Add `video` whenever recordings exist.
- **title**: Exact talk title, with `<em>` or `<code>` for emphasis or code. Append `\*` for undelivered talks (accepted, but not given by Ujjwal).
- **Upcoming talks** need no flag: a talk is upcoming until its month ends, unless it is marked undelivered. The build works this out (`lib/talks.js`), and `src/js/upcoming.js` corrects a page viewed in a later month than it was built. If a talk falls through, mark it undelivered.
- **Sorting**: Talks within a year are ordered chronologically (earliest first).

### `src/_data/podcasts.json`

Holds podcast appearances and interviews; the page lists them in one table.

- **date**: Same `"YYYY-MM"` format. If the publication month is unknown, use the month the episode was posted online.
- **url**: Direct link to the episode page (not just the show's homepage).
- **Sorting**: Entries are ordered chronologically across the entire array (earliest first).

### `src/blog/*.md`

- **date**: The publication date as `YYYY-MM-DD`, set by hand and left alone on later edits. Never `Last Modified` or a missing date: CI resolves both to the day of the deploy. `test/posts.test.js` enforces this.

### `src/projects.md`

- Every claim should be publicly verifiable. Link the source on the page where it helps the reader, and record it in `docs/project-sources.md` either way.

## Website design guidelines

`DESIGN.md` is the authority for visual decisions, including responsive behavior and dark mode. Mind its Understatement Rule: the site never names or labels itself as a spec. Domain terms live in `GLOSSARY.md`.

### Emoji

The site uses country flags and icons throughout. Windows lacks native support for emoji flags; Twemoji is loaded from a CDN in `src/_includes/layout.liquid` on pages that set `flags: true` in front matter.

## Agent skills

### Web platform guidance

Run the `modern-web-guidance` commands with `pnpx` in place of `npx -y`. `npx` stops with `EBADDEVENGINES` in this repo unless the machine's own Node is 26 or later.

### Issue tracker

Issues live as GitHub Issues in `ryzokuken/ryzokuken.github.io`. See `docs/agents/issue-tracker.md`.

### Triage labels

Default five-role vocabulary (`needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`). See `docs/agents/triage-labels.md`.

### Domain docs

Single-context layout: `GLOSSARY.md` + `docs/adr/` at the repo root. See `docs/agents/domain.md`.
