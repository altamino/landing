(function() {
    "use strict";

    window.AltTeamPages = window.AltTeamPages || {};

    var htmlTemplate = [
        '<div class="container" id="need-focusing">',
        '    <div class="row">',
        '      <div class="col focused-in-center background-1 header legal-header">',
        '        <div class="header-bg" data-parallax></div>',
        '        <div id="altamino-banner">',
        '          <h1>Child Safety Standards</h1>',
        '          <a class="button" href="/">&larr; Back to home</a>',
        '        </div>',
        '      </div>',
        '    </div>',
        '    <main class="legal-content">',
        '      <p class="legal-meta">AltAmino Team &middot; Last updated: November 17, 2026</p>',
        '      <p class="legal-intro">Our rules against child sexual abuse and exploitation, and how to report concerns.</p>',
        '      <nav class="legal-nav" aria-label="Policy pages">',
        '        <a href="/privacy">Privacy Policy</a>',
        '        <a href="/tos">Terms of Service</a>',
        '        <a href="/child-safety" aria-current="page">Child Safety Standards</a>',
        '      </nav>',
        '      <section class="legal-section" id="section-1" aria-labelledby="heading-1"><h2 id="heading-1">Our published standards</h2>',
        '          <p>The <strong>AltAmino Team</strong>, responsible for <strong>AltAmino (Altamino)</strong>, expressly prohibits <strong>Child Sexual Abuse and Exploitation (CSAE)</strong> and <strong>Child Sexual Abuse Material (CSAM)</strong>.</p><p>It is forbidden to create, upload, solicit, store, distribute, promote or facilitate material or behavior involving the sexual abuse or exploitation of children through our services.</p>',
        '      </section>',
        '      <section class="legal-section" id="section-2" aria-labelledby="heading-2"><h2 id="heading-2">Prohibited content and behavior</h2>',
        '          <ul><li>Creating, sharing, storing, requesting, linking to or distributing CSAM.</li><li>Grooming, sexual solicitation, coercion, sextortion or exploitation of minors.</li><li>Sexualized or exploitative imagery involving minors, including manipulated material.</li><li>Trafficking, threats, blackmail or coordination of abuse.</li><li>Using accounts, communities or chats to enable or encourage child exploitation.</li><li>Attempting to evade child safety enforcement.</li></ul>',
        '      </section>',
        '      <section class="legal-section" id="section-3" aria-labelledby="heading-3"><h2 id="heading-3">Reporting child safety concerns</h2>',
        '          <p>If you find suspected CSAE or CSAM, use the <strong>in-app report or feedback mechanism</strong> to report the account, content or behavior. You may also reach the safety team through <a href="https://support.altamino.top">the support portal</a> or by emailing <a href="mailto:legal@support.altamino.top?subject=AltAmino%20Child%20Safety%20Report">legal@support.altamino.top</a>.</p><p>Include the account identifier, link and a brief description where possible. <strong>Do not download, copy, forward or redistribute suspected CSAM.</strong> If a child is in immediate danger, contact local emergency services or law enforcement.</p>',
        '      </section>',
        '      <section class="legal-section" id="section-4" aria-labelledby="heading-4"><h2 id="heading-4">Review and enforcement</h2>',
        '          <p>Reports of suspected child sexual exploitation are serious safety matters. Where abuse is identified, action may include removing prohibited content, restricting or banning accounts, and taking other necessary steps to protect users and address the violation.</p><p>Confirmed CSAM must be addressed promptly after actual knowledge, in accordance with applicable law and our published standards.</p>',
        '      </section>',
        '      <section class="legal-section" id="section-5" aria-labelledby="heading-5"><h2 id="heading-5">Compliance with child safety laws</h2>',
        '          <p>AltAmino commits to complying with applicable child safety laws. Where required, confirmed CSAM is reported to the <strong>National Center for Missing &amp; Exploited Children (NCMEC)</strong> or an appropriate regional or national authority.</p><p>We respond to valid legal requests from competent authorities in accordance with applicable law.</p>',
        '      </section>',
        '      <section class="legal-section" id="section-6" aria-labelledby="heading-6"><h2 id="heading-6">Designated point of contact</h2>',
        '          <p><strong>Responsible team:</strong> AltAmino Team<br><strong>Child safety email:</strong> <a href="mailto:legal@support.altamino.top?subject=Child%20Safety">legal@support.altamino.top</a><br><strong>Support portal:</strong> <a href="https://support.altamino.top">support.altamino.top</a></p><p>This contact is designated for child safety reports and notices, including notifications from Google Play regarding potentially harmful content.</p>',
        '      </section>',
        '      <footer class="legal-footer">',
        '        <p>Questions? <a href="mailto:legal@support.altamino.top">legal@support.altamino.top</a></p>',
        '        <p><a href="/privacy">Privacy</a><a href="/tos">Terms</a><a href="/child-safety">Child safety</a><a href="https://support.altamino.top">Support</a></p>',
        '      </footer>',
        '    </main>',
        '  </div>'
    ].join("\n");

    window.AltTeamPages["child-safety"] = {
        view: function() {
            return window.m.trust(htmlTemplate);
        }
    };
}());