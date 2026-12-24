// Motion MacOdec — cada camada do burger mexe com o mouse (parallax)
(function () {
  var img = document.querySelector('img[src="burger.png"]');
  if (img) {
    var caixa = document.createElement('div');
    caixa.style.cssText = 'position:relative;width:min(520px,90vw);margin:36px auto 0;aspect-ratio:1408/1760;';
    img.parentNode.insertBefore(caixa, img);
    img.remove();
    var camadas = [];
    for (var i = 0; i < 5; i++) {
      var c = document.createElement('img');
      c.src = 'camadas/camada-' + i + '.png';
      c.alt = i === 0 ? 'Burger MacOdec' : '';
      c.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;' +
        'filter:drop-shadow(0 24px 24px rgba(18,61,38,0.30));will-change:transform;';
      caixa.appendChild(c);
      camadas.push(c);
    }
    var mx = 0, my = 0, alvoX = 0, alvoY = 0;
    addEventListener('pointermove', function (e) {
      alvoX = (e.clientX / innerWidth) * 2 - 1;
      alvoY = (e.clientY / innerHeight) * 2 - 1;
    });
    (function animar(t) {
      requestAnimationFrame(animar);
      mx += (alvoX - mx) * 0.06;
      my += (alvoY - my) * 0.06;
      camadas.forEach(function (c, i) {
        var profundidade = (i - 2) * 9;              // topo e base mexem mais
        var flutuar = Math.sin((t || 0) / 900 + i * 0.55) * (3 + i * 1.6);
        var x = mx * profundidade;
        var y = my * profundidade * 0.55 + flutuar;
        c.style.transform = 'translate(' + x + 'px,' + y + 'px)';
      });
    })();
  }

  var estilo = document.createElement('style');
  estilo.textContent =
    '.revelar{opacity:0;transform:translateY(36px);transition:opacity .9s ease,transform .9s cubic-bezier(.22,1,.36,1)}' +
    '.revelar.visivel{opacity:1;transform:none}' +
    '@keyframes entrarHero{from{opacity:0;transform:translateY(44px)}to{opacity:1;transform:none}}' +
    '.hero>*{animation:entrarHero .9s cubic-bezier(.22,1,.36,1) both}';
  document.head.appendChild(estilo);

  var alvos = document.querySelectorAll('section, .prato');
  alvos.forEach(function (el) { el.classList.add('revelar'); });
  var obs = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('visivel'); obs.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  alvos.forEach(function (el) { obs.observe(el); });
})();
