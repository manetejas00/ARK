---
name: git-workflow
description: >
  ARK Git and GitHub workflow. Use when creating branches, committing, opening
  pull requests, resolving conflicts, or reviewing history. Do not use this for
  GitHub Actions authoring or general feature coding.
---

# ARK Git workflow

This is the project Git skill. It is not a GitHub Actions skill.

## Inspect first

Run `git status`, `git diff`, and `git log` before changing history or branches. Preserve unrelated user changes. Do not stage `.env`, `.env.local`, credentials, or other secrets.

## Branch names

The current integration branch is `main`. There is no other convention in history. Use:

- `feature/`
- `fix/`
- `refactor/`
- `docs/`
- `test/`
- `chore/`

Create the branch from the current `main` unless the user names a different base.

## Commits

Review the diff before every commit. Use a short imperative message that says why the change exists. Do not commit an empty tree. Do not skip hooks. Do not amend a commit you did not create in this conversation, and do not amend a commit that has been pushed.

## Safety

- Do not force-push.
- Do not `reset --hard`, `clean`, or delete branches unless the user explicitly asks.
- Do not merge into `main` unless the user explicitly asks.
- Do not push unless the user explicitly asks.
- Do not rebase published history.

## Pull requests

When the user asks for a pull request, push the feature branch with upstream tracking and open it with `gh pr create`. Include a summary and a test plan. Return the PR URL.

## Conflicts

Stop on a conflict, name the files, and resolve only those hunks. Do not discard either side without reading it.
