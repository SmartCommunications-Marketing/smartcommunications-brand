---
name: brand-guide-setup
description: First-time setup check for the SMART Brand Guide repository. Use when someone is setting up this project on a new Mac, says "run the brand guide setup check", asks whether they're ready to edit or publish the brand guide, or a push fails with a sign-in or permission error.
---

# Brand guide setup check

Check that this Mac is ready to edit and publish the SMART Brand Guide, fix what can be fixed safely, and tell the person exactly what to do about the rest. Read `CLAUDE.md` first if you haven't this session. The person may be new to Terminal and GitHub: explain in plain English, one step at a time, and give each command they must run themselves in its own `bash` code block.

## Rules

- Never sign in for the person, and never type, ask for or handle passwords, one-time codes or tokens. GitHub sign-in is always theirs (`gh auth login`).
- Never install Homebrew for them: its installer needs their Mac password. Point them to https://brew.sh.
- You may install `git` and `gh` with `brew install git gh` once Homebrew works, after saying what you're installing.
- Don't change anything on GitHub (settings, access, the custom domain) and don't push.

## Checks, in order

Stop at the first check that fails, explain the fix, and offer to run the check again once they've done it.

1. **Homebrew:** `brew --version`. On Apple Silicon, also try `/opt/homebrew/bin/brew --version`. If it exists but isn't found, the shell PATH is missing it: tell them to run the two "Next steps" commands Homebrew printed at install (they add `eval "$(/opt/homebrew/bin/brew shellenv)"` to `~/.zprofile`), then open a new Terminal window.
2. **Tools:** `git --version`, `gh --version`, `python3 --version`. Offer `brew install git gh` for a missing one. Python 3 comes with Apple's Command Line Developer Tools: if missing, tell them to run `xcode-select --install` and click Install.
3. **GitHub sign-in:** `gh auth status`. If they aren't logged in, give them these steps and wait:
   - run `gh auth login`
   - choose **GitHub.com**, then **HTTPS**, answer **Yes** to "Authenticate Git with your GitHub credentials", then **Login with a web browser**
   - copy the one-time code, press Return, paste it in the browser page and click **Authorize**
   - wait for "✓ Logged in as …" before closing Terminal
   If they're logged in but git can't use it (`could not read Username`), run `gh auth setup-git`.
4. **Git name and email:** `git config --global user.name` and `git config --global user.email`. If either is empty, give them the two `git config --global` commands to run with their own name and the email on their GitHub account.
5. **This repository:** confirm the current folder is a clone (`git remote get-url origin` names `SmartCommunications-Marketing/smartcommunications-brand`). If it isn't a git repository at all (for example a ZIP download), explain that it can't pull or publish, and give them the clone command: `gh repo clone SmartCommunications-Marketing/smartcommunications-brand`, run from the folder they want it in (the team uses `~/Claude/Projects/Smart Communications/Brand Guide`).
6. **Write access:** `gh api repos/SmartCommunications-Marketing/smartcommunications-brand --jq .permissions.push`. If it isn't `true`, they can read but not publish: tell them to send their GitHub username to Alistair (the repository owner) for Write access, and to accept the invitation email.
7. **Latest copy:** `git pull`. If they have uncommitted changes, say so and list them (`git status --short`) instead of pulling over them.
8. **Local preview:** start it with the project's launch configuration (`.claude/launch.json`, server name `brand-site`) if your tools can, otherwise run `python3 tools/serve.py` in the background. Open http://localhost:4180 and confirm the page loads. If port 4180 is already in use, a preview is probably already running: check that address first.

## Finish

Report each check as passed or what's left to do, in a short list. When everything passes, say they're ready, and remind them of the loop: ask for a change, check it in the preview at desktop and phone width, then `/brand-guide-publish`.
