(function () {
  var script = document.currentScript;
  var page = script.getAttribute("data-page");
  var match = location.search.match(/[?&]lang=([A-Za-z-]+)/);
  if (!match && document.referrer.indexOf(location.origin + "/rounal-legal/") === 0) return;
  var wanted = (match ? match[1] : (navigator.language || "en")).toLowerCase();
  var code = wanted.indexOf("zh") === 0 ? "zh" : wanted.slice(0, 2);
  var known = ["en", "tr", "es", "pt", "fr", "de", "it", "zh"];
  if (known.indexOf(code) < 0 || code === "en") return;
  location.replace("/rounal-legal/" + code + "/" + (page === "index" ? "" : page) + location.hash);
})();
