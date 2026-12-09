# joji.ca

Static website for Joji. Plain HTML, CSS and JavaScript, no build step.

## Run it locally

Open `index.html` in a browser, or serve the folder so links behave like the live site:

```
python3 -m http.server 8000
```

then visit http://localhost:8000.

## Publish on GitHub Pages

1. Create a repository and push this folder to it.
2. In the repository settings, open **Pages** and deploy from the `main` branch, root folder.
3. To use www.joji.ca, add a `CNAME` file containing `www.joji.ca` and point the domain's DNS at GitHub Pages.

See `CLAUDE.md` for the project notes, design system and to-do list.
