/* Кадр Figma масштабируется целиком, пока окно уже кадра (решение владельца).
   Шире кадра — не увеличивается, стоит по центру. Кадр задаёт класс body:
   scr-scale-body (1920) или mob-scale-body (393). */
(function () {
  var stage = document.querySelector('.scr-scale');
  if (!stage) return;
  function fit() {
    var frameW = parseFloat(getComputedStyle(document.body).getPropertyValue('--w'));
    document.documentElement.style.setProperty('--s', Math.min(1, window.innerWidth / frameW));
  }
  fit();
  window.addEventListener('resize', fit);
})();
