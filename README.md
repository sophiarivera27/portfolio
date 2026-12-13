# Portfolio

A minimal portfolio website: a side column listing every project plus an About page, and a main area of image cards that open into full project pages.

It is plain HTML/CSS/JS: no build step, nothing to install.

## Files

| File | What it is | Do you edit it? |
|---|---|---|
| `content.js` | All your text, project list, image paths | **Yes, this is the only one** |
| `images/` | Your pictures, one folder per project | Yes, drop photos in |
| `index.html`, `style.css`, `app.js` | The site's machinery | No (only for colours/fonts in `style.css`) |

## Adding a project

1. Create `images/<slug>/` and put the photos in it (JPG, ideally under 500 KB each and about 2000px wide).
2. In `content.js`, copy an existing `{ slug: ..., title: ..., ... }` block into `projects` or `personal`, then change the text and image paths.
3. Save. The card, the side-column link and the project page all appear automatically.

A missing image shows up as a grey box with its file path, so you can see what still needs adding.

## Previewing on your computer

Double-click `index.html` and it opens in your browser. Refresh after each edit.

## Putting it online (GitHub Pages, free)

1. The repository must be **public** (free GitHub accounts can only publish public repositories).
2. On GitHub, open the repository → **Settings → Pages**.
3. Under *Build and deployment*, pick **Deploy from a branch**, branch `main`, folder `/ (root)`, then **Save**.
4. After about a minute the site is live at `https://<username>.github.io/<repo-name>/`.

From then on, every change you push to `main` updates the live site.

### Choosing the address

- **Free, clean:** rename the repository to `<username>.github.io`, and the site lives at `https://<username>.github.io/`.
- **Your own domain** (e.g. `yourname.com`, about $10–15/year from Namecheap, Porkbun, Cloudflare, etc.): buy it, then put it in **Settings → Pages → Custom domain** and follow GitHub's DNS instructions.
