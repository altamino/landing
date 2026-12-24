(function() {
    "use strict";

    window.AltTeamPages = window.AltTeamPages || {};

    window.AltTeamPages["home"] = {
        view: function() {
            return window.m("div", [
                window.m(window.AltTeamApp.Blocks.Starfield),
                window.m("div.container", [
                    window.m("div.row", [
                        window.m("div.col.focused-in-center.background-1.header", [
                            window.m("div", {
                                class: "header-bg",
                                "data-parallax": ""
                            }),
                            window.m("div#altamino-banner", [
                                window.m("h1", "AltAmino"),
                                window.m("p", "An alternative open-source server for Aminoapps"),
                                window.m("a", {
                                    href: "/install",
                                    class: "button primary"
                                }, "Install client"),
                                window.m("a", {
                                    href: "https://github.com/altamino",
                                    class: "button"
                                }, "Check out code")
                            ])
                        ])
                    ]),
                    window.m("div", [
                        window.m("div", [
                            window.m("div", {
                                style: "font-size:175%;"
                            }, [
                                window.m("h2", {
                                    class: "text-centered cool-margin"
                                }, "What's the difference?")
                            ])
                        ]),
                        window.m("div.row", [
                            window.m("div.col.flex-columned", [
                                window.m("span", {
                                    "class": "iconify",
                                    "data-icon": "mdi:flash",
                                    "data-height": "96"
                                }),
                                window.m("h3", {
                                    class: "text-centered"
                                }, "Fast as lightning"),
                                window.m("p", {
                                    class: "text-centered"
                                }, "We use the latest and fastest technologies to keep the server running as quick as possible.")
                            ]),
                            window.m("div.col.flex-columned", [
                                window.m("span", {
                                    "class": "iconify",
                                    "data-icon": "mdi:cloud",
                                    "data-height": "96"
                                }),
                                window.m("h3", {
                                    class: "text-centered"
                                }, "Open Source"),
                                window.m("p", {
                                    class: "text-centered"
                                }, [
                                    "This project is open source, and everybody can improve our servers. You can ",
                                    window.m("a", {
                                        href: "/github"
                                    }, "visit AltAmino organization"),
                                    " to see code."
                                ])
                            ]),
                            window.m("div.col.flex-columned", [
                                window.m("span", {
                                    "class": "iconify",
                                    "data-icon": "mdi:note-edit",
                                    "data-height": "96"
                                }),
                                window.m("h3", {
                                    class: "text-centered"
                                }, "Rewritten from zero"),
                                window.m("p", {
                                    class: "text-centered"
                                }, "We don't have the source code for Amino, so we write everything from scratch.")
                            ])
                        ])
                    ]),
                    window.m("div", [
                        window.m("div", [
                            window.m("div", {
                                style: "font-size:175%;"
                            }, [
                                window.m("h2", {
                                    class: "text-centered cool-margin"
                                }, "How it works")
                            ])
                        ]),
                        window.m("div.row", [
                            window.m("div.col.flex-columned", [
                                window.m("span", {
                                    "class": "iconify",
                                    "data-icon": "mdi:download",
                                    "data-height": "96"
                                }),
                                window.m("h3", {
                                    class: "text-centered"
                                }, "1. Choose your platform"),
                                window.m("p", {
                                    class: "text-centered"
                                }, "Pick Android or iOS and open the installation guide.")
                            ]),
                            window.m("div.col.flex-columned", [
                                window.m("span", {
                                    "class": "iconify",
                                    "data-icon": "mdi:check-circle",
                                    "data-height": "96"
                                }),
                                window.m("h3", {
                                    class: "text-centered"
                                }, "2. Follow the steps"),
                                window.m("p", {
                                    class: "text-centered"
                                }, "Download the client and install it following the instructions.")
                            ]),
                            window.m("div.col.flex-columned", [
                                window.m("span", {
                                    "class": "iconify",
                                    "data-icon": "mdi:login",
                                    "data-height": "96"
                                }),
                                window.m("h3", {
                                    class: "text-centered"
                                }, "3. Log in and start"),
                                window.m("p", {
                                    class: "text-centered"
                                }, "Open the app and connect to your communities.")
                            ])
                        ])
                    ]),
                    window.m("div", [
                        window.m("div", [
                            window.m("div", {
                                style: "font-size:175%;"
                            }, [
                                window.m("h2", {
                                    class: "text-centered cool-margin"
                                }, "FAQ")
                            ])
                        ]),
                        window.m("details", {
                            class: "faq-item"
                        }, [
                            window.m("summary", "Is AltAmino free to use?"),
                            window.m("p", "Yes, it is open source and free to use.")
                        ]),
                        window.m("details", {
                            class: "faq-item"
                        }, [
                            window.m("summary", "Where can I find the code?"),
                            window.m("p", "Visit the AltAmino organization on GitHub.")
                        ]),
                        window.m("details", {
                            class: "faq-item"
                        }, [
                            window.m("summary", "How do I report a problem?"),
                            window.m("p", "Contact the AltAmino Team through Telegram or support.")
                        ])
                    ]),
                    window.m(window.AltTeamApp.Blocks.SiteFooter)
                ])
            ])
        }
    };
}());