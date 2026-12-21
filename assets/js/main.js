// Mobile menu toggle and the Discord invite link. No tracking, no libraries.
(function () {
  document.documentElement.classList.add("js");

  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      toggle.setAttribute("aria-label", open ? "Open menu" : "Close menu");
      nav.classList.toggle("is-open", !open);
    });
  }

  var invite = typeof DISCORD_INVITE_URL === "string" ? DISCORD_INVITE_URL.trim() : "";
  document.querySelectorAll("[data-discord-invite]").forEach(function (link) {
    if (invite) {
      link.href = invite;
    } else {
      link.removeAttribute("href");
      link.setAttribute("aria-disabled", "true");
      link.textContent = "Discord invite coming soon";
    }
  });
})();
