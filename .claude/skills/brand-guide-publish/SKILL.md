---
name: brand-guide-publish
description: Publish a finished change to the live SMART Brand Guide (brand.smartcommunications.com). Use when the person says "publish my change", "push it", "make it live", or asks to send their edits to GitHub. Pushing to main publishes the live site, so this skill always stops for an explicit yes before pushing.
---

# Publish a change to the brand guide

Pushing to `main` publishes https://brand.smartcommunications.com in about a minute. Follow `CLAUDE.md` (read it first if you haven't this session). Work through these steps in order and don't skip the stop in step 5.

## 1. Get the latest copy

Run `git fetch` and `git status -sb`. If `main` is behind, run `git pull --rebase`. If that stops on a conflict, show the person both versions of each conflicting part in plain English, ask which to keep, resolve it, and go back to step 3 (the preview must be checked again).

## 2. Say what's changing

List the changed files (`git status --short`) and describe each change in one plain sentence. If nothing has changed, say so and stop.

Stop and ask before going on if the change includes any of these, because `CLAUDE.md` forbids them or they need a decision:
- font files (Proxima Nova, Segoe UI), full-size stock photos, or anything that looks like a password, key or token
- a file over 50 MB (GitHub warns above 50 MB and refuses above 100 MB)
- removing the `noindex` tags, or adding a `robots.txt`
- files outside `site/` other than `CLAUDE.md` and `.claude/`

## 3. Check the preview and the version tags

- Confirm the person has seen the change in the local preview (http://localhost:4180) at desktop width and at phone width (about 375 px). If they haven't, start the preview, show them, and wait.
- If any `.css` or `.js` file changed, check its `?v=` tag was raised in the HTML pages that load it, as `CLAUDE.md` describes (date plus a letter, all tags on that page together). Raise them if not, and say so.
- If a logo or icon file changed, check the matching zip in `site/assets/downloads/` was rebuilt.

## 4. Save the change (commit)

Stage only the files that belong to this change, and commit with a short plain-English message that says what changed for a visitor (for example "Typography: new intro wording"). Never commit with `-a` blindly, and never commit files from `.claude/` other than `launch.json` and `skills/`.

## 5. Stop and ask

Ask one question: publish this to the live site now? Name the commit message and say that pushing makes it live in about a minute. Wait for a clear yes in the person's own words. Anything else (silence, "maybe", a question) means don't push. A yes covers this push only.

## 6. Push

`git push origin main`.
- `rejected` / "fetch first": someone published meanwhile. Pull (step 1), let the person re-check the preview if their change touched the same area, and ask again before pushing.
- `could not read Username` or `403` / `Permission denied`: hand over to the `brand-guide-setup` skill's sign-in or access check. Don't try other ways to authenticate.

## 7. Watch the publish

Find the run for the pushed commit (`gh run list --limit 5`) and wait for it (`gh run watch <id> --exit-status`).
- If it fails with `No artifacts named "github-pages" were found`, that's a timing glitch on GitHub's side: re-run it (`gh run rerun <id>`) or start a fresh one (`gh workflow run pages.yml --ref main`). Retry up to three times, then tell the person and point them to the repository's Actions tab. The live site keeps the previous version meanwhile.
- Any other failure: show the error lines (`gh run view <id> --log-failed`) and explain them before doing anything else.

## 8. Check the live site

Fetch the changed page from https://brand.smartcommunications.com (add a throwaway query string such as `?nc=123` to skip caches) and confirm the change is there. Tell the person it's live, with the link, and that their own browser may show the old version for up to 10 minutes.
