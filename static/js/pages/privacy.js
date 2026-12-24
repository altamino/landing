(function() {
    "use strict";

    window.AltTeamPages = window.AltTeamPages || {};

    var htmlTemplate = [
        '<div class="container" id="need-focusing">',
        '    <div class="row">',
        '      <div class="col focused-in-center background-1 header legal-header">',
        '        <div class="header-bg" data-parallax></div>',
        '        <div id="altamino-banner">',
        '          <h1>Privacy Policy</h1>',
        '          <a class="button" href="/">&larr; Back to home</a>',
        '        </div>',
        '      </div>',
        '    </div>',
        '    <main class="legal-content">',
        '      <p class="legal-meta">AltAmino Team &middot; Last updated: November 17, 2026</p>',
        '      <p class="legal-intro">How AltAmino handles information and how to contact us about your data.</p>',
        '      <nav class="legal-nav" aria-label="Policy pages">',
        '        <a href="/privacy" aria-current="page">Privacy Policy</a>',
        '        <a href="/tos">Terms of Service</a>',
        '        <a href="/child-safety">Child Safety Standards</a>',
        '      </nav>',
        '      <section class="legal-section" id="section-1" aria-labelledby="heading-1"><h2 id="heading-1">Who we are</h2>',
        '          <p>This Privacy Policy applies to <strong>AltAmino (also written Altamino)</strong>, its related websites and services, which are operated by the <strong>AltAmino Team</strong>.</p><p>To ask privacy-related questions, request help with personal information, or contact the team, use <a href="mailto:legal@support.altamino.top">legal@support.altamino.top</a> or <a href="https://support.altamino.top">our support portal</a>.</p>',
        '      </section>',
        '      <section class="legal-section" id="section-2" aria-labelledby="heading-2"><h2 id="heading-2">Information we handle</h2>',
        '          <h3>Information you provide</h3><ul><li><strong>Account information:</strong> your username, authentication information, and the details you add to your profile.</li><li><strong>Content and communications:</strong> posts, chat messages, uploaded photos, videos, media and other user-created content.</li><li><strong>Support and safety reports:</strong> the information included when you contact us, request assistance, or report a violation.</li></ul><h3>Technical information and permissions</h3><ul><li>Network and device information, which may include IP address, device information, app version and connection or error diagnostics used to operate and protect the service.</li><li>When a feature or integrated software component uses device permissions, information associated with those permissions may be accessed, including <strong>contacts, approximate location or precise location</strong>, depending on the app version, feature and device settings. Accessing data locally and sending it off the device are different operations; actual collection must reflect the specific app and SDK behavior.</li></ul>',
        '      </section>',
        '      <section class="legal-section" id="section-3" aria-labelledby="heading-3"><h2 id="heading-3">Why information is used</h2>',
        '          <p>Depending on the information and feature involved, we process information to:</p><ul><li>Create accounts, authenticate sessions and provide profiles and communities.</li><li>Send, receive, display and store messages and user-generated content.</li><li>Keep the service functioning, diagnose technical problems and respond to abuse or security incidents.</li><li>Respond to support messages, enforce applicable rules and protect users.</li></ul><p>We do not use the existence of an Android permission alone as proof that specific information is transmitted or retained. The data practices of third-party SDKs are also relevant to our disclosures.</p>',
        '      </section>',
        '      <section class="legal-section" id="section-4" aria-labelledby="heading-4"><h2 id="heading-4">When information is shared</h2>',
        '          <p>Content you post publicly can be seen by other users. Messages or files you send can be viewed by their intended recipients, and recipients may retain content they receive.</p><p>To operate the platform, technical hosting, storage, connectivity or related providers may process information on our behalf. We may also disclose information when required by law, lawful process or to respond to serious safety incidents. We do not represent these disclosures as an exhaustive list of any SDKs used by every app version.</p>',
        '      </section>',
        '      <section class="legal-section" id="section-5" aria-labelledby="heading-5"><h2 id="heading-5">Retention and account deletion</h2>',
        '          <p>Account information and user content may be retained while needed to provide the service. Some records may be retained for legitimate safety, operational or legal reasons, including applicable backup and legal retention requirements.</p><p>To request deletion of your account and associated personal information, contact <a href="mailto:legal@support.altamino.top?subject=AltAmino%20Account%20Deletion">legal@support.altamino.top</a> with the subject <strong>Account Deletion</strong> or use <a href="https://support.altamino.top">the support portal</a>. Include your account username or another identifier, but <strong>never send your password</strong>. We may need to verify that you control the account.</p><p>We process deletion requests under applicable law, including removing associated user data when required, subject to lawful exceptions.</p>',
        '      </section>',
        '      <section class="legal-section" id="section-6" aria-labelledby="heading-6"><h2 id="heading-6">Your choices and requests</h2>',
        '          <p>You can decide what profile details or content you share and whom you communicate with. Device settings allow you to manage permissions such as location and contact access. Where the app provides them, you can use account and content controls to update or delete information.</p><p>You may contact us to request assistance with accessing, correcting or deleting personal information, subject to applicable law.</p>',
        '      </section>',
        '      <section class="legal-section" id="section-7" aria-labelledby="heading-7"><h2 id="heading-7">Children and user safety</h2>',
        '          <p>AltAmino prohibits the sexual abuse and exploitation of children. Read our <a href="/child-safety">Child Safety Standards</a> for rules, reporting information and the designated child safety contact. Use the service only in accordance with applicable law and any age limits communicated through the app.</p>',
        '      </section>',
        '      <section class="legal-section" id="section-8" aria-labelledby="heading-8"><h2 id="heading-8">Security, updates and contact</h2>',
        '          <p>We use safeguards appropriate to providing an online communication service and may update them as risks evolve. No internet service can guarantee complete security.</p><p>This policy may be updated when features, vendors, legal requirements or data handling practices change. The last-updated date at the top reflects the published revision.</p><p>Contact: <a href="mailto:legal@support.altamino.top">legal@support.altamino.top</a>.</p>',
        '      </section>',
        '      <footer class="legal-footer">',
        '        <p>Questions? <a href="mailto:legal@support.altamino.top">legal@support.altamino.top</a></p>',
        '        <p><a href="/privacy">Privacy</a><a href="/tos">Terms</a><a href="/child-safety">Child safety</a><a href="https://support.altamino.top">Support</a></p>',
        '      </footer>',
        '    </main>',
        '  </div>'
    ].join("\n");

    window.AltTeamPages["privacy"] = {
        view: function() {
            return window.m.trust(htmlTemplate);
        }
    };
}());