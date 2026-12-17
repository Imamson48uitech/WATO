document.addEventListener("DOMContentLoaded", function () {
  // 1. Dauko Header
  fetch("header.html")
    .then(response => {
      if (!response.ok) throw new Error("Ba a sami header.html ba");
      return response.text();
    })
    .then(data => {
      const headerEl = document.getElementById("global-header");
      if (headerEl) {
        headerEl.innerHTML = data;
      }
    })
    .catch(error => console.error("Matsalar Header:", error));

  // 2. Dauko Footer
  fetch("footer.html")
    .then(response => {
      if (!response.ok) throw new Error("Ba a sami footer.html ba");
      return response.text();
    })
    .then(data => {
      const footerEl = document.getElementById("global-footer");
      if (footerEl) {
        footerEl.innerHTML = data;
      }
    })
    .catch(error => console.error("Matsalar Footer:", error));
});
