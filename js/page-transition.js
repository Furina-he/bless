(function () {
  var COVER_CLASS = 'page-transition-cover';
  var LEAVING_CLASS = 'page-is-leaving';
  var DEFAULT_DELAY = 180;

  function ensureCover() {
    var cover = document.querySelector('.' + COVER_CLASS);

    if (!cover) {
      cover = document.createElement('div');
      cover.className = COVER_CLASS;
      document.body.appendChild(cover);
    }

    return cover;
  }

  window.smoothPageTransition = function (url, delay) {
    if (!url || document.body.classList.contains(LEAVING_CLASS)) {
      return;
    }

    ensureCover();
    document.body.classList.add(LEAVING_CLASS);

    window.setTimeout(function () {
      window.location.href = url;
    }, typeof delay === 'number' ? delay : DEFAULT_DELAY);
  };

  document.addEventListener('click', function (event) {
    var link = event.target.closest && event.target.closest('a[data-transition-link]');

    if (!link || !link.getAttribute('href')) {
      return;
    }

    event.preventDefault();
    window.smoothPageTransition(link.getAttribute('href'));
  });
}());
