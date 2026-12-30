# giftwrecked.com

The public website for Gift Wrecked. Plain HTML and CSS, no build step. GitHub Pages serves this folder as it is.

## What is here

| File | What it is |
|---|---|
| `index.html` | The front page. Every printed box's QR code lands here |
| `tags/index.html` | giftwrecked.com/tags. Goes straight to the tag refill listing once there is one |
| `404.html` | Shown for any address that does not exist |
| `assets/site.js` | The three Etsy links, in one place |
| `assets/style.css` | Colors, type and layout |
| `assets/` | Logo, icons, the box picture, the link-preview picture, and the two brand fonts |
| `CNAME` | Tells GitHub Pages the site's address is giftwrecked.com |
| `.nojekyll` | Tells GitHub Pages to serve the files untouched |

## Common changes

**Turn on the Etsy buttons.** Open `assets/site.js` and paste the address between the quotes for `shop`, `snowman` or `tags`. Until a link is filled in, the site shows "On Etsy soon" in its place.

**Swap the drawing for a photo.** Put the photo in `assets/`, then change the `<img>` in the `snapshot` figure in `index.html` (file name, width, height, description) and its caption.

**Add a box.** Copy the "melted snowman" section in `index.html` and add a link for it in `assets/site.js`.

## Fixed point

The QR code printed into every box reads `HTTPS://GIFTWRECKED.COM`. That address must always answer, whatever else changes.

## Where things come from

Logo, colors and type come from the brand record in `Documents/Gift Wrecked/Brand/`. The fonts are Fredoka and Nunito, both under the SIL Open Font License (license texts are in `assets/fonts/`).
