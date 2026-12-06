// Guides des chalets Gestion PA — comportements communs (aucune donnée envoyée nulle part).
(function () {
  var lang = document.documentElement.lang || "fr";

  // Bandeau pneus d'hiver : affiché automatiquement du 1er novembre au 30 avril.
  var m = new Date().getMonth(); // 0 = janvier
  var b = document.getElementById("bandeau-hiver");
  if (b && (m >= 10 || m <= 3)) b.classList.add("visible");

  // Recherche : filtre les sections et ouvre celles qui correspondent.
  var champ = document.getElementById("recherche");
  var secs = Array.prototype.slice.call(document.querySelectorAll("details.sec"));
  var aucun = document.getElementById("aucun");
  function norm(s) { return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); }
  if (champ) champ.addEventListener("input", function () {
    var q = norm(champ.value.trim()), n = 0;
    secs.forEach(function (d) {
      var ok = !q || norm(d.textContent).indexOf(q) !== -1;
      d.style.display = ok ? "" : "none";
      if (q) d.open = ok;
      if (ok) n++;
    });
    if (aucun) aucun.style.display = n ? "none" : "block";
  });

  // Ouvrir une section depuis la barre rapide ou un lien #ancre.
  function ouvrir(id) { var d = document.getElementById(id); if (d) { d.open = true; d.scrollIntoView({ behavior: "smooth", block: "start" }); } }
  document.querySelectorAll("[data-ouvrir]").forEach(function (el) {
    el.addEventListener("click", function (e) { e.preventDefault(); ouvrir(el.getAttribute("data-ouvrir")); });
  });
  if (location.hash) ouvrir(location.hash.slice(1));

  // Liste de départ : cases cochées gardées sur l'appareil du voyageur (localStorage).
  var liste = document.querySelector(".check");
  if (liste) {
    var cle = "guide-depart-" + (document.body.dataset.chalet || "") + "-" + lang;
    var etat = {};
    try { etat = JSON.parse(localStorage.getItem(cle) || "{}"); } catch (e) {}
    var boites = liste.querySelectorAll("input[type=checkbox]");
    var barre = document.querySelector(".progres div"), txt = document.getElementById("progres-txt");
    function maj() {
      var f = 0;
      boites.forEach(function (c, i) { c.parentNode.classList.toggle("fait", c.checked); if (c.checked) f++; etat[i] = c.checked; });
      if (barre) barre.style.width = (100 * f / boites.length) + "%";
      if (txt) txt.textContent = f + " / " + boites.length + (lang === "fr" ? (f === boites.length ? " — merci et bon retour!" : "") : (f === boites.length ? " — thank you, safe travels!" : ""));
      try { localStorage.setItem(cle, JSON.stringify(etat)); } catch (e) {}
    }
    boites.forEach(function (c, i) { c.checked = !!etat[i]; c.addEventListener("change", maj); });
    maj();
  }
})();
