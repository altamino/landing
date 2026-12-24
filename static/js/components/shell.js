(function() {
    "use strict";

    window.AltTeamApp = window.AltTeamApp || {};

    window.AltTeamApp.Blocks = window.AltTeamApp.Blocks || {};

    window.AltTeamApp.Blocks.Starfield = {
        view: function(vnode) {
            var attrs = {
                class: "stars-background"
            };
            if (vnode.attrs) {
                for (var key in vnode.attrs) {
                    attrs[key] = vnode.attrs[key];
                }
            }
            return window.m("div", attrs, [
                window.m("div", {
                    id: "stars"
                }),
                window.m("div", {
                    id: "stars2"
                }),
                window.m("div", {
                    id: "stars3"
                })
            ]);
        }
    };

    window.AltTeamApp.Blocks.SiteFooter = {
        view: function() {
            return window.m("div", {
                class: "row footer"
            }, [
                window.m("div", {
                    class: "col focused-in-center"
                }, [
                    window.m("div", {
                        class: "row-columned"
                    }, [
                        window.m("a", {
                            href: "/"
                        }, "Home"),
                        window.m("a", {
                            href: "/install"
                        }, "Install"),
                        window.m("span", " | "),
                        window.m("a", {
                            href: "https://github.com/altamino"
                        }, "GitHub"),
                        window.m("a", {
                            href: "https://t.me/altamino"
                        }, "Telegram"),
                        window.m("a", {
                            href: "/discord"
                        }, "Discord"),
                        window.m("a", {
                            href: "https://boosty.to/altamino"
                        }, "Boosty"),
                        window.m("a", {
                            href: "https://reddit.com/r/altamino"
                        }, "Reddit")
                    ]),
                    window.m("div", {
                        class: "row-columned"
                    }, "2024-present, AltAmino Team and contributors")
                ])
            ]);
        }
    };

    window.AltTeamApp.Parallax = {
        init: function() {
            if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
            var ticking = false;
            var update = function() {
                var scrollY = window.pageYOffset || document.documentElement.scrollTop || 0;
                var els = document.querySelectorAll("[data-parallax]");
                for (var i = 0; i < els.length; i++) {
                    els[i].style.transform = "translate3d(0, " + (scrollY * -0.3) + "px, 0)";
                }
                ticking = false;
            };
            window.addEventListener("scroll", function() {
                if (!ticking) {
                    ticking = true;
                    window.requestAnimationFrame(update);
                }
            });
        }
    };
}());