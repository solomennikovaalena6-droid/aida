document.addEventListener("DOMContentLoaded", function () {
  const scrollBtn = document.querySelector("[data-scroll]");

  if (scrollBtn) {
    scrollBtn.addEventListener("click", function (e) {
      e.preventDefault();

      const targetId = this.getAttribute("href");
      const targetSection = document.querySelector(targetId);

      if (targetSection) {
        targetSection.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  }
});
