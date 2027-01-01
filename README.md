# giftwrecked.com

The public website for Gift Wrecked. Plain HTML and CSS, no build step. GitHub Pages serves this folder as it is.

## What is here

| File | What it is |
|---|---|
| `index.html` | The front page. Every printed box's QR code lands here. For now it is a placeholder: the headline, one line about the boxes, and the Etsy button |
| `tags/index.html` | giftwrecked.com/tags. Goes straight to the tag refill listing once there is one |
| `care/index.html` | giftwrecked.com/care. How to look after a box. The same wording as the care card packed inside each gift box, which prints this address; change the two together |
| `404.html` | Shown for any address that does not exist |
| `assets/site.js` | The three Etsy links, in one place |
| `assets/style.css` | Colors, type and layout |
| `assets/` | Logo, icons, the box picture, the link-preview picture, and the two brand fonts |
| `CNAME` | Tells GitHub Pages the site's address is giftwrecked.com |
| `.nojekyll` | Tells GitHub Pages to serve the files untouched |

## Common changes

**Turn on the Etsy buttons.** Open `assets/site.js` and paste the address between the quotes for `shop`, `snowman` or `tags`. Until a link is filled in, the site shows "On Etsy soon" in its place.

**Bring back the full front page.** The longer version (box picture, the melted snowman's details, tag refills, who makes these) was built on 2026-12-30 and set aside. It is this repository's first commit, and a copy is in `Documents/Gift Wrecked/Website/later/`. Its styles are still in `assets/style.css`.

## Fixed point

The QR code printed into every box reads `HTTPS://GIFTWRECKED.COM`. That address must always answer, whatever else changes.

## Where things come from

Logo, colors and type come from the brand record in `Documents/Gift Wrecked/Brand/`. The fonts are Fredoka and Nunito, both under the SIL Open Font License (license texts are in `assets/fonts/`).
