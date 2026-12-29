---
title: "Git and code review"
description: "Keep a history you can trust and work alongside others."
order: 2
minutes: 14
quiz:
  - question: "What makes a good commit?"
    options: ["One logical change with a clear message", "A whole week of work saved at once", "Every file, whether or not it changed"]
    answer: 0
    explain: "Small focused commits are easier to review and to undo."
  - question: "Why work on a branch?"
    options: ["The main line stays working meanwhile", "Branches make the program run faster", "Git cannot save changes without one"]
    answer: 0
    explain: "Unfinished work stays apart until it is reviewed."
  - question: "You committed a password and pushed it. What must you do?"
    options: ["Change the password at once", "Delete the line in a new commit", "Make the commit message vaguer"]
    answer: 0
    explain: "It stays in the history and may already be copied. Only changing it is safe."
task: "In a practice folder, create a repository, commit a file, make a branch, change the same line on both branches and resolve the conflict."
solution: |
  git init
  echo "hello" > note.txt && git add note.txt && git commit -m "Add note"
  git switch -c shout
  echo "HELLO" > note.txt && git commit -am "Shout"
  git switch -
  echo "Hello" > note.txt && git commit -am "Capitalise"
  git merge shout      # conflict: edit note.txt, then
  git add note.txt && git commit
---

Git records snapshots of your project, so you can see what changed, why, and go back.

## The daily loop

```bash
git switch -c fix-date-format    # new branch
git add src/date.ts              # choose what goes in
git commit -m "Accept day-first dates"
git push -u origin fix-date-format
```

Then open a pull request and ask for review.

## Messages that help later

Say what changed and why. "Fix bug" tells a reader nothing in six months. "Accept day-first dates from the UK export" does.

## Code review

As the author:
- Keep the change small.
- Explain what to look at and how you tested it.

As the reviewer:
- Check behaviour first, style last.
- Ask questions instead of giving orders.
- Praise what is good.

## Never commit secrets

List `.env` files in `.gitignore` before your first commit.

## Worked example

Two branches change the same line, and Git asks you to choose. After `git merge rename`:

```text
CONFLICT (content): Merge conflict in config.txt

<<<<<<< HEAD
title = "My tracker"
=======
title = "Job tracker"
>>>>>>> rename
```

Edit the file to the text you want, remove the three marker lines, then:

```bash
git add config.txt
git commit
```

The top part is the branch you are on. The bottom part is the one coming in.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Committing the conflict markers | Search for `<<<<<<<` first. |
| A branch that lives for weeks | Merge small changes often. |
| `git push --force` on a shared branch | It erases others’ work. |

## Key takeaways

- Small commits, clear messages.
- Branch, review, then merge.
- A leaked secret must be replaced, not just removed.
