(function () {
  "use strict";

  window.AltTeamApp = window.AltTeamApp || {};

  window.AltTeamApp.loadLatestRelease = async function (pageVnode) {
    var owner = "alx0rr";
    var repo = "AltTeam-App";

    try {
      var response = await fetch("https://api.github.com/repos/" + owner + "/" + repo + "/releases/latest");
      if (!response.ok) throw new Error("Network error");
      var data = await response.json();
      if (!pageVnode.state.active) return;

      var releaseDate = new Date(data.published_at);
      var formattedDate = String(releaseDate.getDate()).padStart(2, "0") + "." + String(releaseDate.getMonth() + 1).padStart(2, "0") + "." + releaseDate.getFullYear();

      document.querySelectorAll(".gh-version").forEach(function (element) {
        element.textContent = data.name || data.tag_name;
      });
      document.querySelectorAll(".gh-date").forEach(function (element) {
        element.textContent = formattedDate;
      });

      data.assets.forEach(function (asset) {
        var name = asset.name.toLowerCase();
        var url = asset.browser_download_url;

        if (name.includes("app-release") && name.includes(".apk")) {
          document.getElementById("apk-universal").href = url;
        } else if (name.includes("arm64") && name.includes(".apk")) {
          document.getElementById("apk-arm64").href = url;
        } else if ((name.includes("v7a") || name.includes("armeabi")) && name.includes(".apk")) {
          document.getElementById("apk-v7a").href = url;
        } else if ((name.includes("x86") || name.includes("desktop")) && name.includes(".apk")) {
          document.getElementById("apk-x86").href = url;
        } else if (name.includes(".ipa")) {
          document.getElementById("ipa-download").href = url;

          var trollStoreLink = "apple-magnifier://install?url=" + encodeURIComponent(url);
          document.getElementById("ts-direct").href = trollStoreLink;
          document.getElementById("ts-button").href = trollStoreLink;
        }
      });
    } catch (error) {
      if (!pageVnode.state.active) return;
      console.error("Error loading GitHub releases:", error);
      document.querySelectorAll(".gh-version").forEach(function (element) {
        element.textContent = "Error loading";
      });
    }
  };
}());
