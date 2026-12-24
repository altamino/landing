(function() {
    "use strict";

    window.AltTeamPages = window.AltTeamPages || {};

    window.AltTeamPages["not-found"] = {
        view: function() {
            return window.m("div", [
                window.m(window.AltTeamApp.Blocks.Starfield),
                window.m("div.container", [
                    window.m("div.row", [
                        window.m("div.col.focused-in-center.background-1.header", [
                            window.m("div#altamino-banner", [
                                window.m("h1", "404 Not Found"),
                                window.m("p", "The page you are looking for does not exist.")
                            ])
                        ])
                    ]),
                    window.m("div", [
                        window.m("p", "Try:"),
                        window.m("ul", [
                            window.m("li", window.m("a", {
                                href: "/"
                            }, "Back to home")),
                            window.m("li", window.m("a", {
                                href: "/install"
                            }, "Install")),
                            window.m("li", window.m("a", {
                                href: "/discord"
                            }, "Discord"))
                        ])
                    ])
                ])
            ]);
        }
    };
}());