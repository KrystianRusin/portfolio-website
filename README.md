# krystianrusin.com

Personal site and blog. Astro 6, static output, deployed on Vercel.

## Writing a post

```sh
npm run new -- "My post title"   # creates src/content/writing/my-post-title.md as a draft
npm run dev                      # http://localhost:4321, drafts are visible here
```

Write Markdown (or `.mdx` if you want components). When it's ready, set `draft: false`
in the frontmatter and push. Drafts are left out of the built site, the RSS feed and the sitemap.

Frontmatter:

| field         | required | notes                                  |
| ------------- | -------- | -------------------------------------- |
| `title`       | yes      |                                        |
| `description` | yes      | shown in lists, RSS and link previews  |
| `date`        | yes      | `YYYY-MM-DD`                           |
| `updated`     | no       | shown next to the date                 |
| `tags`        | no       | list of strings                        |
| `draft`       | no       | defaults to `false`                    |

Images: put them next to the post or in `public/` and link them normally.

## Editing the rest

Name, links, projects and experience are all in `src/data/site.ts`.
The animated training-loop panel on the homepage is `src/components/Pipeline.astro`.

## Commands

| command           | what                                |
| ----------------- | ----------------------------------- |
| `npm run dev`     | dev server with drafts              |
| `npm run build`   | build to `dist/`                    |
| `npm run preview` | serve the built site                |
