# Myself.

A one-page personal site for **Shivanshu** — student, website maker, and future lawyer *or* engineer.

Hand-built with plain HTML, CSS, and JavaScript. No framework, no build step, no external fonts or
libraries, so it can be opened straight from disk or dropped on any static host.

## What's on the page

| Section | Content |
| --- | --- |
| Hero | Name, one-line intro, quick-facts card, key numbers |
| About | An honest, plain-spoken self-description |
| Hobbies | Building websites, playing games, maths & science |
| School | M.S. Tundla → DPS Firozabad |
| Ambition | Lawyer or engineer — both kept open |
| Contact | `realshivnimesh@gmail.com`, with a copy button |

## Files

```
index.html   markup and all content
styles.css   design system, layout, light/dark themes, responsive rules
main.js      theme toggle, scroll reveal, sticky header, copy-to-clipboard
```

## Run it locally

```bash
python3 -m http.server 3000
# then open http://localhost:3000
```

Or just open `index.html` in a browser.

## Details

- **Theming** — light by default, follows `prefers-color-scheme`, and the toggle remembers your
  choice in `localStorage`. The theme is applied before first paint, so there is no flash.
- **Motion** — sections fade in on scroll via `IntersectionObserver`; everything is disabled under
  `prefers-reduced-motion: reduce`.
- **No-JS friendly** — content is visible and readable without JavaScript; only the reveal
  animation and theme toggle depend on it.
- **Accessible** — semantic landmarks, a skip link, visible focus rings, labelled controls, and
  live-region feedback for the copy action.
- **Responsive** — one column under 960 px, compact navigation under 780 px.

## Editing the content

All text lives in `index.html`. The email appears in three places: the hero button, the contact
link, and the `data-email` attribute on the copy button — update all three if it changes.

## Live site

Deployed on Vercel as the project **myself** (team `shiv-c617`):

- https://myself-shiv-c617.vercel.app
- https://myself-rouge-alpha.vercel.app

Build settings: framework preset **Eleventy** with build command `true` and output directory `.`,
which simply publishes the repository root as static files. Pushes do not auto-deploy, so after a
change run a new deployment from the branch.

### Public access

The account's deployment protection is set to *Vercel Authentication for all deployments except
custom domains*, so the `*.vercel.app` URL asks for a Vercel login. To make it public either attach
a custom domain or set **Project → Settings → Deployment Protection → Vercel Authentication** to
*Disabled*.
