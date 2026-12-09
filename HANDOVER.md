# NDBC Byumba website — implementation package

This package updates the existing full-length static website. It is designed to be merged into the existing repository, not used to replace the repository wholesale.

## Files included
- `index.html`, `css/style.css`, `js/main.js`: full public site, preserving all major school sections and bilingual content.
- `assets/images/curated/`: ten optimized copies of authentic school photographs selected from the supplied archive. Source photos were not altered or overwritten.
- `admin/config.yml`: same working Turbo GitHub backend and gallery folder collection, with a category field added so public filters remain meaningful.
- `scripts/build-gallery.mjs`: compiles Decap JSON gallery entries into a static manifest.
- `package.json`, `vercel.json`: build configuration for the manifest.

## Apply safely
1. Make a backup or create a Git branch before copying files.
2. Copy the package contents into the existing project root and allow the included files to replace their counterparts.
3. Keep the existing `.git/`, other project files and any unrelated assets. The package only adds its own `assets/images/curated/` photos and `assets/data/` manifest.
4. Review `admin/config.yml` and confirm the Turbo GitHub site ID remains the one already connected to the working CMS.
5. Run `npm run build`, then serve the folder through a local HTTP server (not by opening `index.html` with `file://`).
6. Test `/admin/`, add one gallery item, commit it through Decap, and redeploy. The Vercel build generates `assets/data/cms-gallery.json` from `content/gallery/*.json`.

## CMS gallery workflow
Decap stores each item as JSON in `content/gallery/` and uploaded photographs in `images/gallery/`. On each Vercel build, `scripts/build-gallery.mjs` reads those entries and generates a public manifest. The frontend reads that manifest and appends the approved CMS entries to the curated gallery. It validates image paths and inserts text with `textContent` to avoid interpreting CMS content as HTML.

The category field is new: School life, Activities, Events or Learning. Existing entries without a category default to School life.

## Production launch checks
- `index.html` intentionally retains `<meta name="robots" content="noindex, nofollow">` so the staging site is not indexed before school approval. Remove this directive or change it to `index, follow` only when the school approves launch and the final domain is configured.
- The English and French vision, mission and motto translations are proposed wording and require school approval. The original Kinyarwanda text remains visible.
- Confirm the official school name, programme availability/names, contact number, leadership portrait/name/message and photo permissions before public launch.
- Obtain the school's confirmation that the students pictured may be published on the public website. Avoid captions that identify individual students or infer sensitive details.
- The headmistress portrait and leadership details remain placeholders until supplied. No admission fees, requirements, history or opening hours have been invented.
- Check that the phone number `+250 788 776 404` is still the correct public contact.

## Image treatment
The selected images are genuine school-supplied photographs. Processing was limited to orientation correction, resizing, JPEG optimization and metadata removal. No people, objects or scene details were added, removed or retouched. Original archive files remain untouched.
