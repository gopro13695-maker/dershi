/* Затухание показывает, что дальше есть ещё карточки. Когда лента прокручена до конца,
   оно скрывается (предл.: признак конца списка в системе не определён).
   Ленты помечены атрибутом data-feed; запускается после того, как ленты есть в DOM. */
document.querySelectorAll("[data-feed]").forEach(function (feed) {
  var wrap = feed.parentElement;
  var update = function () {
    var atEnd = feed.scrollLeft + feed.clientWidth >= feed.scrollWidth - 1;
    wrap.classList.toggle("is-end", atEnd);
  };
  feed.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  window.addEventListener("load", update);
  update();
});
