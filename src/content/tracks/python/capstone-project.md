---
title: "Capstone: an expense tracker API"
description: "Build, test and document a small service."
order: 18
minutes: 30
level: "Intermediate"
quiz:
  - question: "What should the first version do?"
    options: ["Add and list expenses correctly","Support every currency at once","Include a phone application"]
    answer: 0
    explain: "Start narrow and complete."
  - question: "How should money be handled?"
    options: ["Decimal or whole paise, not float","Float values with no rounding","Text strings added together"]
    answer: 0
    explain: "Floats cannot hold all decimals exactly."
  - question: "What shows care?"
    options: ["Tests, clear errors and a readme","A very long single file","Many unused dependencies"]
    answer: 0
    explain: "Others can trust and run it."
task: "Build the service and ask someone to run it using only your readme."
solution: |
  Endpoints: POST /expenses, GET /expenses, GET /summary, DELETE /expenses/{id}
---

## Must have

- FastAPI endpoints to add, list, summarise and delete.
- Validation with Pydantic.
- Data saved in SQLite, using parameters in every query.
- Money as `Decimal` or whole paise.
- Tests with pytest.
- A readme with setup steps.

## Stretch

Sign-in, CSV import, a scheduled report, a small front end or an AI feature that suggests categories.

## Key takeaways

- Finish a small thing.
- Test the sums.
- Write for the next person.
