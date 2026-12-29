# MrSheepSheep's curiosities

A static security blog built with Hugo and the Paper theme, deployed to GitHub Pages.

## Local development

Install Hugo Extended 0.149.0, then run:

```bash
hugo server --buildDrafts
```

Open the local server URL printed by Hugo. Create posts as `content/posts/<slug>/index.md` so images and demos stay in the same leaf bundle. The default archetype includes title, date, description, tags, and draft fields.

## Production build

```bash
hugo --gc --minify
```

The Paper theme is vendored in `themes/paper`. Pushing to `main` runs the GitHub Actions workflow in `.github/workflows/hugo.yaml` and deploys the generated site to GitHub Pages.
