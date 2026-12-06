/* Запрет копирования изображений (просьба владельца): правый клик и
   перетаскивание на картинках не срабатывают, скопировать картинку нельзя.
   Текст и ссылки не затрагиваются. Выделение картинок отключено в css/tokens.css. */
(function () {
  var isImg = function (t) {
    return t && t.nodeType === 1 &&
      (t.tagName === "IMG" || (t.querySelector && t.querySelector("img")));
  };
  document.addEventListener("contextmenu", function (e) {
    if (isImg(e.target)) e.preventDefault();
  }, true);
  document.addEventListener("dragstart", function (e) {
    if (isImg(e.target)) e.preventDefault();
  }, true);
  document.addEventListener("copy", function (e) {
    var sel = document.getSelection();
    var el = sel && sel.anchorNode &&
      (sel.anchorNode.nodeType === 1 ? sel.anchorNode : sel.anchorNode.parentElement);
    if (el && el.querySelector && el.querySelector("img")) e.preventDefault();
  });
})();
