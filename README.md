# Sabareeswaran M — Portfolio

Personal engineering portfolio built with semantic HTML, modular CSS custom properties, and vanilla JavaScript.

## Structure

- `index.html` — Page sections (Hero, About, Selected Builds, Internships & Training, Skills, Hackathons & Certifications, Education & Contact)
- `css/tokens.css` — Color palette, typography scale, spacing, and motion tokens
- `css/styles.css` — Layout, split-typography portrait hero, responsive rules, and accessibility styles
- `js/main.js` — Mobile nav menu, project signal-pipeline inspector, experience filter, and copy-email action

## Local Preview

Run any static file server inside this directory:

```bash
npx serve .
```

## Customization

- **Portrait photo**: Add a cutout or dark-background headshot at `assets/portrait.png` and replace the inline SVG inside `.portrait-frame` in `index.html` with `<img src="assets/portrait.png" alt="Sabareeswaran M" class="portrait-img">`.
- **Resume download**: Place your PDF at `assets/Sabareeswaran-M-Resume.pdf` and add a link in `.hero-actions` or `.contact-links`.

## Deployment (GitHub Pages)

Push the `main` branch to `github.com/Sabareeswaran2005/Sabareeswaran-M`, then open **Settings → Pages** and select **Deploy from a branch** (`main` / `/ (root)`).
