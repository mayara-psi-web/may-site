// Interações da landing: menu mobile e acordeão das perguntas.
// Usa delegação de evento para sobreviver à reconstrução das perguntas feita pelo conteudo.js.
// Também redireciona os tokens do Netlify Identity (convite/recuperação) para o painel /admin.
(function () {
  // Netlify Identity: o e-mail de convite/recuperação abre a home com um token no #.
  // Levamos esse token para /admin, onde o painel conclui o login/senha.
  var h = window.location.hash;
  if (h && /(invite_token|recovery_token|confirmation_token|email_change_token)=/.test(h)) {
    window.location.replace('/admin/' + h);
    return;
  }

  document.addEventListener('click', function (e) {
    var menu = document.getElementById('mobile-menu');
    var toggle = e.target.closest ? e.target.closest('#menu-toggle') : null;

    // Abre/fecha o menu mobile
    if (toggle && menu) {
      var escondido = menu.classList.toggle('hidden');
      toggle.setAttribute('aria-expanded', String(!escondido));
      return;
    }

    // Clique num link do menu mobile fecha o menu (sem impedir a navegação)
    if (menu && e.target.closest && e.target.closest('#mobile-menu .menu-link')) {
      menu.classList.add('hidden');
      var t = document.getElementById('menu-toggle');
      if (t) t.setAttribute('aria-expanded', 'false');
    }

    // Acordeão das perguntas
    var trigger = e.target.closest ? e.target.closest('.faq-trigger') : null;
    if (trigger) {
      var aberto = trigger.getAttribute('aria-expanded') === 'true';
      var content = trigger.nextElementSibling;
      var icon = trigger.querySelector('.faq-icon');
      trigger.setAttribute('aria-expanded', String(!aberto));
      if (content) content.classList.toggle('hidden', aberto);
      if (icon) icon.classList.toggle('rotate-180', !aberto);
    }
  });
})();
