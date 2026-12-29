/* Dal 29/12/2026 il sito 3D è quello ufficiale su travelpodcasting.it/vicopisano/: questo indirizzo di prova
   rimanda subito alla stessa pagina lì. In locale lo script non fa nulla. */
(function () {
  if (location.hostname !== "balestripietro-commits.github.io") return;
  var prefix = "/vicopisano-3d/";
  var path = location.pathname.indexOf(prefix) === 0 ? location.pathname.slice(prefix.length) : "";
  location.replace("https://travelpodcasting.it/vicopisano/" + path + location.search + location.hash);
})();
