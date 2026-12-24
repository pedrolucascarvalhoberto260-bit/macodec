// Reservas MacOdec — escolher pessoas/dia/hora e confirmar no WhatsApp
(function () {
  var NUMERO = '351900000000'; // trocar pelo WhatsApp real do restaurante
  var escolha = { pessoas: null, dia: null, hora: null };

  function ligar(grupo, chave) {
    document.querySelectorAll('[data-' + grupo + ']').forEach(function (b) {
      b.addEventListener('click', function () {
        document.querySelectorAll('[data-' + grupo + ']').forEach(function (x) {
          x.style.background = 'transparent';
          x.style.color = 'rgb(18,61,38)';
        });
        b.style.background = 'rgb(18,61,38)';
        b.style.color = 'rgb(233,242,120)';
        escolha[chave] = b.dataset[grupo];
        atualizar();
      });
    });
  }
  ligar('pessoas', 'pessoas');
  ligar('dia', 'dia');
  ligar('hora', 'hora');

  function atualizar() {
    var resumo = document.getElementById('resumo');
    var botao = document.getElementById('confirmar');
    if (escolha.pessoas && escolha.dia && escolha.hora) {
      resumo.textContent = 'Mesa para ' + escolha.pessoas + ' · ' + escolha.dia + ' às ' + escolha.hora;
      var msg = encodeURIComponent(
        'Olá! Quero reservar uma mesa para ' + escolha.pessoas + ' pessoas, ' +
        escolha.dia + ' às ' + escolha.hora + '.'
      );
      botao.href = 'https://wa.me/' + NUMERO + '?text=' + msg;
      botao.style.opacity = '1';
      botao.style.pointerEvents = 'auto';
    } else {
      resumo.textContent = 'Escolhe pessoas, dia e hora.';
      botao.style.opacity = '0.4';
      botao.style.pointerEvents = 'none';
    }
  }
  atualizar();
})();
