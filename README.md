# Harshada Kokande — Data Analyst Portfolio

A responsive, dark navy and electric-blue portfolio built with HTML5, CSS3 and vanilla JavaScript.

## Local preview

1. Open `index.html` directly in a browser.
2. Recommended: open the project in VS Code and use the Live Server extension.
3. Keep `assets/`, `style.css`, `script.js` and `index.html` together in the project folder.

## Resume

The portfolio links to the resume on Google Drive:

- [View resume](https://drive.google.com/file/d/1eDC4IUl3UrQ87j8bvjhi8mfOjQaz7dHt/view?usp=sharing)
- [Direct download](https://drive.google.com/uc?export=download&id=1eDC4IUl3UrQ87j8bvjhi8mfOjQaz7dHt)

## LinkedIn

The LinkedIn links are placeholders until the real LinkedIn profile URL is provided.

## GitHub Pages

1. Push this project to a GitHub repository.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Choose the repository's default branch and `/ (root)`.
5. Save and wait for GitHub Pages to publish the site.

The portfolio will then be available at `https://<your-github-username>.github.io/<repository-name>/`.

## AWS Amplify

This repository includes `amplify.yml` for static website hosting.

In AWS Amplify Hosting:

1. Choose **Deploy without a framework** or select this repository.
2. Amplify will run `npm install` and `npm run build`.
3. The deploy artifact is the generated `dist` directory.
4. If you previously configured a custom build, replace it with the repository build specification or select the detected `amplify.yml`.

The application does not require any environment variables.

## Structure

- `index.html` — semantic portfolio content and navigation
- `style.css` — responsive visual design and project thumbnails
- `script.js` — mobile menu, scroll effects, reveal animations and project filters
- `assets/icons/hk-favicon.svg` — HK initials favicon
- `assets/resume/` — resume PDF location
