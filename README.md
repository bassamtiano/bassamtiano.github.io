# bassamtiano.com

Personal site: research, blog (news · research · devlog · hobby · discovery) and projects.
Built with [Astro](https://astro.build), hosted free on GitHub Pages.

```
src/site.config.ts           ← your name, bio, links, interests, categories   (edit first)
src/content/blog/<folder>/   ← one folder per post: index.md + its images
src/content/projects/<folder>/ ← one folder per project: index.md + its images
src/data/publications.yaml   ← your papers
public/                      ← files served as-is (CV PDF, character image, favicon, CNAME)
drafts/                      ← unfinished posts; ignored by git, never published
```

---

## 1. Run it on your computer

You need **Node.js 22.23 or newer** (24 recommended) and **git**.

```bash
npm install        # once
npm run dev        # opens a live preview at http://localhost:4321
```

The preview updates as you save files. Press `Ctrl+C` to stop it.
`npm run build` builds the real site into `dist/`, and stops with a clear message if something is wrong (a typo in a category, a missing field…).

## 2. Make it yours

Open `src/site.config.ts` and replace everything in `[brackets]`:

- `bio`: your title and one sentence about you
- `links`: email, Google Scholar, GitHub, CV (a link left as `''` is hidden)
- `status`: the two floating labels next to the character ("Research", "Game dev")
- `character`: path to a still image of your character (PNG/WebP with a transparent
  background in `public/`, e.g. `'/character.png'`). Until then your initials are shown.
- `topics`, `blogCategories`, `projectCategories`: the lists used for filters and URLs

For a CV link, put `cv.pdf` in `public/` and set `cv: '/cv.pdf'`.

Then delete the samples: everything with `[Sample]` in `src/content/` and in `publications.yaml`.

## 3. Add content

### A blog post

Create `src/content/blog/2027-01-my-post/index.md` (the folder name becomes the URL `/blog/2027-01-my-post/`):

```md
---
title: "Devlog: first playable build"
date: 2027-01-10
category: devlog          # news | research | devlog | hobby | discovery
summary: "One or two sentences for lists."   # optional (news posts can skip it)
cover: ./cover.png        # optional, an image in the same folder
project: my-game          # optional, a project folder name, to link them
---

Write the post in Markdown. Images: ![What it shows](./screenshot.png)
```

Devlog posts are numbered automatically (#01, #02…) per project, in date order.

**Drafts:** the repo is public, so anything you commit can be read on GitHub, even with
`draft: true`. Write unfinished posts in the `drafts/` folder (never committed) and move the
folder into `src/content/blog/` when it's ready.

### A project

Create `src/content/projects/my-game/index.md`:

```md
---
name: "My Game"
category: games           # research | tools | games
status: in-progress       # active | in-progress | paused | completed | archived
description: "One or two sentences."
stack: ["Godot", "GDScript"]
links:                    # any of: paper, code, repo, demo, play, docs, video, website
  play: "https://…"
  repo: "https://github.com/…"
github: your-name/my-game # optional: tools list this repo's GitHub releases as "Updates"
role: "Solo developer"    # optional facts shown under the cover
with: "Solo"
period: "2027 – present"
featured: true            # show on the home page
cover: ./cover.png
---

Free Markdown: Overview, How it works, What I learned… your choice.
```

The bottom of a project page fills itself in by category:

| Category | Shows                                                                      |
| -------- | -------------------------------------------------------------------------- |
| research | **Publications** linked to it, plus **Research notes** (posts linked to it)|
| games    | **Devlog**: devlog posts linked to it                                      |
| tools    | **Updates**: GitHub releases if `github:` is set, otherwise linked posts   |

### A paper

Add an entry to `src/data/publications.yaml`:

```yaml
- title: "Paper title"
  authors: ["B. R. Irnawan", "Co-author"]
  venue: "ANLP 2027"
  year: 2027
  topics: [video-reasoning, multimodal-llms]   # ids from site.config.ts
  pdf: "https://…"
  code: "https://…"
  project: my-research-project   # optional: shows the project card, and lists the paper on the project page
  selected: true                 # optional: show on the home page
  bibtex: |                      # optional: adds a "BibTeX" toggle
    @inproceedings{…}
```

Your name is bolded wherever it matches `authorName` in `site.config.ts`.

## 4. Put it online (GitHub Pages + bassamtiano.com)

1. **Create a public repository** on GitHub, for example `bassamtiano.com` (any name works).
2. **Push this folder** to it:
   ```bash
   git init
   git add .
   git commit -m "First version of the site"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo>.git
   git push -u origin main
   ```
3. In the repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. Open the **Actions** tab and wait for "Deploy to GitHub Pages" to finish (about a minute).
   The site is now live at `https://<your-username>.github.io/<repo>/`. It may look unstyled
   there; that's expected until the domain below is set up.
5. **Custom domain.** In **Settings → Pages → Custom domain**, enter `bassamtiano.com` and save.
   (The `public/CNAME` file already contains it.)
6. **DNS on Cloudflare** (bassamtiano.com → DNS → Records). Add:

   | Type  | Name | Content                    | Proxy status |
   | ----- | ---- | -------------------------- | ------------ |
   | A     | @    | 185.199.108.153            | DNS only     |
   | A     | @    | 185.199.109.153            | DNS only     |
   | A     | @    | 185.199.110.153            | DNS only     |
   | A     | @    | 185.199.111.153            | DNS only     |
   | CNAME | www  | `<your-username>.github.io`| DNS only     |

   Keep the cloud **grey (DNS only)**. The orange proxy can stop GitHub from issuing your
   HTTPS certificate. Check the addresses against GitHub's "Managing a custom domain for your
   GitHub Pages site" page before saving.
7. Back in **Settings → Pages**, wait for the DNS check to pass, then tick **Enforce HTTPS**
   (the certificate can take up to a day).
8. Recommended: verify the domain in your **GitHub account settings → Pages → Add a domain**.
   This stops anyone else from claiming bassamtiano.com on GitHub.

From now on, every `git push` to `main` rebuilds and publishes the site.

### Daily rebuild

The workflow also runs once a day (06:17 Tokyo time), so new GitHub releases on your tool
projects appear without a push. GitHub pauses scheduled workflows in a public repo after
about 60 days without any commits; pushing anything, or clicking "Enable workflow" in the
Actions tab, turns it back on. You can also run it by hand: **Actions → Deploy to GitHub
Pages → Run workflow**.

## 5. Later

- **3D character:** the home page has a slot for it. When you have a `.glb` model,
  it can replace the still image, loading only after the page is ready.
- **Visitor stats:** Cloudflare Web Analytics works with GitHub Pages and needs no cookies.
- **Full-text search:** the list pages search titles and summaries. Pagefind can add
  search inside full post text, still without a server.

## Troubleshooting

- **The build stops with a message about a field** → open the file it names and fix that
  line (usually a category or topic spelled differently from `site.config.ts`).
- **A post doesn't appear** → check `draft:` isn't `true`, and the date isn't wrong.
- **Changes don't show online** → check the Actions tab for a red ✗ and open it to see why.
