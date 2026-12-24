(function() {
    "use strict";

    window.AltTeamPages = window.AltTeamPages || {};
    window.AltTeamApp = window.AltTeamApp || {};

    window.AltTeamApp.install = window.AltTeamApp.install || {};

    window.AltTeamApp.install.showPlatform = function(tabId) {
        document.querySelectorAll(".platform-tab").forEach(function(el) {
            el.classList.remove("active");
        });
        document.querySelectorAll(".platform-tabs a").forEach(function(el) {
            el.classList.remove("active");
        });
        var tab = document.getElementById(tabId);
        if (tab) tab.classList.add("active");
        var link = document.querySelector('.platform-tabs a[data-tab="' + tabId + '"]');
        if (link) link.classList.add("active");
        return false;
    };

    window.AltTeamApp.install.showIosMethod = function(tabId) {
        document.querySelectorAll(".ios-method-tab").forEach(function(el) {
            el.classList.remove("active");
        });
        document.querySelectorAll(".ios-tabs a").forEach(function(el) {
            el.classList.remove("active");
        });
        var tab = document.getElementById(tabId);
        if (tab) tab.classList.add("active");
        var link = document.querySelector('.ios-tabs a[data-tab="' + tabId + '"]');
        if (link) link.classList.add("active");
        return false;
    };

    var iosMethods = [{
            id: "tab-ios-trollstore",
            title: "TrollStore (recommended)",
            subtitle: "iOS 14.0 &ndash; 16.6.1, 16.7 RC (20H18), 17.0 &bull; no computer",
            intro: "Easiest method if your device is supported. No re-signing every 7 days, no computer needed, and the app never gets revoked.",
            howToInstallTool: "Install <a href=\"https://trollstore.net\">TrollStore</a> (or TrollStore2) following its official instructions.",
            steps: [
                "<strong>1.</strong> Install TrollStore using the link above.",
                "<strong>2.</strong> Download the latest IPA: <a href=\"#\" class=\"altamino-ipa-download\">this IPA.</a> (AltAmino) and <a href=\"#\" class=\"ipa-download\">AltTeam IPA.</a>",
                "<strong>3.</strong> Open the IPA in the <strong>Files</strong> app, tap Share &rarr; <strong>TrollStore &rarr; Install</strong>.",
                "<strong>4.</strong> Open AltAmino and log in."
            ]
        },
        {
            id: "tab-ios-sidestore",
            title: "SideStore",
            subtitle: "iOS 15.0+ &bull; free Apple ID &bull; re-sign every 7 days",
            intro: "SideStore signs apps directly on your iPhone or iPad without a computer. Free, but requires re-signing every 7 days.",
            howToInstallTool: "Install <a href=\"https://docs.sidestore.io/docs/installation/install\">SideStore</a> following its official instructions.",
            steps: [
                "<strong>1.</strong> Install SideStore using the link above.",
                "<strong>2.</strong> Open SideStore and sign in with your Apple ID.",
                "<strong>3.</strong> Add the AltAmino source: <a href=\"/repo/altstore\" class=\"button\">altamino.top/repo/altstore</a> (Sources &rarr; +).",
                "<strong>4.</strong> Find AltAmino and tap <strong>Install</strong>.",
                "<strong>5.</strong> Before the 7-day signature expires, refresh/re-sign AltAmino (enable auto-renewal in SideStore settings).",
                "<strong>6.</strong> Open AltAmino and log in."
            ]
        },
        {
            id: "tab-ios-altstore",
            title: "AltStore Classic",
            subtitle: "iOS 15.0+ &bull; free Apple ID &bull; computer",
            intro: "AltStore Classic runs on your computer (Windows/macOS) and signs apps over USB or Wi-Fi. Free, requires re-signing every 7 days.",
            howToInstallTool: "Install <a href=\"https://altstore.io\">AltStore Classic</a> on your computer.",
            steps: [
                "<strong>1.</strong> Install AltStore Classic on your computer using the link above.",
                "<strong>2.</strong> Connect your iPhone/iPad via USB and trust the computer on the device.",
                "<strong>3.</strong> Open AltStore on your device and sign in with your Apple ID.",
                "<strong>4.</strong> Add the AltAmino source: <a href=\"/repo/altstore\" class=\"button\">altamino.top/repo/altstore</a> (My Apps &rarr; +).",
                "<strong>5.</strong> Find AltAmino and tap <strong>Install</strong>.",
                "<strong>6.</strong> Re-sign every 7 days by opening AltStore and refreshing the app.",
                "<strong>7.</strong> Open AltAmino and log in."
            ]
        },
        {
            id: "tab-ios-scarlet",
            title: "Scarlet",
            subtitle: "iOS 15.0+ &bull; Scarlet subscription",
            intro: "Scarlet is an on-device signing service. Simpler setup than AltStore on some devices, but requires a Scarlet subscription.",
            howToInstallTool: "Install <a href=\"https://usescarlet.com\">Scarlet</a>.",
            steps: [
                "<strong>1.</strong> Install Scarlet using the link above.",
                "<strong>2.</strong> Add source: <a href=\"/repo/scarlet\">altamino.top/repo/scarlet</a>",
                "<strong>3.</strong> Install AltAmino from the Scarlet source.",
                "<strong>4.</strong> Renew the signature when Scarlet prompts you."
            ]
        },
        {
            id: "tab-ios-sideloadly",
            title: "Sideloadly",
            subtitle: "iOS 14.0+ &bull; computer &bull; USB cable",
            intro: "Use a PC or Mac to sign and install the IPA over USB. Best when no on-device store is available.",
            howToInstallTool: "Install <a href=\"https://sideloadly.io\">Sideloadly</a> for Windows or macOS.",
            steps: [
                "<strong>1.</strong> Install Sideloadly on your computer using the link above.",
                "<strong>2.</strong> Connect your iPhone/iPad via USB and tap &ldquo;Trust&rdquo; on the device.",
                "<strong>3.</strong> Open Sideloadly and sign in with your Apple ID (if two-factor authentication is on, generate an <strong>app-specific password</strong> at appleid.apple.com and use it instead of your main password).",
                "<strong>4.</strong> Download the IPA: <a href=\"#\" class=\"altamino-ipa-download\">this IPA.</a>",
                "<strong>5.</strong> Drag the IPA into Sideloadly and click <strong>Start</strong>.",
                "<strong>6.</strong> In <strong>Settings &rarr; General &rarr; VPN &amp; Device Management</strong>, trust the developer profile.",
                "<strong>7.</strong> Re-sign every 7 days with a free Apple ID, or once a year with a paid Apple Developer account.",
                "<strong>8.</strong> Open AltAmino and log in."
            ]
        },
        {
            id: "tab-ios-p12",
            title: "Your own P12 certificate",
            subtitle: "iOS 14.0+ &bull; Apple Developer account",
            intro: "If you have an Apple Developer account, you can sign the IPA yourself with your own certificate. No re-signing limits while your membership is active.",
            howToInstallTool: "Requires an Apple Developer account.",
            steps: [
                "<strong>1.</strong> Get your UDID at <a href=\"https://udid.tech/\">udid.tech</a> and register the device in your Apple Developer account.",
                "<strong>2.</strong> Create a provisioning profile for your device on the Apple Developer portal.",
                "<strong>3.</strong> Download the IPA: <a href=\"#\" class=\"altamino-ipa-download\">this IPA.</a>",
                "<strong>4.</strong> Sign the IPA with your P12 certificate and provisioning profile using <a href=\"https://signer.apptesters.org/\">signer.apptesters.org</a>, Xcode, or Sideloadly.",
                "<strong>5.</strong> Install the signed IPA on your device."
            ]
        }
    ];

    var iosTabsHtml = "";
    var iosContentHtml = "";
    iosMethods.forEach(function(m, i) {
        var active = i === 0 ? " active" : "";
        iosTabsHtml += '<a href="#" class="tab-link' + active + '" data-tab="' + m.id + '" onclick="return window.AltTeamApp.install.showIosMethod(\'' + m.id + '\')">' + m.title + "</a>";
        var stepsHtml = "";
        m.steps.forEach(function(s) {
            stepsHtml += "<li>" + s + "</li>";
        });
        iosContentHtml += '<section class="ios-method-tab' + active + '" id="' + m.id + '">' +
            '<p><span class="tag is-small">' + m.subtitle + "</span></p>" +
            "<p>" + m.intro + "</p>" +
            "<p><strong>How to install the tool:</strong> " + m.howToInstallTool + "</p>" +
            "<ul>" + stepsHtml + "</ul>" +
            "</section>";
    });

    var htmlTemplate = [
        '<div class="stars-background" id="need-focusing">',
        '    <div id="stars"></div>',
        '    <div id="stars2"></div>',
        '    <div id="stars3"></div>',
        '</div>',
        '<div class="container" id="need-focusing">',
        '    <div class="row">',
        '      <div class="col focused-in-center background-1 header legal-header">',
        '        <div class="header-bg" data-parallax></div>',
        '        <div id="altamino-banner">',
        '          <h1>Install AltAmino</h1>',
        '          <p class="legal-intro">Installation instructions for Android, iOS and iPadOS.</p>',
        '          <a class="button" href="/">&larr; Back to home</a>',
        '        </div>',
        '      </div>',
        '    </div>',
        '    <main class="legal-content">',
        '      <p class="legal-meta">AltAmino Team &middot; Last updated: December 19, 2026</p>',
        '      <p class="legal-intro">AltAmino is not distributed through official app stores, so it must be installed manually. Choose your platform:</p>',

        '      <div class="row" style="margin: 1rem 0 2rem;">',
        '        <div class="col-6">',
        '          <h3>AltAmino</h3>',
        '          <p><span class="tag is-small altamino-android-version">Loading...</span></p>',
        '          <div class="button-stack">',
        '            <div style="width:100%;">',
        '              <a href="https://play.google.com/store/apps/details?id=com.altamino.amino.master" class="button primary" style="width:100%;">Get on Google Play</a>',
        '            </div>',
        '            <div style="width:100%;">',
        '              <a href="#" class="button outline primary altamino-ipa-download" style="width:100%;">Download IPA</a>',
        '            </div>',
        '          </div>',
        '        </div>',
        '        <div class="col-6">',
        '          <h3>AltTeam</h3>',
        '          <p><span class="tag is-small gh-version">Loading release...</span></p>',
        '          <div class="button-stack">',
        '            <div style="width:100%;">',
        '              <a href="#" id="apk-download" class="button primary" style="width:100%;">Download APK</a>',
        '            </div>',
        '            <div style="width:100%;">',
        '              <a href="#" id="ipa-download" class="button outline primary ipa-download" style="width:100%;">Download IPA</a>',
        '            </div>',
        '          </div>',
        '        </div>',
        '      </div>',

        '      <div class="platform-tabs tabs is-full" style="margin: 0 0 2rem;">',
        '        <a href="#" class="active" data-tab="tab-android" onclick="return window.AltTeamApp.install.showPlatform(\'tab-android\')">Android</a>',
        '        <a href="#" data-tab="tab-ios" onclick="return window.AltTeamApp.install.showPlatform(\'tab-ios\')">iOS / iPadOS</a>',
        '      </div>',

        '      <section class="platform-tab active" id="tab-android">',
        '        <h2>Android</h2>',
        '        <p>AltAmino for Android is distributed as an APK file.</p>',
        '        <p><span class="tag is-small">Android 7.0+</span></p>',
        '        <h3 style="margin-top:1.5rem;">How to install the APK</h3>',
        '        <ol>',
        '          <li>Download the APK file using the &ldquo;Download APK&rdquo; button above.</li>',
        '          <li>Enable installation from unknown sources: <strong>Settings &rarr; Apps &rarr; Special app access &rarr; Install unknown apps</strong> for your browser or file manager.</li>',
        '          <li>Open the downloaded APK and tap <strong>Install</strong>.</li>',
        '          <li>Open AltAmino and log in.</li>',
        '        </ol>',
        '        <p><strong>Updates:</strong> download the newer APK and install it over the existing one &mdash; your data will be kept.</p>',
        '        <div>',
        '          <div style="width:100%;">',
        '            <a href="#" class="button outline" style="width:100%;">Download APK</a>',
        '          </div>',
        '        </div>',
        '      </section>',

        '      <section class="platform-tab" id="tab-ios">',
        '        <h2>iOS / iPadOS</h2>',
        '        <p>AltAmino is not in the App Store, so it must be installed manually. Choose a method below.</p>',
        '        <p><span class="tag is-small">iOS 14.0+</span></p>',

        '        <div class="ios-tabs tabs" style="margin: 1.5rem 0 1rem; overflow-x: auto; white-space: nowrap; -webkit-overflow-scrolling: touch;">',
        iosTabsHtml,
        '        </div>',

        iosContentHtml,

        '        <div style="margin-top:2rem; padding:1rem; background:rgba(255,255,255,.05); border-radius:.5rem;">',
        '          <strong>Which method should I use?</strong><br>',
        '          Use <strong>TrollStore</strong> if your iOS version is supported &mdash; it is the most convenient. Otherwise, pick <strong>SideStore</strong> or <strong>AltStore Classic</strong> for free signing, <strong>Scarlet</strong> for simplicity, or <strong>Sideloadly</strong> if you have a computer.',
        '        </div>',
        '      </section>',

        '      <footer class="legal-footer">',
        '        <p>Questions? <a href="mailto:legal@support.altamino.top">legal@support.altamino.top</a> or <a href="https://support.altamino.top">support portal</a>.</p>',
        '        <p><a href="/">Home</a> <a href="/install">Install</a> <span>|</span> <a href="https://github.com/altamino">GitHub</a> <a href="https://t.me/altamino">Telegram</a> <a href="/discord">Discord</a> <a href="https://boosty.to/altamino">Boosty</a> <a href="https://reddit.com/r/altamino">Reddit</a>',
        '      </footer>',
        '    </main>',
        '  </div>'
    ].join("\n");

    window.AltTeamPages["install"] = {
        view: function() {
            return window.m.trust(htmlTemplate);
        }
    };
}());