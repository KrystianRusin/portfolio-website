// Usage: npm run new -- "Post title"
// Creates src/content/writing/<slug>.md with frontmatter filled in, as a draft.
import { existsSync, writeFileSync } from 'node:fs';

const title = process.argv.slice(2).join(' ').trim();
if (!title) {
  console.error('usage: npm run new -- "Post title"');
  process.exit(1);
}
const slug = title
  .toLowerCase()
  .normalize('NFKD')
  .replace(/[^\w\s-]/g, '')
  .trim()
  .replace(/[\s_]+/g, '-');
const file = `src/content/writing/${slug}.md`;
if (existsSync(file)) {
  console.error(`${file} already exists`);
  process.exit(1);
}
const date = new Date().toISOString().slice(0, 10);
writeFileSync(
  file,
  `---
title: ${JSON.stringify(title)}
description: ""
date: ${date}
tags: []
draft: true
---

Write here. Set draft: false when it's ready.
`,
);
console.log(`created ${file}`);
