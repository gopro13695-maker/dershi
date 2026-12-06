/* Экран «держи купоны»: купон поворачивается к курсору, блик виден только при
   повороте (просьба владельца). Координаты — от прямоугольника кадра, работают
   и при масштабировании js/scale.js. При prefers-reduced-motion или на
   тач-устройствах ничего не делает. */
(function () {
  var stage = document.querySelector(".scr-coupons .scr-stage");
  if (!stage) return;
  var tickets = Array.prototype.slice.call(stage.querySelectorAll(".scr-ticket"));
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      window.matchMedia("(hover: none)").matches) {
    return;
  }

  var frame = 0, clientX = 0, clientY = 0;

  function apply() {
    frame = 0;
    tickets.forEach(function (t) {
      var b = t.getBoundingClientRect();
      var tx = Math.min(1, Math.max(-1, ((clientX - b.left) / b.width - 0.5) * 2));
      var ty = Math.min(1, Math.max(-1, ((clientY - b.top) / b.height - 0.5) * 2));
      t.style.setProperty("--tx", tx.toFixed(3));
      t.style.setProperty("--ty", ty.toFixed(3));
      t.style.setProperty("--glare", "1");
    });
  }

  function clear() {
    tickets.forEach(function (t) {
      t.style.setProperty("--tx", "0");
      t.style.setProperty("--ty", "0");
      t.style.setProperty("--glare", "0");
    });
  }

  document.addEventListener("pointermove", function (e) {
    clientX = e.clientX;
    clientY = e.clientY;
    if (!frame) frame = requestAnimationFrame(apply);
  }, { passive: true });

  document.addEventListener("pointerleave", clear);
  window.addEventListener("blur", clear);
})();
