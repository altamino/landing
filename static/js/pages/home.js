(function () {
  "use strict";

  window.AltTeamPages = window.AltTeamPages || {};

  var htmlTemplate = [
    '<nav class="tabs is-full sticky-menu" id="need-focusing">',
    '    <a href="/discord">Discord</a>',
    '    <a href="/github">GitHub</a>',
    '    <a href="/boosty">Boosty</a>',
    '    <a href="/telegram">Telegram</a>',
    '</nav>',
    '<div class="stars-background" id="need-focusing">',
    '    <div id="stars"></div>',
    '    <div id="stars2"></div>',
    '    <div id="stars3"></div>',
    '</div>',
    '<div class="container" id="need-focusing">',
    '    <div class="row">',
    '        <div class="col focused-in-center background-1 header altamino-row">',
    '            <div id="altamino-banner">',
    '                <h1>AltAmino</h1>',
    '                <p>An alternative open-source server for Aminoapps</p>',
    '                <a class="button primary" href="/github">Check out code</a>',
    '                <a class="button" href="#mobile-clients">Mobile clients</a>',
    '                <a class="button" href="/altapp">Get AltTeam</a>',
    '            </div>',
    '        </div>',
    '    </div>',
    '    <div>',
    '        <div style="font-size:175%;">',
    '            <h2 class="text-centered cool-margin">What\'s the difference?</h2>',
    '        </div>',
    '        <div class="row">',
    '            <div class="col flex-columned">',
    '                <span class="iconify" data-icon="mdi:flash" data-height="96"></span>',
    '                <h3 class="text-centered">Fast as lightning</h3>',
    '                <p class="text-centered">We use the latest and fastest technologies to keep the server running as quick as possible.</p>',
    '            </div>',
    '            <div class="col flex-columned">',
    '                <span class="iconify" data-icon="mdi:cloud" data-height="96"></span>',
    '                <h3 class="text-centered">Open Source</h3>',
    '                <p class="text-centered">This project is open source, and everybody can improve our servers. You can <a href="/github">visit AltAmino organization</a> to see code.</p>',
    '            </div>',
    '            <div class="col flex-columned">',
    '                <span class="iconify" data-icon="mdi:note-edit" data-height="96"></span>',
    '                <h3 class="text-centered">Rewritten from zero</h3>',
    '                <p class="text-centered">We don\'t have the source code for Amino, so we write everything from scratch.</p>',
    '            </div>',
    '        </div>',
    '    </div>',
    '    <div>',
    '        <div style="font-size:175%;">',
    '            <h2 class="text-centered cool-margin">Mobile clients</h2>',
    '        </div>',
    '        <div class="row">',
    '            <div class="col focused-in-center">',
    '                <p>AltAmino is not in official app stores. See the full installation guide:</p>',
    '                <p><a class="button primary" href="/install">Installation guide &rarr;</a></p>',
    '            </div>',
    '        </div>',
    '    </div>',
    '    <p style="margin-top:12rem"></p>',
    '    <div class="row footer">',
    '        <div class="col focused-in-center">',
    '            <div class="row-columned">2024-present, AltAmino Team and contributors</div>',
    '        </div>',
    '    </div>',
    '</div>'
  ].join("\n");

  window.AltTeamPages["home"] = {
    view: function () {
      return window.m.trust(htmlTemplate);
    }
  };
}());
