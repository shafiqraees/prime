/**
 * Lightweight performance helpers for static Prime Estimates site.
 */
(function () {
  'use strict';

  // Show Elementor lazy-loaded backgrounds immediately (local assets).
  document.querySelectorAll('.e-con.e-parent').forEach(function (el) {
    el.classList.add('e-lazyloaded');
  });

  // Fix any images still pointing off-site in data attributes.
  document.querySelectorAll('img[data-src], img[data-lazy-src]').forEach(function (img) {
    var src = img.getAttribute('data-src') || img.getAttribute('data-lazy-src');
    if (src && src.indexOf('primestimate.com') !== -1) {
      src = src.replace(/^https?:\/\/[^/]+\//, '');
      img.setAttribute('src', src);
    }
  });
})();
