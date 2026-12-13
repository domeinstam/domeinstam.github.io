// Toont dezelfde portretfoto en uitsnede als domeinstam.nl (in te stellen via domeinstam.nl/admin).
// De foto blijft onzichtbaar tot de gegevens binnen zijn, zodat er geen oude foto verschijnt.
(function () {
  var img = document.getElementById('portret');
  var shown = false;

  function show() {
    if (shown) return;
    shown = true;
    img.style.opacity = 1;
  }

  img.style.transition = 'opacity .3s';
  img.style.opacity = 0;
  setTimeout(show, 2000);

  fetch('https://domeinstam.nl/portret.json', { cache: 'no-cache' })
    .then(function (response) { return response.json(); })
    .then(function (data) {
      if (data.x !== undefined && data.y !== undefined) {
        img.style.objectPosition = data.x + '% ' + data.y + '%';
      }
      if (data.foto && img.src !== data.foto) {
        img.onload = show;
        img.onerror = function () {
          img.onerror = null;
          img.src = '/img/rens.jpg';
          show();
        };
        img.src = data.foto;
      } else {
        show();
      }
    })
    .catch(show);
})();
