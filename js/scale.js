/* Кадр Figma масштабируется целиком, пока окно уже кадра (решение владельца).
   Шире кадра — не увеличивается, стоит по центру. Кадр задаёт класс body:
   scr-scale-body (1920) или mob-scale-body (393).
   Главная и страница ресторана (body.ds-page) нарисованы на 1920 и масштабируются
   так же: --s ставится на :root, применяет его zoom в css/main.css (zoom
   пересчитывает раскладку потока, в отличие от transform у кадров). */
(function () {
  function setFrame() {
    var frameW = parseFloat(getComputedStyle(document.body).getPropertyValue('--w'));
    document.documentElement.style.setProperty('--s', Math.min(1, window.innerWidth / frameW));
  }
  function setPage() {
    document.documentElement.style.setProperty('--s', Math.min(1, window.innerWidth / 1920));
  }
  if (document.querySelector('.scr-scale')) {
    setFrame();
    window.addEventListener('resize', setFrame);
    return;
  }
  if (!document.body.classList.contains('ds-page')) return;
  setPage();
  window.addEventListener('resize', setPage);
})();
