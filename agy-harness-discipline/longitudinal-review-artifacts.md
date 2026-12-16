---
title: "Persist longitudinal repository reviews as tracked manifest, Markdown, and JSONL artifacts under the configured explainer root"
applies_when:
  - adding, updating, or consuming /repo-analyze or structured longitudinal explainer artifacts (manifest.json + review-*.md/jsonl)
  - implementing review-diffing or maturity-tracking workflows that compare snapshots across commits
  - configuring Compound Engineering explainer storage for recurring repository audits
tags: [review, artifacts, explainers, jsonl, longitudinal]
status: working-rule
---

Repositories that maintain recurring structured architecture or maturity reviews should store them as synchronized, diffable artifacts so follow-up waves measure concrete progress.

- Write tracked explainer artifacts under `<docs_root>/explainers/` when `docs_root` is set in `.compound-engineering/config.yaml`, defaulting to `.compound-engineering/artifacts/explainers/` when unset for `/repo-analyze` workflows. Check `git check-ignore -q` before writing and never force-add ignored files.
- Keep three synchronized files per snapshot: `manifest.json` (`repo-analyze.manifest/v1` with `latest_review_id`, `latest_sha`, and `reviews[]`), `review-dd-mm-yyyy.md` (`repo-analyze.review/v1` with YAML frontmatter), and `review-dd-mm-yyyy.jsonl` (`repo-analyze.record/v1` emitting `meta`, `axis`, `workflow`, `metric`, `gap`, and `role_note` records).
- Never silently clobber an existing same-day review: append `-2`, `-3`, etc. unless explicit overwrite was requested. On overwrite, compute deltas against the previous distinct `prev_review_id` (never self), and confirm `prev_sha` exists via `git cat-file -e` before running commit-range diffs.

**Exception:** Ephemeral read-only reviews (`no-save`) or ordinary one-off `/ce-explain` docs that do not maintain a longitudinal manifest.
