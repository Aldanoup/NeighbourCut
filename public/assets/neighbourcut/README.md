# NeighbourCut Image Assets

Store real NeighbourCut photos here so the site can use local Next.js image paths instead of remote placeholders.

## Folders

- `work/`: finished lawn cuts, edging details, before/after pairs, and hero-ready lawn result photos.
- `operator/`: owner/operator portraits, on-site work photos, and personal brand images.
- `equipment/`: mower, trimmer, blower, batteries, bags, and setup photos.
- `area/`: Mississauga route visuals, simple service-area graphics, and local context images.

## Referencing Images

Images in `public` are referenced from the site root, without `public` in the path.

Example:

```tsx
<Image
  src="/assets/neighbourcut/work/front-yard-after.webp"
  alt="Freshly cut front lawn in Mississauga"
  width={1200}
  height={900}
/>
```

## Naming

Use lowercase, descriptive, kebab-case filenames:

- `hero-front-yard-after.webp`
- `edge-detail-driveway.webp`
- `operator-with-equipment.webp`
- `battery-mower-setup.webp`
- `mississauga-priority-area-card.webp`

For before/after sets, keep names paired:

- `meadowvale-front-yard-before.webp`
- `meadowvale-front-yard-after.webp`

## Recommended Formats and Sizes

- Prefer `.webp` for edited website images.
- Use `.jpg` for source photos if WebP export is not available yet.
- Hero/work photos: about `1800-2400px` wide.
- Gallery/work cards: about `1000-1400px` wide.
- Operator/equipment photos: about `1200-1800px` wide.
- Area graphics: export at `1600px` wide or use SVG only if it is a clean map/diagram.
- Keep final website assets compressed when possible, usually under `500KB` for large photos and under `250KB` for card images.

Avoid fake reviews, staged customer claims, or stock-like images that imply work NeighbourCut did not perform.
