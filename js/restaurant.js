/* Страница ресторана: наполняется данными заведения из js/restaurants.js.
   Ключ берётся из адреса — restaurant.html?r=dodo-pizza. Без ключа или с незнакомым
   показывается «Бургер Кинг» (единственное заведение с фото в кадре Figma).

   Карточка товара и отступы секций — кадр Figma «restourant» (36:706).
   Шеврон у заголовка секции прокручивает ряд на ширину окна, в конце возвращает
   в начало (предл.: в макете действие шеврона не показано).
   Кнопка «+» ничего не делает: корзина с товарами в макете не разработана. */
(function () {
  var key = new URLSearchParams(location.search).get("r");
  var data = (window.RESTAURANTS && window.RESTAURANTS[key]) || window.RESTAURANTS["burger-king"];

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  document.title = "держи — " + data.name;
  document.getElementById("rst-name").textContent = data.name;
  document.getElementById("rst-rate").textContent = data.rate;

  var html = data.sections.map(function (section) {
    var title = section[0];
  var cards = section[1].map(function (item) {
    var photo = item[3] || "";
    var imgHtml = photo
      ? '<img class="rst-card__photo" src="' + esc(photo) + '" alt="' + esc(item[0]) + '" onerror="this.style.display=\'none\'">'
      : '<div class="rst-card__photo"></div>';
    return '<li class="rst-card">' +
      '<div class="rst-card__photo-slot">' + imgHtml + '</div>' +
      '<span class="rst-card__name">' + esc(item[0]) + '</span>' +
      '<span class="rst-card__price">' + item[1] + '₽</span>' +
      '<span class="rst-card__weight">' + esc(item[2]) + '</span>' +
      '<button class="rst-card__add" type="button" aria-label="Добавить «' + esc(item[0]) + '» в корзину">+</button>' +
      '</li>';
  }).join("");
    return '<section class="rst-section" aria-label="' + esc(title) + '">' +
      '<h2 class="rst-section-title"><span>' + esc(title) + '</span>' +
      '<button class="rst-section-title__more" type="button" aria-label="Прокрутить: ' + esc(title) + '">&gt;</button></h2>' +
      '<div class="ds-feed-wrap rst-row-wrap"><ul class="ds-feed rst-row" data-feed>' + cards + '</ul>' +
      '<div class="ds-feed-fade" aria-hidden="true"></div></div>' +
      '</section>';
  }).join("");
  document.getElementById("rst-sections").innerHTML = html;

  document.querySelectorAll(".rst-section").forEach(function (section) {
    var row = section.querySelector(".rst-row");
    section.querySelector(".rst-section-title__more").addEventListener("click", function () {
      var atEnd = row.scrollLeft + row.clientWidth >= row.scrollWidth - 1;
      row.scrollTo({ left: atEnd ? 0 : row.scrollLeft + row.clientWidth, behavior: "smooth" });
    });
  });
})();
