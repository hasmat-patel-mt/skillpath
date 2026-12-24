---
title: "Checkpoint 9: deploy to AWS"
description: "Run your app on a Linux server with a real address."
order: 10
minutes: 16
level: "Advanced"
quiz:
  - question: "Which port should the database be open to the internet on?"
    options: ["None", "All", "80"]
    answer: 0
    explain: "Only your application should reach the database."
  - question: "What does a service manager such as systemd give you?"
    options: ["It restarts the app after a crash", "It writes the tests for your app", "It designs the pages of the app"]
    answer: 0
    explain: "It also starts the app when the server boots."
  - question: "What should you set up before using a cloud account?"
    options: ["A budget alert", "A second laptop", "A new keyboard"]
    answer: 0
    explain: "Forgotten resources keep costing money."
task: "Deploy the API to one small server, open it from your phone, restart the server and check that the app comes back. Delete what you no longer need."
solution: |
  sudo systemctl enable --now tracker
  systemctl status tracker
  curl -I https://your-domain.example/health
  sudo reboot   # then run the two checks again
---

Read [Linux on a customer's server](/courses/fde-engineering/linux-for-the-field/) first if the terminal is new to you.

## The AWS parts

| Service | Job |
|---|---|
| EC2 | The server your app runs on |
| VPC | Its private network and firewall rules |
| S3 | Files, and a place for backups |
| Route 53 | Your domain name |
| SES | Sending email |

Cloud services can cost money. Set a budget alert and check what the free allowance covers today.

## Keep the app running

```ini
# /etc/systemd/system/tracker.service
[Unit]
Description=Tracker API
After=network.target

[Service]
User=tracker
WorkingDirectory=/srv/tracker
EnvironmentFile=/etc/tracker.env
ExecStart=/usr/bin/node server.ts
Restart=on-failure

[Install]
WantedBy=multi-user.target
```

Put a web server such as nginx or Caddy in front for HTTPS. Keep secrets in the environment file, readable only by the administrator.

## Checklist

- Only ports 80 and 443 open to everyone, and SSH only to you.
- Automatic security updates on.
- A database backup that you have restored once.
- A written way to go back to the last version.

## Key takeaways

- Give each thing the least access it needs.
- The app must survive a restart.
- Know what you are paying for.
