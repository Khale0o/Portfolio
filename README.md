# Khaled Shrief — portfolio

Static portfolio built with HTML, CSS and JavaScript. No build step required. Serve the repository root with a static file server and open index.html.

## Project gallery

Edit the projects array in script.js. Each entry includes a stable ID, technical case study, stack, category and filter tags. Only add a live URL or GitHub repository when the destination is public. Cards and case studies omit unavailable links. Private app source and client data stay out of this repository.

The gallery supports direct links such as /#project-qaid-al-tahqiq. [View the portfolio](https://khaledshrief.vercel.app/#projects) or [open the Flutter CV](https://khaledshrief.vercel.app/cv/Khaled-Shrief-Flutter-Developer.pdf).

## Browser demos

- [Easy Swim](https://swimsaas-production.web.app/) is the multi-academy platform. [Swim Academy Manager](https://swim-38b51.web.app/) is the separate single-academy application.
- [Apex Gym](https://apex-gym-system.firebaseapp.com/#/member-app), [APEX Solutions](https://apexsolutionseg.vercel.app) and [Leaf & Loom](https://book-app-three-sable.vercel.app) run on their own deployments.

The project cards link to external deployments. Serve the portfolio over HTTP to check navigation and the CV link locally.

## Checks

Run node --check script.js. Verify filters, direct links, keyboard navigation, contact links and responsive layouts. EmailJS handles contact submissions. Project covers are local CSS compositions and do not require an image service.
