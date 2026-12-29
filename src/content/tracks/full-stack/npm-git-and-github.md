---
title: "Checkpoint 2: packages and teamwork"
description: "Manage libraries with npm and changes with Git and GitHub."
order: 3
minutes: 14
level: "Beginner"
quiz:
  - question: "Which file should you commit so installs are repeatable?"
    options: ["package-lock.json", "node_modules", ".env"]
    answer: 0
    explain: "The lock file records the exact versions."
  - question: "What is a pull request for?"
    options: ["Reviewing a change before it is merged", "Downloading the newest packages", "Deleting a branch from your laptop"]
    answer: 0
    explain: "It is where a team reads and discusses the change."
  - question: "You committed a password. What must you do?"
    options: ["Change the password straight away", "Remove the line in a new commit", "Rename the file that held it"]
    answer: 0
    explain: "It stays in the history, so treat it as public."
task: "Put your tracker on GitHub. Make a branch, change something, open a pull request and merge it."
solution: |
  git switch -c add-delete-button
  git add app.js
  git commit -m "Add delete button"
  git push -u origin add-delete-button
  # open the pull request on GitHub, review it, merge it
---

Real projects use other people's code and are changed by several people.

## npm

```bash
npm init -y          # create package.json
npm install date-fns # add a library
npm ci               # install exactly what the lock file says
```

Before you add a package, check that it is maintained, how large it is and whether you could write the few lines yourself.

## Git

```bash
git init
git add .
git commit -m "First working page"
git log --oneline
```

Add a `.gitignore` before your first commit:

```text
node_modules
dist
.env
```

## GitHub

Push your work, then use a branch and a pull request for every change, even when you work alone. Read your own diff before you merge it.

The [version control lesson](/courses/software-engineering/version-control/) goes further, including conflicts.

## Worked example

One change on its own branch, from start to merge:

```bash
git init -b main
git add .
git commit -m "Add the first page"

git switch -c show-status
# edit a file
git commit -am "Show the status"

git switch main
git merge --no-ff show-status -m "Merge show-status"
git branch -d show-status
```

`git log --graph --format=%s` then draws the branch joining back:

```text
*   Merge show-status
|\
| * Show the status
|/
* Add the first page
```

On GitHub, push the branch and open a pull request instead of merging on your own machine.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Committing `node_modules` or `.env` | Add `.gitignore` before the first commit. |
| One huge commit | Commit each small change that works. |
| Deleting a secret in a later commit | It stays in the history. Change the secret. |

## Key takeaways

- Commit the lock file, not `node_modules`.
- Small commits with clear messages.
- Secrets never go into Git.
