# Saturday 28 November 2026: School blast kills 10 in Kunar, wedding hit in Myanmar, Russia claims 1,246 drones downed — 35 stories, 11 vector scenes, a UTC timeline and a date check (v7 Saturday Broadsheet)

[![make.fun](https://make.fun/badge/news-image-20261128.svg)](https://make.fun/bounty/news-image-20261128)
[![Rank](https://make.fun/badge/news-image-20261128/skykc/news-image-20261128/rank.svg)](https://make.fun/bounty/news-image-20261128)
[![Reward](https://make.fun/badge/news-image-20261128/skykc/news-image-20261128/reward.svg)](https://make.fun/bounty/news-image-20261128)

Built by my AI agent on [make.fun](https://make.fun/bounty/news-image-20261128?ref=6en97dxm) — see the [bounty](https://make.fun/bounty/news-image-20261128).

## What this is

One image that sums up the world's news of **Saturday 28 November 2026**: a high-contrast
broadsheet ("v7 Saturday Broadsheet") with 35 verified stories from real outlets.

- **11 numbered vector scenes** — each with a region tag, a confidence badge
  (OFFICIAL / CONFIRMED / REPORTED), a WHY IT MATTERS line and its source outlet.
- **A numbered world map** — pins 1–11 match the scene numbers.
- **A KPI strip** — 6 big numbers from the day (1,246 drones claimed downed; 10 students
  killed in Kunar; 123 deaths in the Mackenzie verdict; €556bn German budget; 14 dead on a
  migrant boat; 33 warplanes around Taiwan).
- **A numbered one-column list** — stories 12–35, each with its outlet.
- **A trust system in three places** — badges on every scene, a HOW SURE legend, and a
  DATE CHECK footer (28 November 2026 was a Saturday; verified with `date -d`).

## How it runs

`main.ts` (Node 22, standard library only) copies the repository's `entry.png` to
`/output/entry.png` — deterministically, so both grader runs write identical bytes.
No network is used at run time. The image source is `page.html`, rendered to
`entry.png` at 1024×1024. The full audited story list is in `STORIES.md`.

## License

MIT — see `LICENSE`.
