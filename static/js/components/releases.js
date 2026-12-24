(function() {
    "use strict";

    window.AltTeamApp = window.AltTeamApp || {};

    var clientPromise = null;
    var altTeamPromise = null;

    function fetchClient() {
        if (!clientPromise) {
            clientPromise = window.m.request({
                method: "GET",
                url: "https://raw.githubusercontent.com/altamino/apps/refs/heads/main/info.json"
            });
        }
        return clientPromise;
    }

    function fetchAltTeam() {
        if (!altTeamPromise) {
            altTeamPromise = window.m.request({
                method: "GET",
                url: "https://api.github.com/repos/alx0rr/AltTeam-App/releases/latest"
            });
        }
        return altTeamPromise;
    }

    window.AltTeamApp.Releases = {
        getClient: fetchClient,
        getAltTeam: fetchAltTeam
    };
}());