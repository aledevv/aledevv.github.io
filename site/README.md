# Portfolio site

Next.js site based on the [Magic UI portfolio template](https://github.com/dillionverma/portfolio) (MIT, see `LICENSE`).

- Content: `src/data/resume.tsx`
- Pictures and videos: `public/`
- Install and build: `npx pnpm@10 install`, then `npx next build` (static files go to `out/`)
- Look at the built site on Windows: double-click `preview.cmd`
- CV: replace `public/Alessandro_De_Vidi_CV.pdf`, keeping the name
- Publish: `python publish.py` builds the site into the root of the repository, which is what GitHub Pages serves. Then commit and push to `main`
