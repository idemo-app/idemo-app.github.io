// Кнопки з data-copy: копіюють текст і на дві секунди пишуть «Скопійовано».
document.querySelectorAll("[data-copy]").forEach(function (btn) {
  var label = btn.querySelector("span"), was = label.textContent;
  btn.addEventListener("click", function () {
    var text = btn.getAttribute("data-copy");
    function done() {
      label.textContent = "Скопійовано";
      setTimeout(function () { label.textContent = was; }, 2000);
    }
    function fallback() {
      var t = document.createElement("textarea");
      t.value = text; document.body.appendChild(t); t.select();
      try { document.execCommand("copy"); done(); } catch (e) {}
      t.remove();
    }
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, fallback);
    else fallback();
  });
});
