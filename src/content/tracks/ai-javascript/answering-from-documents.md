---
title: "Answering from your documents"
description: "Retrieval: find the right text, then answer from it."
order: 13
minutes: 12
level: "Intermediate"
quiz:
  - question: "What does retrieval do?"
    options: ["Finds relevant text to give the model","Retrains the model","Compresses images"]
    answer: 0
    explain: "The model answers from what you pass in."
  - question: "What helps a reader trust an answer?"
    options: ["A link to the source","More adjectives","A longer reply"]
    answer: 0
    explain: "They can check it."
  - question: "You have five short pages. What is simplest?"
    options: ["Send all of them","Build a vector database","Fine-tune a model"]
    answer: 0
    explain: "Add search only when it no longer fits."
task: "Answer questions from three text files and name the file used. Say you do not know when the answer is not there."
solution: |
  Read the files, wrap each in <doc name="..."> tags, and instruct:
  "Answer only from the documents and name the file. If it is not there, say so."
---

## Steps

1. Split documents into small pieces.
2. Find the pieces that match the question.
3. Give them to the model with the question.
4. Show the sources.

For small sets, send everything. For larger ones, use keyword search, or **embeddings** (numbers that capture meaning) from an embedding provider, stored in PostgreSQL with **pgvector**.

## Key takeaways

- Start simple.
- Test that the right pieces are found, not only the answer.
- Let the assistant say it does not know.
