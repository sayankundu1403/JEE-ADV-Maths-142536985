# Sayan Kundu's JEE Maths Arena

Premium static website for selling and showcasing Sayan Kundu's handmade JEE
Mathematics question papers.

## Run Locally

```powershell
node server.js
```

Then open:

```text
http://127.0.0.1:4173/
```

You can also open `index.html` directly in a browser because the site is static.

## Upload To GitHub

Upload these files and folders to your GitHub repository:

- `index.html`
- `styles.css`
- `script.js`
- `server.js`
- `README.md`
- `assets/`

For GitHub Pages, open your repository settings, go to Pages, select the `main`
branch, and choose the repository root as the publish folder.

## Replace Sample PDFs

The current download buttons generate sample PDFs in the browser. To connect
real handmade papers later, put your PDFs in `assets/papers`, then add a `file`
path to the matching item in the `papers` array inside `script.js`.

Example:

```js
{
  title: "Calculus Sheet 01",
  tag: "calculus",
  file: "assets/papers/calculus-sheet-01.pdf"
}
```

## Main Features

- Premium landing page using Sayan Kundu's name and JEE Maths positioning
- Interactive quiz arena with timer, scoring, explanations, and topic tags
- Paper vault with PDF upload preview and buyer-style download cards
- Download store with paper filters and generated sample PDF downloads
- Leaderboard, roadmap, pricing toggle, testimonials, FAQ, and lead form
