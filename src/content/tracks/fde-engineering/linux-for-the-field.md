---
title: "Linux on a customer's server"
description: "Find your way around and find the fault, without breaking anything."
order: 6
minutes: 15
level: "Intermediate"
quiz:
  - question: "Your service has stopped. What do you look at first?"
    options: ["Its status and recent log messages", "The newest release of the framework", "A fresh copy of the whole server"]
    answer: 0
    explain: "Read what the machine already says before you change anything."
  - question: "Why avoid running everything as root?"
    options: ["One mistake can damage the whole system", "Commands run much more slowly as root", "Root cannot read the application logs"]
    answer: 0
    explain: "Use the least access that does the job, above all on someone else's machine."
  - question: "What should you do before editing a config file on their server?"
    options: ["Get agreement and keep a copy to restore", "Edit it quickly while nobody is using it", "Delete the old file so it cannot confuse"]
    answer: 0
    explain: "Changes on a customer system need permission and a way back."
task: "On a Linux machine or WSL of your own, start a small web server, find its process, find its port, read its output and stop it."
solution: |
  python3 -m http.server 8000 > server.log 2>&1 &
  ps aux | grep http.server
  ss -ltnp | grep 8000
  curl -I http://localhost:8000
  tail server.log
  kill %1
---

Customer systems often run Linux, and you may only have a terminal. You do not need to be an administrator, but you must be able to look around safely.

## Look, do not touch

```bash
ssh you@server          # connect
pwd; ls -la             # where am I, what is here
df -h                   # is a disk full?
free -h                 # is memory short?
ps aux | grep node      # is the program running?
ss -ltnp                # which ports are listening?
curl -I http://localhost:3000/health
```

## Read the logs

Most faults explain themselves if you find the right lines.

```bash
systemctl status orders.service
journalctl -u orders.service --since "1 hour ago"
tail -f /var/log/orders/app.log
grep -i error /var/log/orders/app.log | tail -20
```

## Permissions

`ls -l` shows who may read, write and run a file.

```bash
chmod 600 .env    # only the owner can read and write secrets
```

A `permission denied` message is information. Ask why the permission is set that way before you change it.

## Rules for a guest

- Say what you will do, and get a yes, before changing anything.
- Copy a file before you edit it: `cp app.conf app.conf.bak`.
- Never paste customer data into a chat or a public tool.
- Read a command twice if it contains `rm`, `>` or `sudo`.
- Write down every change for the handover.

## Worked example

Summarise a log without changing anything. `app.log`:

```text
2026-12-29T09:00:01 INFO  started
2026-12-29T09:02:10 ERROR database timeout
2026-12-29T09:02:40 ERROR database timeout
2026-12-29T09:05:00 WARN  slow request /orders
2026-12-29T09:06:12 ERROR cannot read /etc/orders/key: permission denied
2026-12-29T09:07:30 ERROR database timeout
```

`triage.sh`:

```bash
#!/bin/sh
# only reads: safe to run on a server where you are a guest
log=${1:?usage: sh triage.sh <log file>}

echo "errors: $(grep -c ' ERROR ' "$log")"
grep ' ERROR ' "$log" | cut -d' ' -f3- | sort | uniq -c | sort -rn
echo "first one: $(grep -m1 ' ERROR ' "$log" | cut -d' ' -f1)"
```

`sh triage.sh app.log` prints:

```text
errors: 4
      3 database timeout
      1 cannot read /etc/orders/key: permission denied
first one: 2026-12-29T09:02:10
```

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Editing on the server without a copy | Back the file up first. |
| `sudo` to get past an error | Ask why it is refused. |
| Pasting logs into a public tool | They may hold customer data. |

## Key takeaways

- Status, logs, disk, memory and ports answer most questions.
- Use the least access that works.
- Every change needs permission and a way back.
