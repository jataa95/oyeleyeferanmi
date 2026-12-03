# Oyeleye Feranmi: portfolio

Portfolio site for the Nigerian painter **Oluwaferanmi Oyeleye** (signs as *Oyeleye Feranmi*): *Abstract to realism. Time, Love and Nature.*

Built with Next.js 16 (App Router), React 19 and Lenis smooth scrolling. Every page is statically generated.

## Structure

| Section | What it is |
| --- | --- |
| Hero | “Abstract to realism.” beside three canvases hung salon-style, plus a ticker of titles |
| Three threads | Time · Love · Nature, each with a line from the artist and a linked painting |
| The collection | Masonry gallery, filterable by thread; each work has its own page at `/works/[slug]` |
| Featured story | *Expectation (1)* and the Yoruba proverbs behind it |
| In the details | Close-up crops of the recurring motifs: fragmented skin, triangle cloth, monarchs |
| On the wall | “Can you imagine?”, Minneapolis, with the exhibition reel |
| Studio | Bio, studio photo, key facts |
| Collect | Checklist of works with pre-filled email enquiries |

## Editing content

- Artworks: `src/content/works.ts` (title, statement, size, year, availability, threads, image).
- Name, contact details, exhibitions: `src/content/site.ts`.
- Images live in `src/assets/works/` (imported statically for blur placeholders); video in `public/media/`.
- Image optimisation is turned off (`images.unoptimized` in `next.config.ts`) because the Vercel account has used up its Image Optimization quota. Keep new images around 1600px on the long edge and under ~400 KB.

To add a work, drop a JPG into `src/assets/works/`, import it in `works.ts` and add an entry. A page is generated for it automatically.

## Develop

```bash
npm install
npm run dev
```

Deploys to Vercel as-is. Update `site.url` in `src/content/site.ts` once the final domain is known.
