---
title: Querying content with GROQ
description: Filter, shape, sort and join documents so each page gets exactly the data it needs.
module: cms
order: 3
minutes: 11
level: Intermediate
quiz:
  - question: What does *[_type == "lesson"] return?
    options:
      - Only the most recently edited lesson document
      - Every document whose _type is lesson
      - The number of lessons
      - The schema fields that a lesson document can have
    answer: 1
  - question: Which operator follows a reference and returns the document it points to?
    options:
      - "->"
      - "=>"
      - "::"
      - "|>"
    answer: 0
  - question: Why pass $slug as a parameter instead of building the query string yourself?
    options:
      - It makes the query run from a cache inside the browser
      - It is escaped safely and keeps the query reusable
      - GROQ strings are not able to contain quotation marks
      - Public datasets reject any query that has no parameter
    answer: 1
    explain: Gluing user input into a query string can break the query or change what it returns. Parameters are sent separately and always treated as values.
---

GROQ (Graph-Relational Object Queries) is Sanity's query language. One query can filter documents, pick fields, follow references and sort the result, so a page gets one response shaped exactly the way it needs.

The easiest place to practise is the **Vision** tab in Sanity Studio: type a query and see the JSON straight away.

## Filter

Every query starts from `*`, all documents, and filters them in square brackets:

```text
*[_type == "lesson"]
*[_type == "lesson" && module == "cms"]
*[_type == "lesson" && minutes > 10]
*[_type == "lesson" && defined(quiz)]
```

`&&`, `||` and `!` combine conditions. `defined(field)` checks that a field has a value, and `in` checks membership: `module in ["content", "cms"]`.

## Pick fields with a projection

Curly braces after the filter choose which fields come back:

```text
*[_type == "lesson"]{ title, minutes }
```

Rename a field or reach into an object with `"name": path`:

```text
*[_type == "lesson"]{ title, "slug": slug.current }
```

Leaving out a projection returns whole documents, which is fine in Vision but wasteful on a website.

## Sort and slice

```text
*[_type == "lesson"] | order(module asc, order asc)
*[_type == "lesson"] | order(_updatedAt desc)[0...5]
```

Slices use `...` for "up to but not including" and `..` for "up to and including", so `[0...5]` and `[0..4]` both return five items. `[0]` returns a single document instead of an array.

## One document by slug

```text
*[_type == "lesson" && slug.current == $slug][0]{
  title,
  description,
  body
}
```

`$slug` is a **parameter**. You pass its value next to the query, never by pasting it into the string:

```ts
const lesson = await client.fetch(query, { slug: 'querying-with-groq' });
```

## Follow references

If a document stores a reference, `->` replaces it with the document it points to:

```text
*[_id == "homePage"][0]{
  "lessonUrl": "/lessons/" + treeLink.lesson->slug.current + "/"
}
```

This course's home page does exactly this: the link under the folder tree points at a lesson document, so renaming that lesson's slug updates the link too.

## Count and compute

```text
{
  "lessons": count(*[_type == "lesson"]),
  "minutes": math::sum(*[_type == "lesson"].minutes)
}
```

A query does not have to start with `*`. An object literal like this one returns several values in one request.

## Key takeaways

- `*[filter]` selects documents; `{ ... }` picks and renames fields.
- `| order(...)` sorts and `[0...n]` slices; `[0]` returns one document.
- `->` follows a reference to the document it points to.
- Pass user input as `$parameters`, never by building the query string.
