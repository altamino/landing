(function() {
    "use strict";

    window.AltTeamApp = window.AltTeamApp || {};

    var routeMetadata = {
        home: {
            title: "AltAmino - Alternative server for Aminoapps",
            description: "AltAmino is an independent, open-source project inspired by Amino, offering a social app for communities, fandoms and connecting with people who share your interests.",
            canonical: "https://altamino.top/",
            canonicalClass: false,
            themeColor: "#ffffff",
            tileColor: "#fce5fd"
        },
        install: {
            title: "Install AltAmino - Alternative server for Aminoapps",
            description: "Step-by-step installation instructions for AltAmino on Android, iOS and iPadOS.",
            canonical: "https://altamino.top/install",
            canonicalClass: false,
            themeColor: "#ffffff",
            tileColor: "#fce5fd"
        },
        privacy: {
            title: "Privacy Policy / AltAmino",
            description: "How AltAmino handles information and how to contact us about your data.",
            canonical: "https://altamino.top/privacy",
            canonicalClass: false,
            themeColor: "#000000",
            tileColor: null
        },
        tos: {
            title: "Terms of Service / AltAmino",
            description: "Rules for using AltAmino and participating in its communities.",
            canonical: "https://altamino.top/tos",
            canonicalClass: false,
            themeColor: "#000000",
            tileColor: null
        },
        "child-safety": {
            title: "Child Safety Standards / AltAmino",
            description: "Our rules against child sexual abuse and exploitation, and how to report concerns.",
            canonical: "https://altamino.top/child-safety",
            canonicalClass: false,
            themeColor: "#000000",
            tileColor: null
        },
        "not-found": {
            title: "404 Not Found / AltAmino - Alternative server for Aminoapps",
            description: "AltAmino is an independent, open-source project inspired by Amino, offering a social app for communities, fandoms and connecting with people who share your interests.",
            canonical: "https://altamino.top/",
            canonicalClass: false,
            themeColor: "#ffffff",
            tileColor: "#fce5fd"
        }
    };

    var descriptionMeta = document.querySelector('meta[name="description"]');
    var canonicalLink = document.getElementById("canonical-link");
    var themeColorMeta = document.querySelector('meta[name="theme-color"]');
    var tileColorMeta = document.querySelector('meta[name="msapplication-TileColor"]');

    var homeStructuredData = document.getElementById("altamino-structured-data");
    var robotsMeta = document.querySelector('meta[name="robots"]');

    function setSocial(property, value) {
        var tag = document.querySelector('meta[property="' + property + '"]');
        if (tag) tag.setAttribute("content", value);
    }

    window.AltTeamApp.Metadata = {
        update: function(pageName) {
            var metadata = routeMetadata[pageName];
            if (!metadata) return;

            var isHome = pageName === "home";
            var isNotFound = pageName === "not-found";
            if (homeStructuredData) {
                if (isHome && !homeStructuredData.parentNode) document.head.appendChild(homeStructuredData);
                if (!isHome && homeStructuredData.parentNode) homeStructuredData.remove();
            }
            if (isNotFound) {
                if (!robotsMeta) {
                    robotsMeta = document.createElement("meta");
                    robotsMeta.setAttribute("name", "robots");
                }
                robotsMeta.setAttribute("content", "noindex");
                if (!robotsMeta.parentNode) document.head.appendChild(robotsMeta);
            } else if (robotsMeta && robotsMeta.parentNode) {
                robotsMeta.remove();
            }
            setSocial("og:title", isHome ? "AltAmino — Explore & Connect" : metadata.title);
            setSocial("og:description", metadata.description);
            setSocial("og:url", metadata.canonical);
            document.title = metadata.title;
            if (descriptionMeta) descriptionMeta.setAttribute("content", metadata.description);
            if (canonicalLink) {
                canonicalLink.setAttribute("href", metadata.canonical);
                if (metadata.canonicalClass || isNotFound) {
                    canonicalLink.setAttribute("class", "canonical");
                    canonicalLink.removeAttribute("rel");
                } else {
                    canonicalLink.setAttribute("rel", "canonical");
                    canonicalLink.removeAttribute("class");
                }
            }
            if (themeColorMeta) themeColorMeta.setAttribute("content", metadata.themeColor);
            if (tileColorMeta) {
                if (metadata.tileColor) {
                    tileColorMeta.setAttribute("content", metadata.tileColor);
                    if (!tileColorMeta.parentNode) document.head.appendChild(tileColorMeta);
                } else if (tileColorMeta.parentNode) {
                    tileColorMeta.remove();
                }
            }
        }
    };
}());