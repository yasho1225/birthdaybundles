# Design: Birthday Bundles

Read this before changing any page. It exists so new work looks like the rest of the site.

## Feel

A student-run bakery table: real photos, plain words, bold headings. It should look like people made it, not a template.

## Type

- Headings: Anton. One weight, sentence case, never uppercase.
- Everything else: Outfit. Create emphasis with size, weight and `--color-muted`, not with another font.

## Color

| Colour | Use |
|---|---|
| Cream `--color-cream`, tint `--color-tint` | Page background and quieter sections |
| Blue `--color-secondary-surface` | Homepage hero only |
| Gold `--color-accent` | Inner page headers, and the hero button |
| Pink `--color-primary` | The main button in a section, and the closing volunteer ask |

Flat colour only: no gradients, glows or blurs. Small text uses `--color-primary-fg` and `--color-secondary-fg`, which pass contrast in both themes. The site opens in light mode.

## Layout

- Spacing is in steps of 8px. Tight inside a group, `--section-y` between sections.
- Prefer uneven splits (7/5, 4/8) to equal columns. No rows of three icon cards.
- One button per section. Anything secondary is a `.text-link`.
- No small label above headings, no badges, no decorative numbers. Numbers are for real steps.
- Use the group's own photos. No stock images.

## Motion

- Buttons lift slightly on hover and press down on click.
- Motion only shows that something changed (a question opening, a link under the pointer).
- Native scrolling. No scroll effects, no pinned scenes, no fade-ins.
- `prefers-reduced-motion` turns transitions off.

## Words

- Write the way a student volunteer would say it out loud. Short sentences, specific things.
- Say what happens next: "Ask at least one week before the day you need it."
- Avoid: "meaningful", "thoughtful", "celebration essentials", "make a difference".
- When something fails, say what to try. Don't blame the visitor.
- Never invent quotes, numbers or claims. Facts live in `src/config/content.ts`.
