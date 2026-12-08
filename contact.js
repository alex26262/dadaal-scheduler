// Contact link: the address is never in the page text; it is assembled only when the link is clicked.
(function () {
  var d = [116, 118, 106, 53, 115, 104, 123, 121, 118, 119, 118, 108, 107, 112, 125, 118, 112, 107, 124, 104, 71, 124, 121, 123, 112, 116, 124, 107, 53, 127, 108, 115, 104];
  function a() { return d.slice().reverse().map(function (n) { return String.fromCharCode(n - 7); }).join(''); }
  document.querySelectorAll('.contact-me').forEach(function (el) {
    el.addEventListener('click', function (e) {
      e.preventDefault();
      window.location.href = 'mai' + 'lto:' + a() + '?subject=' + encodeURIComponent('DaDaAl Scheduler');
    });
  });
})();
