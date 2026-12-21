(function () {
  var script = document.currentScript;
  var page = script.getAttribute("data-page");
  var here = script.getAttribute("data-here");
  var match = location.search.match(/[?&]lang=([A-Za-z-]+)/);
  if (!match && document.referrer.indexOf(location.origin + "/rounal-legal/") === 0) return;
  var wanted = (match ? match[1] : (navigator.language || "en")).toLowerCase();
  var code = wanted.indexOf("zh") === 0 ? "zh" : wanted.slice(0, 2);
  var known = ["tr", "en", "es", "pt", "fr", "de", "it", "zh"];
  if (known.indexOf(code) < 0) code = "en";
  if (code === here) return;
  var base = "/rounal-legal/";
  var root = {
    tr: { index: "?lang=tr", privacy: "gizlilik?lang=tr", terms: "kosullar?lang=tr", "delete-account": "hesap-silme?lang=tr" },
    en: { index: "en?lang=en", privacy: "privacy?lang=en", terms: "terms?lang=en", "delete-account": "delete-account?lang=en" }
  };
  var target = root[code] ? base + root[code][page] : base + code + "/" + (page === "index" ? "" : page);
  location.replace(target + location.hash);
})();
