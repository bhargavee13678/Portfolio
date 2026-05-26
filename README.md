# Profile Website

A modern, responsive personal portfolio site. All content lives in one file — edit `src/content.ts`, rebuild, and deploy.

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) to preview locally.

## Add your content

Edit **`src/content.ts`** with your details:

- **profile** — name, title, email, location, resume link, avatar
- **socialLinks** — GitHub, LinkedIn, etc.
- **about** — bio paragraphs and highlight cards
- **skills** — grouped skill lists
- **experience** — work history timeline
- **projects** — featured projects with links
- **contact** — call-to-action text

To add a profile photo, place an image in `public/` (e.g. `public/avatar.jpg`) and set `avatarUrl: '/avatar.jpg'` in `profile`.

To add a resume, place `resume.pdf` in `public/` and set `resumeUrl: '/resume.pdf'`.

## Build for production

```bash
npm run build
npm run preview
```

The built site is in the `dist/` folder.

## Make it publicly available (free)

The easiest way is **Vercel** (recommended) or **Netlify**. Both are free for personal sites.

### Option A: Deploy with Vercel (recommended)

1. Create a GitHub account if you don't have one: [github.com](https://github.com)
2. Create a new repository and push this project:

   ```bash
   git init
   git add .
   git commit -m "Initial portfolio site"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git push -u origin main
   ```

3. Go to [vercel.com](https://vercel.com) and sign up with GitHub
4. Click **Add New Project** → import your repository
5. Vercel auto-detects Vite — click **Deploy**
6. You'll get a public URL like `https://your-site.vercel.app`

Every time you push to GitHub, Vercel redeploys automatically.

### Option B: Deploy with Netlify

1. Push your code to GitHub (same steps as above)
2. Go to [netlify.com](https://netlify.com) and sign up
3. **Add new site** → **Import from Git** → select your repo
4. Build command: `npm run build`
5. Publish directory: `dist`
6. Deploy — you'll get a URL like `https://your-site.netlify.app`

### Option C: GitHub Pages

1. Install the gh-pages helper: `npm install -D gh-pages`
2. Add to `package.json` scripts: `"deploy": "npm run build && gh-pages -d dist"`
3. Add to `vite.config.ts`: `base: '/YOUR_REPO_NAME/'`
4. Run `npm run deploy`
5. Enable GitHub Pages in repo Settings → Pages → source: `gh-pages` branch

## Custom domain (optional)

After deploying on Vercel or Netlify, you can add a custom domain (e.g. `yourname.com`) in the project settings. Both platforms provide free HTTPS.

## Project structure

```
├── public/          Static assets (favicon, images, resume)
├── src/
│   ├── content.ts   ← Edit your content here
│   ├── main.ts      Site renderer
│   └── style.css    Styles
├── index.html
└── vercel.json      Deployment config
```
