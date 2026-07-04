Drop your real photos in this folder, then swap the placeholder divs.

Every placeholder on the site is generated in script.js via the placeholderHTML() helper,
e.g.  placeholderHTML('portrait', 'Add Photo')

To use a real photo instead of a placeholder:
  1. Add the image file here, e.g. assets/images/trip-01.jpg
  2. Replace the relevant placeholderHTML(...) call in script.js with:
     <img src="assets/images/trip-01.jpg" alt="Description of the memory" loading="lazy">
  3. Keep the same wrapping class (e.g. "placeholder-img" -> your own img class, or just
     drop the img tag directly where placeholderHTML(...) was used) so sizing/shape still applies.

Recommended shapes used across the site: portrait, landscape, square, circle, film.
