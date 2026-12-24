(function() {
    "use strict";

    window.AltTeamApp = window.AltTeamApp || {};

    window.AltTeamApp.Scroll = {
        toTarget: function() {
            window.requestAnimationFrame(function() {
                var hash = window.location.hash;
                if (hash) {
                    var id;
                    try {
                        id = decodeURIComponent(hash.slice(1));
                    } catch (error) {
                        id = hash.slice(1);
                    }

                    var target = document.getElementById(id);
                    if (target) {
                        target.scrollIntoView();
                        return;
                    }
                }

                window.scrollTo(0, 0);
            });
        },

        scanIcons: function() {
            window.requestAnimationFrame(function() {
                if (window.Iconify && typeof window.Iconify.scan === "function") {
                    window.Iconify.scan();
                }
            });
        }
    };
}());