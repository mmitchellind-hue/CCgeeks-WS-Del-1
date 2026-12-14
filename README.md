# The CCgeeks website

The site for theccgeeks.in. It is built with Hugo and published by GitHub Pages. Nothing needs to be installed on your computer to run it.

## What is where

| To change | Edit this file |
|---|---|
| The home page | `layouts/index.html` |
| The workshop page | `layouts/_default/workshop.html` |
| The interest form page | `layouts/_default/interest.html` |
| Page titles and descriptions (search and sharing) | the top of `content/_index.md`, `content/workshop.md`, `content/interest.md` |
| Menu, footer, WhatsApp button, Google Analytics | `layouts/partials/` |
| Ticket link, WhatsApp number, Analytics ID, blog on/off, the box at the end of every post | `hugo.toml` |
| Colours and layout | `static/css/` (`home.css`, `workshop.css`, `blog.css`) |
| Early Bird switch-over date | `static/js/workshop.js`, near the top |
| Writers' names, titles and photos | `data/authors.yaml` |
| Photos and videos | `static/images/`, `static/videos/` |

## Putting the site online (GitHub)

1. **Account.** Sign in at github.com, or create a free account.
2. **Repository.** If the old site was already on GitHub Pages (its zip had a `CNAME` file, so it probably was), open that repository, delete its old files, and use it. Your domain settings stay as they are. Otherwise click **+ > New repository**, name it `theccgeeks-site`, choose **Public** (free accounts need a public repository for Pages), and create it.
3. **Upload the files.** Unzip this folder. In the repository click **Add file > Upload files**, drag in everything inside the folder, and click **Commit changes**. GitHub accepts about 100 files at a time, so upload in two rounds: first the `static` folder, then everything else.
4. **The hidden `.github` folder.** Folders that start with a dot are often skipped by drag and drop. Open the repository: if there is no `.github` folder, click **Add file > Create new file**, type `.github/workflows/deploy.yml` as the name (the slashes make the folders), paste in the contents of `docs/deploy-workflow.yml`, and commit.
5. **Turn on Pages.** Go to **Settings > Pages**. Under **Build and deployment**, set **Source** to **GitHub Actions**.
6. **First build.** Open the **Actions** tab. A run called "Deploy site to GitHub Pages" starts after each commit and takes about a minute. A green tick means the site is live. If the first run is red because Pages was not on yet, open it and press **Re-run all jobs**.
7. **Domain.** In **Settings > Pages > Custom domain** type `theccgeeks.in` and press **Save**. When GitHub shows the DNS check as passed, tick **Enforce HTTPS**. If the old repository still holds the domain, remove it from that repository's Pages settings first, because a domain can sit on only one repository.

### DNS, at the company where you bought the domain

Skip this if the old site was already served from GitHub Pages and these records exist.

- Four **A** records for `@` (the bare domain): `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
- Optional, four **AAAA** records for `@`: `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`
- One **CNAME** record for `www` pointing to `YOUR-GITHUB-USERNAME.github.io`
- Delete any older A or CNAME records for the same names that point somewhere else.

DNS changes can take from a few minutes to a day. For extra safety you can also verify the domain under your GitHub account (**Settings > Pages > Add a domain**).

## Adding a blog post (all in the browser)

1. In the repository open `content/blog`, then **Add file > Create new file**.
2. Name it after the post, in lower case with hyphens: `how-to-read-a-transfer-ratio.md`. The name becomes the web address.
3. Paste this at the top, fill it in, and write the post below it:

```
---
title: "How to read a transfer ratio"
description: "One or two sentences. This also appears on the blog list and in search results."
date: 2027-01-15
author: "ankit-dewan"
tags: ["guides"]
---

Your post starts here. Use ## for a heading, **bold**, [a link](https://example.com), and - for bullet points.
```

4. Click **Commit changes**. The site rebuilds and the post is live in about a minute.

Good to know:

- `author` is a name from `data/authors.yaml`: `ankit-dewan`, `manish-golcha` or `prashant-gautam`.
- A post dated in the future stays hidden until that day. Add `draft: true` to keep one hidden while you write it, and remove the line to publish.
- For a photo, upload it to `static/images/blog/` (use **Add file > Upload files**), then show it in the post with `![A short description](/images/blog/photo-name.jpg)`. To use a cover image, add `image: "/images/blog/photo-name.jpg"` and `imageAlt: "A short description"` to the top. Keep photos under about 300 KB, and cover the faces of children.
- To add a highlighted note inside a post: `{{< note >}}Your note text.{{< /note >}}`
- To leave out the workshop box at the end of one post, add `hideCta: true`.
- Use British spelling and Indian number format, and keep the legal line at the foot of each post as it is.

### Switching the blog on

The blog is built but hidden until you are ready: no menu link, not in search results, not in the sitemap, and the footer and home page still say "Soon". When your first real posts are in, open `hugo.toml`, press the pencil icon, change `blogLive = false` to `blogLive = true`, and commit. The "Soon" labels become real links.

The sample post `content/blog/why-we-are-starting-a-blog.md` is a placeholder. Edit or delete it before going live.

### Adding Manish and Prashant later

**Settings > Collaborators > Add people**, enter their GitHub usernames, and they accept the invitation by email. They can then add posts exactly as above.

## Optional: preview on your own computer

Install Hugo (gohugo.io, version 0.158 or newer), open the folder in a terminal and run `hugo server`. The site opens at http://localhost:1313.

## Notes

- Old links: `/questionnaire/` forwards to `/interest/`.
- The email address is assembled by a script and never appears as plain text in the pages. Keep it that way when editing.
- Videos play on hover or tap. The files are in `static/videos/`.
