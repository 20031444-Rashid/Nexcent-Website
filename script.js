document.addEventListener("DOMContentLoaded", function () {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  document.querySelectorAll("#mainNav .nav-link").forEach(function (link) {
    link.addEventListener("click", function () {
      const nav = document.getElementById("mainNav");
      if (nav && nav.classList.contains("show")) {
        bootstrap.Collapse.getOrCreateInstance(nav).hide();
      }
    });
  });

  const form = document.getElementById("subscribeForm");
  const message = document.getElementById("subscribeMessage");
  if (form && message) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      message.textContent = "Thanks for subscribing!";
      form.reset();
    });
  }
});
