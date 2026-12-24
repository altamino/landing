(function() {
    "use strict";

    var SPA_PATHS = new Set(["/", "/install", "/privacy", "/tos", "/child-safety"]);

    function normalizePath(path) {
        if (path.length > 1 && path.endsWith("/")) {
            return path.replace(/\/$/, "");
        }
        return path;
    }

    window.AltTeamApp = window.AltTeamApp || {};
    window.AltTeamApp.isSpaPath = function(pathname) {
        return SPA_PATHS.has(pathname);
    };
    window.AltTeamApp.navigate = function(path) {
        window.m.route.set(normalizePath(path));
    };
    window.AltTeamApp.normalizePath = normalizePath;

    window.AltTeamApp.Navigation.init();
    window.m.route.prefix = "";
    if (window.location.pathname.length > 1 && window.location.pathname.endsWith("/")) {
        window.history.replaceState({}, "", normalizePath(window.location.pathname) + window.location.search + window.location.hash);
    }
    window.m.route(document.body, "/", {
        "/": window.AltTeamApp.createPage("home"),
        "/install": window.AltTeamApp.createPage("install"),
        "/privacy": window.AltTeamApp.createPage("privacy"),
        "/tos": window.AltTeamApp.createPage("tos"),
        "/child-safety": window.AltTeamApp.createPage("child-safety"),
        "/:404...": window.AltTeamApp.createPage("not-found")
    });

    if (window.AltTeamApp.Parallax && typeof window.AltTeamApp.Parallax.init === "function") {
        window.AltTeamApp.Parallax.init();
    }
}());