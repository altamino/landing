(function () {
  "use strict";

  window.AltTeamApp = window.AltTeamApp || {};

  // Tracker for AltTeam-App (altapp page) using Mithril m.request
  window.AltTeamApp.ReleaseTracker = {
    state: {
      version: "Loading release...",
      date: "2026",
      apkUniversal: "#",
      apkArm64: "#",
      apkV7a: "#",
      apkX86: "#",
      ipaDownload: "#",
      trollStoreLink: "#"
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

        data.assets.forEach(function (asset) {
          var name = asset.name.toLowerCase();
          var url = asset.browser_download_url;

          if (name.includes("app-release") && name.includes(".apk")) {
            this.state.apkUniversal = url;
          } else if (name.includes("arm64") && name.includes(".apk")) {
            this.state.apkArm64 = url;
          } else if ((name.includes("v7a") || name.includes("armeabi")) && name.includes(".apk")) {
            this.state.apkV7a = url;
          } else if ((name.includes("x86") || name.includes("desktop")) && name.includes(".apk")) {
            this.state.apkX86 = url;
          } else if (name.includes(".ipa")) {
            this.state.ipaDownload = url;
            var trollStoreLink = "apple-magnifier://install?url=" + encodeURIComponent(url);
            this.state.trollStoreLink = trollStoreLink;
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

    applyToDOM: function () {
      document.querySelectorAll(".gh-version").forEach(function (element) {
        element.textContent = window.AltTeamApp.ReleaseTracker.state.version;
      });
      document.querySelectorAll(".gh-date").forEach(function (element) {
        element.textContent = window.AltTeamApp.ReleaseTracker.state.date;
      });

      var setHref = function (id, url) {
        var el = document.getElementById(id);
        if (el) el.href = url;
      };

      setHref("apk-universal", this.state.apkUniversal);
      setHref("apk-arm64", this.state.apkArm64);
      setHref("apk-v7a", this.state.apkV7a);
      setHref("apk-x86", this.state.apkX86);
      setHref("ipa-download", this.state.ipaDownload);
      setHref("ts-direct", this.state.trollStoreLink);
      setHref("ts-button", this.state.trollStoreLink);
    }
  };

  // Tracker for AltAmino app (home page) using info.json via Mithril m.request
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
          document.querySelectorAll(".altamino-android-version").forEach(function (el) {
            el.textContent = androidProd.v;
          });
          document.querySelectorAll(".altamino-apk-download").forEach(function (el) {
            el.href = androidProd.url;
          });
        }

        if (iosProd) {
          document.querySelectorAll(".altamino-ios-version").forEach(function (el) {
            el.textContent = iosProd.v;
          });
          document.querySelectorAll(".altamino-ipa-download").forEach(function (el) {
            el.href = iosProd.url;
          });
          var trollStoreUrl = "apple-magnifier://install?url=" + encodeURIComponent(iosProd.url);
          document.querySelectorAll(".altamino-ts-direct").forEach(function (el) {
            el.href = trollStoreUrl;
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
