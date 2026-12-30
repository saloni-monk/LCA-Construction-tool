/* Menus of the Monk Spaces header and footer (site-chrome.css). */
(function () {
  "use strict";
  var header = document.querySelector("header.ms-chrome");
  var toggle = header.querySelector(".ms-toggle");
  var groups = [].slice.call(document.querySelectorAll(".ms-has-sub"));
  var hover = window.matchMedia("(hover: hover) and (min-width: 768px)");

  function setOpen(group, open) {
    group.classList.toggle("ms-open", open);
    group.firstElementChild.setAttribute("aria-expanded", String(open));
  }
  function setMenu(open) {
    header.classList.toggle("ms-menu-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    if (!open) groups.forEach(function (g) { if (header.contains(g)) setOpen(g, false); });
  }

  toggle.addEventListener("click", function () {
    setMenu(!header.classList.contains("ms-menu-open"));
  });

  groups.forEach(function (group) {
    var timer;
    group.addEventListener("mouseenter", function () {
      clearTimeout(timer);
      if (hover.matches) setOpen(group, true);
    });
    group.addEventListener("mouseleave", function () {
      if (hover.matches) timer = setTimeout(function () { setOpen(group, false); }, 300);
    });
    /* The first tap opens the list. With a mouse it is already open, so a click follows the link. */
    group.firstElementChild.addEventListener("click", function (e) {
      var open = group.classList.contains("ms-open");
      if (open && hover.matches) return;
      e.preventDefault();
      setOpen(group, !open);
    });
    group.addEventListener("focusout", function (e) {
      if (window.innerWidth > 767 && !group.contains(e.relatedTarget)) setOpen(group, false);
    });
  });

  document.addEventListener("click", function (e) {
    if (!header.contains(e.target)) setMenu(false);
    groups.forEach(function (g) { if (!g.contains(e.target)) setOpen(g, false); });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    setMenu(false);
    groups.forEach(function (g) { setOpen(g, false); });
  });

  /* The logo scales with the window, so the pages read the header height from here. */
  function measure() {
    document.documentElement.style.setProperty("--ms-header-h", header.offsetHeight + "px");
  }
  measure();
  if ("ResizeObserver" in window) new ResizeObserver(measure).observe(header);
  else window.addEventListener("resize", measure);
})();
