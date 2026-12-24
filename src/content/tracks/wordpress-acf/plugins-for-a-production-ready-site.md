---
title: "Plugins for a production-ready site"
description: "Forms, email, SEO, security, backups and speed around your ACF or SCF theme, with a go-live checklist."
order: 47
section: "Going live"
minutes: 15
level: "Advanced"
quiz:
  - question: "Why add an SMTP plugin?"
    options: ["It makes pages load faster", "It sends form emails through a real mail service", "It creates custom fields"]
    answer: 1
    explain: "Default server mail often fails or lands in spam."
  - question: "How many field engines should one site run?"
    options: ["One", "Two", "Three"]
    answer: 0
    explain: "Use ACF, ACF PRO or SCF, never two together."
  - question: "When is a backup proven?"
    options: ["When the plugin is installed", "When you have restored from it", "When the file is large"]
    answer: 1
    explain: "Test a restore."
task: "On a local site, set up one form and check its email in a mail log."
solution: |
  Install a form plugin, WP Mail SMTP and WP Mail Logging.
  Submit the form and read the message in the log.
---

The goal of this course is to build a real client site with **ACF, ACF PRO or SCF** and ship it safely. Fields are only one part: a live site also needs email, forms, protection and backups.

## Pick one field engine

| Engine | Cost | Choose it when |
|---|---|---|
| ACF | Free | Simple fields are enough |
| ACF PRO | Paid | You need repeaters, flexible content, options pages or blocks and want its support |
| SCF | Free | You want those features in the WordPress.org plugin |

Never activate two of them on one site. Check current features in [ACF PRO vs SCF](/courses/wordpress-acf/reference-acf-pro-vs-scf/).

## One plugin for each job

| Job | Common choices | Set up |
|---|---|---|
| Forms | Gravity Forms (paid) or Contact Form 7 (free) | Spam protection, notifications, a success message |
| Email delivery | WP Mail SMTP | A sender address on your own domain, SPF, DKIM and DMARC |
| SEO | Yoast SEO or Rank Math | Titles, descriptions, sitemap |
| Security | Wordfence | Strong passwords, two-factor sign-in, login limits |
| Backups | UpdraftPlus | Files and database, stored away from the server |
| Images | ShortPixel or a similar optimiser | Compression and modern formats |
| Caching | The host's cache, or one cache plugin | Clear it after releases; exclude forms and carts |

Use one plugin per job. Two form or cache plugins cause conflicts.

## Only while building

Query Monitor, Plugin Check, WP Mail Logging and User Switching help you find problems. Mail logs hold personal data, so remove logging from the live site unless you have a reason to keep it.

## Forms and email

1. Build the form and mark required fields.
2. Send the notification to the client and a reply to the visitor.
3. Connect WP Mail SMTP to an email service. Keep passwords and keys out of Git.
4. Send a test and check the spam folder.
5. Say what you do with the data, and do not collect more than you need.

## Go-live checklist

- One field engine, licences entered, field groups saved in `acf-json`.
- Forms tested on a phone; email arrives.
- SMTP and domain records verified.
- Backup taken **and** restored once.
- Admin accounts reviewed, unused plugins and themes removed.
- SSL on, search visibility switched on, sitemap submitted.
- Debug display off.
- Permalinks saved, 404 page and redirects checked.
- The client has a short editing guide.

## Key takeaways

- Fields make content easy to edit; plugins and testing make the site ready for real visitors.
- Install only what the project needs, and keep it updated.
