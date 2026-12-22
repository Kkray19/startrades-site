// Shows the "Join the Discord" button once an invite link is set in config.js.
// The rest of the site works without JavaScript. No tracking, no libraries.
(function () {
  var invite = typeof DISCORD_INVITE_URL === "string" ? DISCORD_INVITE_URL.trim() : "";
  var ready = document.querySelector("[data-discord-ready]");
  var soon = document.querySelector("[data-discord-soon]");
  if (!invite || !ready || !soon) return;
  if (!/^https?:\/\//i.test(invite)) invite = "https://" + invite; // "discord.gg/..." works too
  ready.querySelector("a").href = invite;
  ready.hidden = false;
  soon.hidden = true;
})();
