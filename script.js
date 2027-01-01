document.addEventListener("click", function (e) {
  var p8Modal = e.target.closest("[data-proto-p8]");
  if (p8Modal) {
    if (e.target.closest("[data-token]")) {
      p8Modal.setAttribute("data-page", "2");
      return;
    }
    if (e.target.closest("[data-p8-back]")) {
      p8Modal.setAttribute("data-page", "1");
      return;
    }
  }
});
