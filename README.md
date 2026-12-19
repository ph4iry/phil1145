# Keeping score

Next.js version of the "Keeping score" scrolling essay.

```bash
npm install
npm run dev
```

## Images

Every image on the page sits in a slot with a generic reference id (`meal-1`, `band-2-left`, `argue-1-3`, `diary-07`, ...).
Ids name the slot's position, not what the picture shows, so you can swap pictures without renaming anything.

`data/images.json` maps each id to a file in `public/`:

```json
"band-2-left": { "src": "/images/band2l.webp", "note": "Left photo of the concert pair" }
```

- `src` is the path under `public/` (so `/images/band2l.webp` is `public/images/band2l.webp`). Leave it `""` for an empty slot.
- `note` only says where the slot is on the page; the site doesn't use it.
- `fit` (optional): `"contain"` shows the whole image on a white tile instead of cropping it to fill the slot. Use it for logos.
- `caption` (optional) is shown under the image. Since it describes the picture, it lives with `src` and changes with it.
- Every slot's `<img>` gets `alt` set to its reference id. If `src` is empty or the file fails to load, the page shows that id in the slot instead of a picture.

The full-essay link opens `public/essay.pdf` (the companion summary essay). To update it, replace that file.

## Compressing images

`npm run images` converts every PNG/JPEG in `public/images` to WebP (longest side 1600px, quality 82), updates the matching `src` paths in `data/images.json`, and moves the originals to `image-originals/` (not served). Run it again after adding new images. `npm run images -- --dry` previews without changing anything; `MAX=2000 QUALITY=90 npm run images` changes the settings.
