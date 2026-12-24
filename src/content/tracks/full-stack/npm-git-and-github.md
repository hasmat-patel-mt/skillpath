---
title: "Checkpoint 2: packages and teamwork"
description: "Manage libraries with npm and changes with Git and GitHub."
order: 3
minutes: 11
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

## Key takeaways

- Commit the lock file, not `node_modules`.
- Small commits with clear messages.
- Secrets never go into Git.
