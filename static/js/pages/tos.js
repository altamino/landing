(function() {
    "use strict";

    window.AltTeamPages = window.AltTeamPages || {};

    var htmlTemplate = [
        '<div class="container" id="need-focusing">',
        '    <div class="row">',
        '      <div class="col focused-in-center background-1 header legal-header">',
        '        <div class="header-bg" data-parallax></div>',
        '        <div id="altamino-banner">',
        '          <h1>Terms of Service</h1>',
        '          <a class="button" href="/">&larr; Back to home</a>',
        '        </div>',
        '      </div>',
        '    </div>',
        '    <main class="legal-content">',
        '      <p class="legal-meta">AltAmino Team &middot; Last updated: November 17, 2026</p>',
        '      <p class="legal-intro">Rules for using AltAmino and participating in its communities.</p>',
        '      <nav class="legal-nav" aria-label="Policy pages">',
        '        <a href="/privacy">Privacy Policy</a>',
        '        <a href="/tos" aria-current="page">Terms of Service</a>',
        '        <a href="/child-safety">Child Safety Standards</a>',
        '      </nav>',
        '      <section class="legal-section" id="section-1" aria-labelledby="heading-1"><h2 id="heading-1">About AltAmino</h2>',
        '          <p><strong>AltAmino (Altamino)</strong> is an alternative social and community platform provided by the <strong>AltAmino Team</strong>. Its services may offer user accounts, profiles, communities, chats, media sharing and related functionality.</p><p>These Terms cover the app and the related websites and services operated by the AltAmino Team.</p>',
        '      </section>',
        '      <section class="legal-section" id="section-2" aria-labelledby="heading-2"><h2 id="heading-2">Accounts and access</h2>',
        '          <ul><li>Use the service only when permitted by applicable law and any age requirements communicated in the app.</li><li>Keep access credentials confidential and do not impersonate other people.</li><li>Provide reasonably accurate account information where required for a feature.</li><li>Notify support if you think your account has been compromised.</li></ul>',
        '      </section>',
        '      <section class="legal-section" id="section-3" aria-labelledby="heading-3"><h2 id="heading-3">Community conduct</h2>',
        '          <p>AltAmino is a place for conversation and creativity, not abuse. Do not use the service for:</p><ul><li>Harassment, threats, stalking, discrimination or targeted hate.</li><li>Scams, fraud, impersonation, phishing, spam or malware.</li><li>Publishing another person\'s private information without authorization or lawful justification.</li><li>Violence, illegal activity or unlawful infringement of others\' intellectual property.</li><li><strong>Child Sexual Abuse and Exploitation (CSAE)</strong> or <strong>Child Sexual Abuse Material (CSAM)</strong>, including grooming or sexual coercion of minors.</li></ul><p>The <a href="/child-safety">Child Safety Standards</a> provide more detail about these strictly prohibited activities.</p>',
        '      </section>',
        '      <section class="legal-section" id="section-4" aria-labelledby="heading-4"><h2 id="heading-4">Your content</h2>',
        '          <p>You are responsible for the text, images, videos and other content you create or distribute through the service and must have permission to share it.</p><p>Posting publicly may make information available to other people. Messages delivered to recipients may remain accessible to them even if you later remove your own copy. Do not assume that deleting something from your device removes all copies elsewhere.</p>',
        '      </section>',
        '      <section class="legal-section" id="section-5" aria-labelledby="heading-5"><h2 id="heading-5">Reports and moderation</h2>',
        '          <p>Accounts or content that violate these Terms may be reviewed and subject to proportionate action, including warnings, content removal, restricted access or account suspension. Serious child safety concerns are treated under our <a href="/child-safety">Child Safety Standards</a>.</p><p>Use reporting tools available in the app or contact <a href="https://support.altamino.top">support.altamino.top</a> if you need to report abuse or other concerns.</p>',
        '      </section>',
        '      <section class="legal-section" id="section-6" aria-labelledby="heading-6"><h2 id="heading-6">Privacy and deleting accounts</h2>',
        '          <p>See our <a href="/privacy">Privacy Policy</a> for information about the types of data that may be processed and how to request changes or deletion.</p><p>You can request account deletion by contacting <a href="mailto:legal@support.altamino.top?subject=AltAmino%20Account%20Deletion">legal@support.altamino.top</a> or <a href="https://support.altamino.top">support</a>. Never include your password in an account deletion request.</p>',
        '      </section>',
        '      <section class="legal-section" id="section-7" aria-labelledby="heading-7"><h2 id="heading-7">Changes and availability</h2>',
        '          <p>AltAmino is an evolving project. Features may be modified, interrupted or discontinued. We aim for continuity but cannot guarantee that the service will always be available without interruption.</p><p>These Terms may change as services, policies or applicable laws develop. Updated terms will appear at this page with a revised publication date.</p>',
        '      </section>',
        '      <section class="legal-section" id="section-8" aria-labelledby="heading-8"><h2 id="heading-8">Contact</h2>',
        '          <p>For questions about these Terms or to contact the AltAmino Team, email <a href="mailto:legal@support.altamino.top">legal@support.altamino.top</a> or open <a href="https://support.altamino.top">the support portal</a>.</p>',
        '      </section>',
        '      <footer class="legal-footer">',
        '        <p>Questions? <a href="mailto:legal@support.altamino.top">legal@support.altamino.top</a></p>',
        '        <p><a href="/privacy">Privacy</a><a href="/tos">Terms</a><a href="/child-safety">Child safety</a><a href="https://support.altamino.top">Support</a></p>',
        '      </footer>',
        '    </main>',
        '  </div>'
    ].join("\n");

    window.AltTeamPages["tos"] = {
        view: function() {
            return window.m.trust(htmlTemplate);
        }
    };
}());