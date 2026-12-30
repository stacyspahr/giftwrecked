/* Gift Wrecked: the Etsy links, in one place.

   Leave a link as "" until its Etsy page exists. While it is empty the site
   shows "On Etsy soon" in its place. Paste the full address between the quotes
   to turn the button on everywhere it appears.

     shop     the Etsy shop's front page
     snowman  the melted snowman listing
     tags     the gift tag refill listing (giftwrecked.com/tags goes straight to it)
*/
var GW_LINKS = {
  shop: "",
  snowman: "",
  tags: ""
};

(function () {
  function isWebAddress(value) {
    return typeof value === "string" && /^https:\/\//i.test(value);
  }

  Object.keys(GW_LINKS).forEach(function (key) {
    var address = GW_LINKS[key];
    if (!isWebAddress(address)) return;

    document.querySelectorAll('[data-link="' + key + '"]').forEach(function (el) {
      el.setAttribute("href", address);
      el.hidden = false;
    });
    document.querySelectorAll('[data-soon="' + key + '"]').forEach(function (el) {
      el.hidden = true;
    });
  });

  /* The tags page sends people straight to the refill listing once there is one. */
  if (document.documentElement.hasAttribute("data-tags-page") && isWebAddress(GW_LINKS.tags)) {
    window.location.replace(GW_LINKS.tags);
  }
})();
