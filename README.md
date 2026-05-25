# Khaled Shrief Portfolio

A premium mobile-first personal developer portfolio for Khaled Shrief, a Flutter Developer & SaaS Builder. The site uses a dark neon-green visual system, dynamic project cards, skills tabs, case-study modals, testimonials, and a front-end only contact form.

This project uses only vanilla HTML, CSS, and JavaScript with no build tools.

## Tech Stack

- HTML
- CSS
- JavaScript
- Google Fonts CDN

## Features

- Mobile-first responsive layout
- Dark neon-green developer brand system
- Accessible navigation with mobile menu
- Hero section with CTA buttons and social links
- Stats section
- About timeline cards
- Skills category tabs
- Dynamic project rendering from a JavaScript array
- Project filtering
- Responsive project cards with safe missing-image placeholders
- Project case-study modal
- Live demos section
- Services conversion section
- Testimonial slider
- Front-end contact form validation
- Footer with back-to-top button
- SEO title, meta description, Open Graph placeholders, and favicon placeholder

## Folder Structure

```text
.
├── index.html
├── styles.css
├── script.js
└── README.md
```

Optional folders you can add:

```text
assets/
  images/
  icons/
cv/
```

## How To Run Locally

Open `index.html` directly in your browser. No npm, backend, database, build step, or local server is required.

## How To Customize Content

- Edit hero text, about timeline, services, demos, and contact text in `index.html`.
- Edit project data in the `projects` array inside `script.js`.
- Edit skills in the `skills` object inside `script.js`.
- Edit testimonials in the `testimonials` array inside `script.js`.
- Edit colors, spacing, typography, and responsive behavior in `styles.css`.

## How To Add Project Images

Create this folder:

```text
assets/images/
```

Then add images with these names:

- `swimsaas.jpg`
- `academypro.jpg`
- `smart-parking.jpg`
- `gym-saas.jpg`
- `speed-detection.jpg`

If an image is missing, the project card automatically shows a gradient placeholder with project initials.

## How To Add CV

Create this folder:

```text
cv/
```

Add the CV file as:

```text
cv/khaled-shrief-cv.pdf
```

The Download CV button in `index.html` already points to that path.

## Deploy On Netlify

1. Create a new Netlify site.
2. Drag and drop the project folder into Netlify Deploys.
3. No build command is needed.
4. Use the root folder as the publish directory.

## Deploy On Vercel

1. Import the folder or connected repository into Vercel.
2. Choose a static project.
3. Leave the build command empty.
4. Use the project root as the output directory.

## Deploy On GitHub Pages

1. Push these files to a GitHub repository.
2. Open repository Settings.
3. Go to Pages.
4. Select the main branch and root folder.
5. Save and wait for GitHub Pages to publish the site.

## Connect A Custom Domain

1. Add the custom domain in your hosting provider settings.
2. Add the required DNS records at your domain registrar.
3. Use `CNAME` for subdomains such as `www`.
4. Use `A` records or provider-specific records for apex domains.
5. Enable HTTPS after DNS propagation.

## Future Improvements

- Add real project screenshots and demo links
- Replace placeholder social links with production links
- Replace sample testimonials with real approved feedback
- Connect the contact form to a service such as Formspree, Netlify Forms, or a custom backend
- Add downloadable case-study PDFs
- Add analytics and performance monitoring
