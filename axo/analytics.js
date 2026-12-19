// Google Analytics on the whole site (ArchLingmo and Axo), only after the visitor says yes: before
// that nothing is loaded from Google and no cookie is written. Without an ID
// the site measures nothing and shows no notice.
(function () {
  var ID = "G-D0NTNE7KSD"; // from Analytics > Admin > Data streams
  if (!/^G-[A-Z0-9]+$/.test(ID) || ["archlingmo.github.io", "axomsn.dev2learn.com"].indexOf(location.hostname) < 0) return;

  var KEY = "axo-analytics";
  var here = document.currentScript.src;
  // Read when the question is drawn: the home page picks its language later
  function text() {
    return document.documentElement.lang.indexOf("pt") === 0
      ? { say: "Podemos usar cookies do Google Analytics para contar as visitas a este site? É opcional, e tudo funciona igual sem eles.",
          terms: "Como funciona", href: "termos.html#analytics", yes: "Aceitar", no: "Recusar" }
      : { say: "May we use Google Analytics cookies to count visits to this site? It's optional, and everything works the same without them.",
          terms: "How it works", href: "terms.html#analytics", yes: "Accept", no: "Decline" };
  }

  function saved() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function save(v) { try { localStorage.setItem(KEY, v); } catch (e) { /* asks again next time */ } }

  // The posts live after the # (#/blog/<slug>), which Analytics ignores
  function post() { return /^#\/blog/.test(location.hash) ? location.hash.slice(2) : ""; }
  function address() { return location.origin + location.pathname + post() + location.search; }

  var on = false;
  function gtag() { window.dataLayer.push(arguments); }
  function start() {
    window["ga-disable-" + ID] = false;
    if (on) return;
    on = true;
    window.dataLayer = window.dataLayer || [];
    gtag("consent", "default", { analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
    gtag("js", new Date());
    gtag("config", ID, { allow_google_signals: false, allow_ad_personalization_signals: false, cookie_expires: 180 * 86400, page_location: address() });
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + ID;
    document.head.appendChild(s);
  }
  function stop() {
    window["ga-disable-" + ID] = true;
    document.cookie.split(";").forEach(function (c) {
      var name = c.split("=")[0].trim();
      if (name.indexOf("_ga") === 0) {
        document.cookie = name + "=; path=/; max-age=0";
        // Google picks the widest domain the browser takes: clear them all
        for (var d = location.hostname; d; d = d.split(".").slice(1).join("."))
          document.cookie = name + "=; path=/; domain=" + d + "; max-age=0";
      }
    });
  }

  var box;
  function ask() {
    if (box) return;
    var t = text();
    box = document.createElement("section");
    box.className = "consent";
    box.setAttribute("aria-label", "Cookies");
    var p = document.createElement("p"), a = document.createElement("a"), acts = document.createElement("div");
    p.textContent = t.say + " ";
    a.href = new URL(t.href, here).href;
    a.textContent = t.terms;
    p.appendChild(a);
    [["no", stop], ["yes", start]].forEach(function (o) {
      var b = document.createElement("button");
      b.type = "button";
      b.textContent = t[o[0]];
      b.addEventListener("click", function () {
        var was = on;
        save(o[0]);
        o[1]();
        box.remove();
        box = null;
        // Google's script holds events for a few seconds before sending them:
        // a fresh page drops them, and comes back without the script
        if (was && o[0] === "no") location.reload();
      });
      acts.appendChild(b);
    });
    box.appendChild(p);
    box.appendChild(acts);
    document.body.appendChild(box);
  }

  // Changing your mind is as easy as answering: a link in the footer
  var nav = document.querySelector("footer nav");
  if (nav) {
    var again = document.createElement("button");
    again.type = "button";
    again.className = "aslink";
    again.textContent = "Cookies";
    again.addEventListener("click", ask);
    nav.appendChild(again);
  }

  new MutationObserver(function () {
    if (box) { box.remove(); box = null; ask(); }
  }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });

  window.addEventListener("hashchange", function () {
    if (on && post()) gtag("event", "page_view", { page_location: address() });
  });

  document.addEventListener("click", function (e) {
    if (!on || window["ga-disable-" + ID]) return;
    var l = e.target.closest && e.target.closest("a[href]");
    if (!l) return;
    if (/\.apk$/.test(l.href)) gtag("event", "download_android", { transport_type: "beacon" });
    else if (/^download-button/.test(l.id) || /\.iso$/.test(l.href)) gtag("event", "download_iso", { transport_type: "beacon" });
    else if (l.getAttribute("href") === "#linux") gtag("event", "linux_instructions");
  });

  if (saved() === "yes") start();
  else if (saved() !== "no") ask();
})();
