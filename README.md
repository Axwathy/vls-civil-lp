# VLS Law Academy Civil Judge landing page

Run `npm ci` and `npm run dev` with Node.js 22 or newer. Open [localhost:3000](http://localhost:3000).

Run `npm run lint`, `npm run typecheck` and `npm run build` to validate the project. Use `npm start` to preview the production build.

Page copy lives in `src/content/civil-judge.ts`. Photos, brand artwork and fonts are served locally. Remove the `TrainingGallery` import and element in `src/app/page.tsx` to disable the gallery.

The enquiry form runs native client-side validation. Its dialog form method prevents browser submission even before hydration. The form retains only its current on-screen input values and has no network integration. When a genuine endpoint is available, wire the submit handler to it and use the form feedback component for pending, error and verified success states. The approved success copy is in the content module.

Set the canonical URL and absolute Open Graph image URL once a production domain has been assigned. The sharing photo is `/images/gallery/classroom-7.webp`.
