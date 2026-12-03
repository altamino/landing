(function () {
  "use strict";

  window.AltTeamApp = window.AltTeamApp || {};

  var routeMetadata = {
    home: {
      title: "AltAmino - Alternative server for Aminoapps",
      description: "AltAmino is alternative server for Amino app that was closed in December 2025. This project exist as attempt to allow users to explore app, feel the vibe, find friends and etc. Open source!",
      canonical: "https://altamino.top",
      canonicalClass: false,
      themeColor: "#ffffff",
      tileColor: "#fce5fd"
    },
    altapp: {
      title: "AltTeam - Creator & Volunteer Tools for AltAmino",
      description: "AltTeam is the official utility app for community editors, volunteers, and developers within the AltAmino ecosystem. Manage communities, submit reports, and help us build.",
      canonical: "https://altamino.top/team",
      canonicalClass: true,
      themeColor: "#ffffff",
      tileColor: "#fce5fd"
    },
    privacy: {
      title: "Privacy Policy / AltAmino",
      description: "How AltAmino handles information and how to contact us about your data.",
      canonical: "https://altamino.top/privacy",
      canonicalClass: false,
      themeColor: "#000000",
      tileColor: null
    },
    tos: {
      title: "Terms of Service / AltAmino",
      description: "Rules for using AltAmino and participating in its communities.",
      canonical: "https://altamino.top/tos",
      canonicalClass: false,
      themeColor: "#000000",
      tileColor: null
    },
    "child-safety": {
      title: "Child Safety Standards / AltAmino",
      description: "Our rules against child sexual abuse and exploitation, and how to report concerns.",
      canonical: "https://altamino.top/child-safety",
      canonicalClass: false,
      themeColor: "#000000",
      tileColor: null
    },
    "not-found": {
      title: "404 Not Found / AltAmino - Alternative server for Aminoapps",
      description: "AltAmino is alternative server for Amino app that was closed in December 2025. This project exist as attempt to allow users to explore app, feel the vibe, find friends and etc. Open source!",
      canonical: "https://altamino.top",
      canonicalClass: false,
      themeColor: "#ffffff",
      tileColor: "#fce5fd"
    }
  };

  var descriptionMeta = document.querySelector('meta[name="description"]');
  var canonicalLink = document.getElementById("canonical-link");
  var themeColorMeta = document.querySelector('meta[name="theme-color"]');
  var tileColorMeta = document.querySelector('meta[name="msapplication-TileColor"]');

  window.AltTeamApp.Metadata = {
    update: function (pageName) {
      var metadata = routeMetadata[pageName];
      if (!metadata) return;

      document.title = metadata.title;
      if (descriptionMeta) descriptionMeta.setAttribute("content", metadata.description);
      if (canonicalLink) {
        canonicalLink.setAttribute("href", metadata.canonical);
        if (metadata.canonicalClass) {
          canonicalLink.setAttribute("class", "canonical");
          canonicalLink.removeAttribute("rel");
        } else {
          canonicalLink.setAttribute("rel", "canonical");
          canonicalLink.removeAttribute("class");
        }
      }
      if (themeColorMeta) themeColorMeta.setAttribute("content", metadata.themeColor);
      if (tileColorMeta) {
        if (metadata.tileColor) {
          tileColorMeta.setAttribute("content", metadata.tileColor);
          if (!tileColorMeta.parentNode) document.head.appendChild(tileColorMeta);
        } else if (tileColorMeta.parentNode) {
          tileColorMeta.remove();
        }
      }
    }
  };
}());
