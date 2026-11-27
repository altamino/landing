(function () {
  "use strict";

  var SPA_PATHS = new Set(["/", "/altapp", "/privacy", "/tos", "/child-safety"]);

  window.AltTeamApp = window.AltTeamApp || {};
  window.AltTeamApp.isSpaPath = function (pathname) {
    return SPA_PATHS.has(pathname);
  };
  window.AltTeamApp.navigate = function (path) {
    window.m.route.set(path);
  };

  window.AltTeamApp.interceptInternalLinks();
  window.m.route.prefix = "";
  window.m.route(document.body, "/", {
    "/": window.AltTeamApp.createPage("home"),
    "/altapp": window.AltTeamApp.createPage("altapp"),
    "/privacy": window.AltTeamApp.createPage("privacy"),
    "/tos": window.AltTeamApp.createPage("tos"),
    "/child-safety": window.AltTeamApp.createPage("child-safety"),
    "/:404...": window.AltTeamApp.createPage("not-found")
  });
}());
