// Aplica o conteúdo editável (content/site.json, editado pelo painel /admin) na página.
// Melhoria progressiva: se o arquivo faltar ou falhar, o conteúdo fixo do HTML permanece.
(function () {
  function get(obj, path) {
    return path.split('.').reduce(function (o, k) { return (o == null ? undefined : o[k]); }, obj);
  }

  fetch('/content/site.json', { cache: 'no-cache' })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (data) {
      if (!data) return;

      // Textos simples: <tag data-cms="caminho.no.json">
      document.querySelectorAll('[data-cms]').forEach(function (el) {
        var v = get(data, el.getAttribute('data-cms'));
        if (v != null && v !== '') el.textContent = v;
      });

      // Imagens: <img data-cms-src="caminho">
      document.querySelectorAll('[data-cms-src]').forEach(function (el) {
        var v = get(data, el.getAttribute('data-cms-src'));
        if (v) el.setAttribute('src', v);
      });

      // WhatsApp: todos os links marcados com data-cms-wa
      if (data.whatsapp) {
        var num = String(data.whatsapp).replace(/\D/g, '');
        if (num) {
          var href = 'https://wa.me/' + num;
          document.querySelectorAll('[data-cms-wa]').forEach(function (a) { a.setAttribute('href', href); });
        }
      }

      // Instagram: link do rodapé (href + texto @handle)
      if (data.instagram) {
        var handle = String(data.instagram).replace(/^@/, '').replace(/^https?:\/\/(www\.)?instagram\.com\//i, '').replace(/\/$/, '');
        if (handle) {
          document.querySelectorAll('[data-cms-ig]').forEach(function (a) {
            a.setAttribute('href', 'https://instagram.com/' + handle);
            a.textContent = '@' + handle;
          });
        }
      }

      // Credenciais (lista variável): #cms-credenciais
      var credBox = document.getElementById('cms-credenciais');
      var creds = get(data, 'sobre.credenciais');
      if (credBox && Array.isArray(creds) && creds.length) {
        credBox.innerHTML = '';
        creds.forEach(function (txt) {
          if (!txt) return;
          var li = document.createElement('li');
          li.className = 'flex items-start gap-3';
          var dot = document.createElement('span');
          dot.setAttribute('aria-hidden', 'true');
          dot.className = 'w-2 h-2 rounded-full bg-tertiary mt-2.5 shrink-0';
          var span = document.createElement('span');
          span.className = 'font-body-md text-body-md text-on-surface';
          span.textContent = txt;
          li.appendChild(dot);
          li.appendChild(span);
          credBox.appendChild(li);
        });
      }

      // Perguntas frequentes (lista variável): #faq-accordion
      var faqBox = document.getElementById('faq-accordion');
      var faq = get(data, 'perguntas.itens');
      if (faqBox && Array.isArray(faq) && faq.length) {
        faqBox.innerHTML = '';
        faq.forEach(function (item, i) {
          if (!item || (!item.pergunta && !item.resposta)) return;
          var aberto = i === 0;
          var card = document.createElement('div');
          card.className = 'bg-surface-container-low border border-outline-variant rounded-xl overflow-hidden';

          var btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'faq-trigger w-full flex justify-between items-center p-6 text-left gap-4';
          btn.setAttribute('aria-expanded', aberto ? 'true' : 'false');
          var perg = document.createElement('span');
          perg.className = 'font-headline-sm text-headline-sm text-primary';
          perg.textContent = item.pergunta || '';
          btn.appendChild(perg);
          btn.insertAdjacentHTML('beforeend',
            '<svg class="faq-icon w-6 h-6 shrink-0 text-primary transition-transform duration-200' + (aberto ? ' rotate-180' : '') + '" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m6 9 6 6 6-6"></path></svg>');

          var content = document.createElement('div');
          content.className = 'faq-content px-6 pb-6' + (aberto ? '' : ' hidden');
          var p = document.createElement('p');
          p.className = 'font-body-md text-body-md text-on-surface-variant';
          p.textContent = item.resposta || '';
          content.appendChild(p);

          card.appendChild(btn);
          card.appendChild(content);
          faqBox.appendChild(card);
        });
      }
    })
    .catch(function () { /* mantém o conteúdo fixo do HTML */ });
})();
