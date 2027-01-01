# Bright Buddies — Learning Adventure

A cheerful, bilingual learning game for children ages 5–12. It uses plain HTML, CSS, and JavaScript, with no build step or runtime dependencies.

## Play locally

Open `index.html` in a browser, or serve this folder with a small local web server:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Publish with GitHub Pages

1. Add these files to the root of a GitHub repository.
2. In the repository, open **Settings → Pages**.
3. Choose **Deploy from a branch**, select the default branch and `/ (root)`, then save.

The game stores the chosen language, player profile, and earned stars in that browser's local storage. No account or personal data is sent anywhere. The optional name is kept on the device.

## Add a quiz question

Open `game.js` and add a question object to the matching `words`, `nature`, or `shapes` list in both language sections. Each object has a question (`q`), four answer choices (`a`), and the zero-based index of the correct answer (`correct`).
