---
title: "Question bank: Blocks"
description: "Interview questions about Blocks, with answers."
order: 65
section: "Question bank"
minutes: 5
level: "Intermediate"
---

<details>
<summary>What is block.json and what does it control? (Basic)</summary>

block.json is the metadata file for a block: name, title, category, attributes, supports, scripts and styles, and optionally a render file. WordPress reads it in PHP and JS, which allows registration with register\_block\_type, asset loading only when the block is used, and discovery in the inserter.

</details>

<details>
<summary>Static vs dynamic blocks: how do they differ? (Intermediate)</summary>

A static block saves its HTML into post content in save(), so the stored markup must match the code or the editor reports invalid content. A dynamic block saves little or nothing and renders on the server (render.php or render\_callback), so output can change without editing posts and can use current data. Use dynamic for lists, queries and anything depending on live data.

</details>

<details>
<summary>How do block bindings and the Interactivity API fit in? (Advanced)</summary>

Block bindings connect block attributes to a source such as post meta without custom blocks. The Interactivity API adds declarative front-end behavior (state, actions, directives) to server-rendered blocks, so interactive blocks stay lightweight and compatible with caching.

</details>
