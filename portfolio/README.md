# HFake portfolio

Run `npm ci` and `npm run dev` from this directory. Build with `npm run build`. Relative paths allow the site to run under the profile repository’s Pages URL. The root site at https://hfakeeeeee.github.io/ is published from the build output in the main branch of the separate hfakeeeeee.github.io repository.

## Editing the gallery

Update sideProjects in projects.js. Image keys point to files in public/art. The Trackly preview uses the top of its README screenshot. ShuttleSplit and Interview Handbook use local sample data. The other previews come from local builds.

Game Hub is marked as upcoming. When ready, remove the upcoming flag, set repo, stack and image, and add a WebP preview.

## Interactive Code World

Select a tab in the editor and use Run to display the output of a built-in example. Project demos and external websites open in a new tab. Project details and section links stay on this page.

The motion control pauses animations and the interactive artwork. Reduced motion starts paused. The editor lives in editor.js. Typography, scroll effects and canvas graphics live in motion.js, motion.css and artwork.js.

## Professional projects

Add entries to `companyProjects` in `projects.js` when approved descriptions are available. Each object has a `title`, `role`, `description` and optional `contribution` as plain text. These appear above side projects. The site hides this section and its navigation link while the list is empty. No public repository or demo is required.
