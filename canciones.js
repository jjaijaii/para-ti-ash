/* =====================================================================
   LA CANCIÓN DE HOY ♡  —  una canción de Spotify para cada día

   Agrega UNA LÍNEA por canción, dentro del recuadro de abajo:

       fecha | título | artista | enlace de Spotify

   - fecha:   21/12/2026   (día/mes/año, hora de Costa Rica)
   - enlace:  en Spotify toca la canción → ⋯ → Compartir → Copiar enlace.
              Debe verse así: https://open.spotify.com/track/....
   - AGREGAR una canción:  escribe una línea nueva.
   - CAMBIAR una canción:  edita su línea (o escribe otra con la misma fecha).
   - ELIMINAR una canción: borra su línea, o ponle # al inicio.
   - Las líneas que empiezan con # se ignoran.
   - Puedes dejar programados muchos días de una vez.
   - Para ver otro día, agrega ?dia=2026-12-25 al final del enlace de la página.
   ===================================================================== */

var LISTA = `

# 20/12/2026 | MALASNOTICIAS. | Alvaro Diaz | https://open.spotify.com/track/7giI2ndmt3L5QiMB8v3McO?si=Rtr-GxIwSP-ics301hupTg&utm_source=copy-link
# 21/12/2026 | Nombre de la canción | Artista | https://open.spotify.com/track/XXXXXXXXXXXXXXXXXXXXXX
# 22/12/2026 | Otra canción | Otro artista | https://open.spotify.com/track/XXXXXXXXXXXXXXXXXXXXXX

`;

/* ---- No necesitas tocar nada de aquí para abajo ---- */
window.CANCIONES = {};
LISTA.split('\n').forEach(function (linea) {
  linea = linea.trim();
  if (!linea || linea.charAt(0) === '#') return;
  var p = linea.split(linea.indexOf('|') > -1 ? '|' : ';').map(function (x) { return x.trim(); });
  var f = p[0], m = /^(\d{1,2})[\/.\-](\d{1,2})[\/.\-](\d{4})$/.exec(f);
  if (m) f = m[3] + '-' + m[2] + '-' + m[1];
  window.CANCIONES[f] = { titulo: p[1] || '', artista: p[2] || '', spotify: p[3] || '' };
});
