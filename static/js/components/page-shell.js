(function () {
  "use strict";

  window.AltTeamApp = window.AltTeamApp || {};

  window.AltTeamApp.createPage = function (pageName) {
    return {
      oncreate: function (vnode) {
        vnode.state.active = true;
        window.AltTeamApp.Metadata.update(pageName);
        window.AltTeamApp.Scroll.toTarget();
        window.AltTeamApp.Scroll.scanIcons();

        if (pageName === "altapp") {
          window.AltTeamApp.ReleaseTracker.fetch(vnode);
        } else if (pageName === "home") {
          if (window.AltTeamApp.AltAminoReleaseTracker) {
            window.AltTeamApp.AltAminoReleaseTracker.fetch(vnode);
          }
        } else if (pageName === "install") {
          if (window.AltTeamApp.AltAminoReleaseTracker) {
            window.AltTeamApp.AltAminoReleaseTracker.fetch(vnode);
          }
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
        var pageComp = window.AltTeamPages[pageName];
        if (!pageComp) {
          console.error("Missing page component:", pageName);
          return window.m("div", "Page not found");
        }
        return window.m(pageComp);
      }
    };
  };
}());
