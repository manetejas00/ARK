# Git workflow

Remote: `https://github.com/manetejas00/ARK.git`. Integration branch: `main`.

## Before editing

```powershell
git status -sb
git diff
git log -8 --oneline
```

If the worktree has someone else's changes, leave those files untouched.

## Branches

Use `feature/`, `fix/`, `refactor/`, `docs/`, `test/`, or `chore/`, then a short description. This environment work is on `docs/engineering-environment`.

## Commits

Stage only the files that belong to the change. Read the diff. Message the reason, in the imperative, in one or two sentences. Do not commit `.env`, `.env.local`, or key files.

## Pull requests

Push and open a pull request only when asked. Use `gh pr create`. Describe what changed, why, and which checks ran.

## Prohibited unless the user asks in that conversation

Force push, hard reset, `git clean`, deleting branches, merging into `main`, and skipping hooks.

The agent instructions for this flow are in [skills/git-workflow/SKILL.md](skills/git-workflow/SKILL.md).
