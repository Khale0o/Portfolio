# Khaled Shrief Portfolio

A polished, premium, mobile-first personal developer portfolio for Khaled Shrief, a Flutter Developer & SaaS Builder. The site uses a dark neon-green identity, local SVG project covers, dynamic project cards, skills tabs, case-study modals, testimonials, and a front-end only contact form.

This project uses only vanilla HTML, CSS, and JavaScript with no build tools.

## Tech Stack

- HTML
- CSS
- JavaScript
- Local SVG assets
- Google Fonts CDN

## Features

- Mobile-first responsive portfolio layout
- Dark neon-green developer brand system
- Accessible sticky navigation and animated mobile menu
- Polished hero section with local developer avatar SVG
- Iconized CTA and social buttons
- Stats section
- Premium neon timeline cards
- Skills category tabs
- Dynamic project rendering from a JavaScript array
- Project filtering without page reload
- Local SVG project showcase covers
- Graceful missing-image fallback
- Project case-study modal
- Live demos section
- Services conversion section
- Testimonial slider with replaceable sample feedback
- Front-end contact form validation
- Footer with social links and back-to-top button
- SEO title, meta description, Open Graph placeholder, favicon, semantic sections, focus states, and skip link

## Folder Structure

```text
.
├── assets/
│   ├── icons/
│   │   ├── favicon.svg
│   │   └── og-image.svg
│   └── images/
│       ├── academypro.svg
│       ├── gym-saas.svg
│       ├── hero-avatar.svg
│       ├── smart-parking.svg
│       ├── speed-detection.svg
│       └── swimsaas.svg
├── cv/
│   └── .gitkeep
├── index.html
├── styles.css
├── script.js
└── README.md
```

## How To Run Locally

Open `index.html` directly in your browser.

No npm, backend, database, bundler, build command, or local server is required.

## How To Customize Content

- Edit hero, about, demos, services, contact, and footer content in `index.html`.
- Edit project data, project links, case-study content, skills, testimonials, and social constants in `script.js`.
- Edit colors, spacing, typography, card styles, and responsive behavior in `styles.css`.
- Replace local SVG assets in `assets/images/` and `assets/icons/` when real brand/project media is ready.

## Assets To Replace Before Publishing

Recommended final asset sizes:

- Hero avatar or personal image: `1000x1000`
- Project thumbnails: `1200x800`
- Open Graph image: `1200x630`
- Favicon: `512x512 PNG` or `SVG`

Replace or confirm:

- Hero avatar / personal image: `assets/images/hero-avatar.svg`
- Project showcase images:
  - `assets/images/swimsaas.svg`
  - `assets/images/academypro.svg`
  - `assets/images/smart-parking.svg`
  - `assets/images/gym-saas.svg`
  - `assets/images/speed-detection.svg`
- CV PDF: `cv/khaled-shrief-cv.pdf`
- Social/profile links in `index.html` and `script.js`
- Contact email: currently `khaled@example.com`
- WhatsApp number/link: currently `#`
- Telegram username/link: currently `#`
- LinkedIn profile: currently `#`
- Favicon: `assets/icons/favicon.svg`
- Open Graph image: `assets/icons/og-image.svg`
- Domain name if needed

## How To Add Project Images

Replace the SVG files in `assets/images/` with final screenshots or thumbnails. Keep the same filenames or update the `image` paths in the `projects` array inside `script.js`.

Recommended image ratio: `1200x800`.

If an image is missing or fails to load, the project card shows a gradient fallback with project initials.

## How To Add CV

Add the CV file here:

```text
cv/khaled-shrief-cv.pdf
```

The Download CV button already points to that path.

## Publishing Checklist

- Replace `khaled@example.com` with the real contact email.
- Add the real CV file at `cv/khaled-shrief-cv.pdf`.
- Replace LinkedIn, WhatsApp, and Telegram placeholder links.
- Confirm GitHub links:
  - Profile: `https://github.com/Khale0o`
  - Portfolio repo: `https://github.com/Khale0o/Portfolio`
- Replace sample testimonials with approved real feedback or keep them clearly marked as sample placeholders.
- Replace local SVG project covers with real screenshots if available.
- Confirm Open Graph image and favicon.
- Test on mobile width around `390px`.
- Test on tablet width around `768px`.
- Test on laptop width around `1366px`.
- Test on large desktop width around `1920px`.
- Open `index.html` directly and confirm there are no console errors.

## Final Customization Checklist

- Name and role are correct.
- Hero description is current.
- Project statuses are accurate.
- Case-study content matches real implementation details.
- Live and GitHub project links are updated.
- Contact form message still clearly says it is front-end only.
- SEO title and meta description are correct.
- No broken images appear.
- No horizontal scroll appears on mobile.

## Deploy On GitHub Pages

1. Push the project files to GitHub.
2. Open the repository on GitHub.
3. Go to `Settings`.
4. Go to `Pages`.
5. Under `Build and deployment`, choose `Deploy from a branch`.
6. Select the `main` branch.
7. Select the root folder `/`.
8. Save.
9. Wait for GitHub Pages to publish the site.

## Deploy On Netlify

1. Log in to Netlify.
2. Create a new site.
3. Drag and drop the project folder into Netlify Deploys, or connect the GitHub repository.
4. Leave the build command empty.
5. Use the project root as the publish directory.
6. Deploy.

## Deploy On Vercel

1. Log in to Vercel.
2. Import the GitHub repository or upload the project.
3. Choose a static project setup.
4. Leave the build command empty.
5. Use the project root as the output directory.
6. Deploy.

## Connect A Custom Domain

1. Add the domain in the hosting provider dashboard.
2. Add the required DNS records at the domain registrar.
3. Use a `CNAME` record for a `www` subdomain.
4. Use provider-specific `A` records or apex-domain instructions for the root domain.
5. Wait for DNS propagation.
6. Enable HTTPS in the hosting provider dashboard.

## Future Improvements

- Add real project screenshots and deployed demo URLs.
- Add downloadable case-study PDFs.
- Connect the contact form to Formspree, Netlify Forms, or a custom backend later.
- Add analytics after deployment.
- Add Lighthouse performance/accessibility checks before final launch.
