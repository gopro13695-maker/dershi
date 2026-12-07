/* Сайт не масштабируется (решение владельца): вёрстка всегда занимает всю
   ширину окна, поэтому при любом масштабе браузера выглядит одинаково —
   как раньше при 80%. --s = ширина окна / ширина макета, без ограничения сверху.
   Применяют: кадры — transform в css/screens.css (.scr-scale, ширина из body --w),
   главная и страница ресторана — zoom в css/main.css (body.ds-page, макет 1920). */
(function () {
  var frame = document.querySelector('.scr-scale');

  function fit() {
    var designW = frame
      ? parseFloat(getComputedStyle(document.body).getPropertyValue('--w'))
      : 1920;
    document.documentElement.style.setProperty('--s', window.innerWidth / designW);
  }
  fit();
  window.addEventListener('resize', fit);
})();
