/* Community Connect - interactive behaviours (star rating, alerts, etc.) */

document.addEventListener("DOMContentLoaded", function () {
  /* ----- Star rating widgets -----
     Usage: <div class="star-rating" data-target="hidden-input-id"> ... stars ... */
  document.querySelectorAll(".star-rating").forEach(function (widget) {
    var hidden = document.getElementById(widget.dataset.target);
    if (!hidden) return;
    var stars = Array.prototype.slice.call(widget.querySelectorAll(".star"));

    function paint(value) {
      stars.forEach(function (s) {
        s.classList.toggle("active", parseInt(s.dataset.value, 10) <= parseInt(value, 10));
      });
    }

    var initial = parseInt(hidden.value || "5", 10);
    if (!initial) initial = 5;
    hidden.value = initial;
    paint(initial);

    stars.forEach(function (star) {
      star.addEventListener("click", function () {
        hidden.value = star.dataset.value;
        paint(star.dataset.value);
      });
      star.addEventListener("mouseenter", function () { paint(star.dataset.value); });
      star.addEventListener("mouseleave", function () { paint(hidden.value); });
    });
  });

  /* ----- Auto dismiss flash alerts ----- */
  document.querySelectorAll(".alert:not(.alert-persistent)").forEach(function (alert) {
    setTimeout(function () {
      alert.style.transition = "opacity 0.6s ease";
      alert.style.opacity = "0";
      setTimeout(function () { alert.remove(); }, 650);
    }, 4200);
  });

  /* ----- Confirm dangerous actions (delete etc.) ----- */
  document.querySelectorAll(".js-confirm").forEach(function (el) {
    el.addEventListener("click", function (event) {
      var message = el.dataset.message || "Are you sure you want to continue?";
      if (!window.confirm(message)) {
        event.preventDefault();
      }
    });
  });

  /* ----- Registration role cards ----- */
  var roleCards = document.querySelectorAll(".role-option");
  function selectRole(card) {
    roleCards.forEach(function (c) { c.classList.remove("selected"); });
    card.classList.add("selected");
    var input = card.querySelector("input[type=radio]");
    if (input) input.checked = true;
  }
  roleCards.forEach(function (card) {
    card.addEventListener("click", function () { selectRole(card); });
    var input = card.querySelector("input[type=radio]");
    if (input && input.checked) card.classList.add("selected");
  });

  /* ----- Highlight active navbar link ----- */
  var path = window.location.pathname;
  document.querySelectorAll(".cc-navbar .nav-link").forEach(function (link) {
    var href = link.getAttribute("href");
    if (href && (href === path || (href !== "/" && path.indexOf(href) === 0))) {
      link.classList.add("active");
    }
  });
});
