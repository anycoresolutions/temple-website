# Images to generate

`prompts.md` (readable) and `prompts.json` (for batch tools) list **96 images: 16 per theme × 6 themes**. Each entry has the file to save as, the aspect ratio and size, where it appears on the site, the prompt, and a shared negative prompt.

## Per theme (16)

| File | Aspect | Appears on |
| --- | --- | --- |
| `deity` | 4:5 | Home hero, About page. Keep the deity centred: Shakti crops it to a circle, Dravida to a 3:4 gopuram. |
| `mandir` | 4:3 | Home, beside the deity introduction |
| `mandir-wide` | 21:9 | About page banner; the hero in Modern minimal |
| `pujari-1` to `pujari-3` | 4:5 | Home and Pujaris page |
| `gallery-1`, `gallery-5` | 3:4 | Gallery (tall tiles) |
| `gallery-2` to `-4`, `-6` to `-8` | 4:3 | Gallery |
| `live` | 16:9 | Darshan page, behind the live-stream button |
| `og` | 1.91:1 | Link preview when the site is shared |

Deities per theme: Vrindavan, Krishna (Banke Bihari style). Shakti, Durga / Mata ji. Modern minimal, Lakshmi Narayan in white marble. Sandhya, Radha Krishna at evening aarti. Kailash, a Shivling. Dravida, Venkateswara (Balaji).

## Adding them to the site

1. Save each image at its `save_as` path, e.g. `public/images/kailash/deity.jpg`. `.webp`, `.jpg`, `.jpeg` and `.png` all work, so keep whatever your generator outputs.
2. Run `npm run images`. This also runs automatically before `npm run dev` and `npm run build`.
3. Reload. Any image that is still missing keeps its labelled placeholder, so you can add them a few at a time.

`public/images/common/<name>.jpg` is used for every theme that has no file of its own, which is handy for photos a real temple shares across designs.

For a real temple, put its own photos in `public/images/<its theme>/` with the same names. You can also set `src` on an image in `src/content/temple.ts`, which always wins.

## Before using an image

- **Check the iconography.** AI generators often get deities wrong: the number of arms, the attributes held, the mount, tilak or namam marks, hands and faces. Regenerate anything that is inaccurate or could offend; a devotee will notice.
- Pujari images are of people who don't exist. For a real temple, replace them with photos of its actual pujaris before launch.
- Aim for under 400 KB each (JPEG quality around 80, or WebP). The site serves resized versions automatically through `next/image`.
