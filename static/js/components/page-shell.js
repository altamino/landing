(function () {
  "use strict";

  window.AltTeamApp = window.AltTeamApp || {};

  window.AltTeamApp.createPage = function (pageName) {
    return {
      oncreate: function (vnode) {
        vnode.state.active = true;
        window.AltTeamApp.updateMetadata(pageName);
        window.AltTeamApp.scrollToCurrentTarget();
        window.AltTeamApp.scanIcons();

        if (pageName === "altapp") {
          window.AltTeamApp.loadLatestRelease(vnode);
        } else if (pageName === "not-found") {
          vnode.state.redirectTimer = window.setTimeout(function () {
            if (vnode.state.active) window.AltTeamApp.navigate("/");
          }, 5000);
        }
      },
      onremove: function (vnode) {
        vnode.state.active = false;
        if (vnode.state.redirectTimer) window.clearTimeout(vnode.state.redirectTimer);
      },
      view: function () {
        var template = window.AltTeamPages[pageName];
        if (!template) {
          console.error("Missing page template:", pageName);
          return window.m("div", "Page not found");
        }
        return window.m.trust(template);
      }
    };
  };
}());
