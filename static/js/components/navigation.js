(function() {
    "use strict";

    window.AltTeamApp = window.AltTeamApp || {};

    window.AltTeamApp.Navigation = {
        init: function() {
            document.addEventListener("click", function(event) {
                if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

                var target = event.target;
                if (!target || typeof target.closest !== "function") return;
                var link = target.closest("a[href]");
                if (!link || link.target || link.hasAttribute("download")) return;

                var href;
                try {
                    href = new URL(link.href, window.location.href);
                } catch (error) {
                    return;
                }

                if (href.origin !== window.location.origin) return;
                var path = window.AltTeamApp.normalizePath ? window.AltTeamApp.normalizePath(href.pathname) : href.pathname;
                if (!window.AltTeamApp.isSpaPath(path)) return;
                if (path === window.location.pathname) return;

                event.preventDefault();
                window.AltTeamApp.navigate(path + href.search + href.hash);
            });
        }
    };
}());