(function() {
    "use strict";

    window.AltTeamApp = window.AltTeamApp || {};


    window.AltTeamApp.ReleaseTracker = {
        state: {
            version: "Loading release...",
            date: "2026",
            apkDownload: "#",
            ipaDownload: "#"
        },

        async fetch(pageVnode) {
            var owner = "alx0rr";
            var repo = "AltTeam-App";

            try {
                var data = await window.m.request({
                    method: "GET",
                    url: "https://api.github.com/repos/" + owner + "/" + repo + "/releases/latest"
                });
                if (pageVnode && pageVnode.state && !pageVnode.state.active) return;

                var releaseDate = new Date(data.published_at);
                var formattedDate = String(releaseDate.getDate()).padStart(2, "0") + "." + String(releaseDate.getMonth() + 1).padStart(2, "0") + "." + releaseDate.getFullYear();

                this.state.version = data.name || data.tag_name;
                this.state.date = formattedDate;

                data.assets.forEach(function(asset) {
                    var name = asset.name.toLowerCase();
                    var url = asset.browser_download_url;

                    if (name.includes(".apk")) {
                        this.state.apkDownload = url;
                    } else if (name.includes(".ipa")) {
                        this.state.ipaDownload = url;
                    }
                }.bind(this));

                this.applyToDOM();
                if (window.m && typeof window.m.redraw === "function") {
                    window.m.redraw();
                }
            } catch (error) {
                if (pageVnode && pageVnode.state && !pageVnode.state.active) return;
                console.error("Error loading GitHub releases:", error);
                this.state.version = "Error loading";
                this.applyToDOM();
                if (window.m && typeof window.m.redraw === "function") {
                    window.m.redraw();
                }
            }
        },

        applyToDOM: function() {
            document.querySelectorAll(".gh-version").forEach(function(element) {
                element.textContent = window.AltTeamApp.ReleaseTracker.state.version;
            });
            document.querySelectorAll(".gh-date").forEach(function(element) {
                element.textContent = window.AltTeamApp.ReleaseTracker.state.date;
            });

            var setHref = function(id, url) {
                var el = document.getElementById(id);
                if (el) el.href = url;
            };

            setHref("apk-download", this.state.apkDownload);
            setHref("ipa-download", this.state.ipaDownload);
        }
    };



    window.AltTeamApp.AltAminoReleaseTracker = {
        async fetch(pageVnode) {
            try {
                var data = await window.m.request({
                    method: "GET",
                    url: "https://raw.githubusercontent.com/altamino/apps/refs/heads/main/info.json"
                });
                if (pageVnode && pageVnode.state && !pageVnode.state.active) return;

                var androidProd = data.Android && data.Android.prod ? data.Android.prod : null;
                var iosProd = data.iOS && data.iOS.prod ? data.iOS.prod : null;

                if (androidProd) {
                    document.querySelectorAll(".altamino-android-version").forEach(function(el) {
                        el.textContent = androidProd.v;
                    });
                    document.querySelectorAll(".altamino-apk-download").forEach(function(el) {
                        el.href = androidProd.url;
                    });
                }

                if (iosProd) {
                    document.querySelectorAll(".altamino-ios-version").forEach(function(el) {
                        el.textContent = iosProd.v;
                    });
                    document.querySelectorAll(".altamino-ipa-download").forEach(function(el) {
                        el.href = iosProd.url;
                    });
                }

                if (window.m && typeof window.m.redraw === "function") {
                    window.m.redraw();
                }
            } catch (error) {
                if (pageVnode && pageVnode.state && !pageVnode.state.active) return;
                console.error("Error loading AltAmino info.json:", error);
            }
        }
    };
}());