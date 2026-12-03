(function () {
  "use strict";

  window.AltTeamPages = window.AltTeamPages || {};

  window.AltTeamPages["not-found"] = {
    view: function () {
      return window.m("div", [
        window.m("nav.tabs.is-full.sticky-menu#need-focusing", [
          window.m("a", { href: "/discord" }, "Discord"),
          window.m("a", { href: "/github" }, "GitHub"),
          window.m("a", { href: "/boosty" }, "Boosty"),
          window.m("a", { href: "/tg" }, "Telegram")
        ]),
        window.m("div.stars-background#need-focusing", [
          window.m("div#stars"),
          window.m("div#stars2"),
          window.m("div#stars3")
        ]),
        window.m("div.container#need-focusing", [
          window.m("div.row", [
            window.m("div.col.focused-in-center.background-1.header", [
              window.m("div#altamino-banner", [
                window.m("h1", "404 Not Found"),
                window.m("p", "Let us move you to our main page...")
              ])
            ])
          ])
        ])
      ]);
    }
  };
}());
