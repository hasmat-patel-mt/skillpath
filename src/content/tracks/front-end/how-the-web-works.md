---
title: "How the web works"
description: "Follow a page from its address to your screen."
order: 1
minutes: 10
level: "Beginner"
quiz:
  - question: "What does DNS do?"
    options: ["Turns a domain name into an address", "Draws the page on the screen", "Stores the passwords of visitors"]
    answer: 0
    explain: "Computers connect to IP addresses, and DNS looks them up."
  - question: "What does a 404 status mean?"
    options: ["The thing asked for was not found", "The server has crashed completely", "The page loaded without a problem"]
    answer: 0
    explain: "4xx codes are problems with the request, 5xx with the server."
  - question: "What does HTTPS add to HTTP?"
    options: ["Encryption and proof of the server", "Faster images and smaller files", "Automatic backups of the site"]
    answer: 0
    explain: "It stops others on the network reading or changing the traffic."
task: "Open your browser's Network tab, load a site and find: the first request, its status, one cached file and the largest file."
solution: |
  Look for: the document request (status 200 or 301), response headers
  such as content-type and cache-control, "(memory cache)" or status 304,
  and sort the Size column to find the largest file.
---

When you open an address, several things happen in a fraction of a second.

1. The browser asks **DNS** for the server's IP address.
2. It connects, and agrees on encryption for HTTPS.
3. It sends an **HTTP request**.
4. The server replies with a **status**, headers and usually HTML.
5. The browser reads the HTML, fetches CSS, scripts and images, and draws the page.

## A request and a reply

```text
GET /courses/ HTTP/1.1
Host: example.com

HTTP/1.1 200 OK
Content-Type: text/html; charset=utf-8
Cache-Control: max-age=3600
```

## Status codes worth knowing

| Code | Meaning |
|---|---|
| 200 | Fine |
| 301 | Moved for good |
| 304 | Not changed, use your copy |
| 401 / 403 | Sign in / not allowed |
| 404 | Not found |
| 500 | The server failed |

## Domains and hosting

A **domain** is the name you rent. **Hosting** is where the files or application run. A **CDN** keeps copies close to visitors so pages load sooner.

## Key takeaways

- Name, connect, request, reply, draw.
- Status codes tell you where to look.
- The Network tab shows you all of it.
