# Alekhya Gorugantu, portfolio

A static Next.js site, ready for GitHub Pages.

## Edit the content
All text and links are in `lib/data.ts`. Project links are empty on purpose: add a URL to a project and a "View project" link appears.

## Add your photo
Save a square photo as `public/photo.jpg`. Until then the site shows your initials.

## Run it locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Publish on GitHub Pages
1. Create a repository named `portfolio` on GitHub (public).
2. In this folder run (the first line moves the deploy workflow to the place GitHub expects):
   ```bash
   mkdir -p .github/workflows && mv deploy-workflow.yml .github/workflows/deploy.yml
   git init -b main
   git add .
   git commit -m "Portfolio site"
   git remote add origin https://github.com/<your-username>/portfolio.git
   git push -u origin main
   ```
3. On GitHub, open Settings, then Pages, and set Source to "GitHub Actions".
4. The workflow in `.github/workflows/deploy.yml` (from `deploy-workflow.yml`) builds and publishes the site. It will be live at `https://<your-username>.github.io/portfolio/`.

If you rename the repository, change `NEXT_PUBLIC_BASE_PATH` in the workflow to `/<new-name>`.

## Update the resume
Replace `public/Alekhya_Gorugantu_Resume.pdf` with the new PDF, keeping the same file name.
