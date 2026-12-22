# Site da Mayara Leandra — código (landing page)

Landing estática, uma página, responsiva (mobile e desktop no mesmo arquivo).
Entrega 5 do briefing. Veio do design em `01-design/site/` (versões mobile e
desktop geradas no Stitch) e foi unificada aqui em código.

## Estrutura
- `index.html` — a página inteira (cabeçalho, hero, Para quem é, Como funciona,
  Sobre, Perguntas, Contato e rodapé). Responsiva: no celular o menu vira
  hambúrguer; o layout empilha em uma coluna.
- `obrigado.html` — página de agradecimento, para onde o formulário vai depois
  de enviado (Netlify Forms).
- `img/` — fotos. Hoje só o `_LEIA.txt`; falta `mayara-retrato.jpg` (a foto real).
- `_headers` — cabeçalhos de segurança da Netlify.
- `netlify.toml` — configuração de deploy (site estático, sem build).

## Marca e conteúdo
- Marca v3: creme/sálvia/caramelo, modo claro, Fraunces nos títulos + Atkinson
  Hyperlegible no corpo. Logo é a folha de duas metades (SVG inline).
- Textos: os mesmos do design, ainda em revisão pela Mayara — ver
  `01-design/site/landing-texto-para-revisar_v1.md`.
- Ética ABPp: sem promessa de resultado, sem depoimento/foto de paciente, sem
  preço, "graduanda em Fonoaudiologia" (nunca "fonoaudióloga"). Manter.

## Contatos
- WhatsApp: `https://wa.me/5521974820081` (botões do cabeçalho, contato e menu).
- Instagram: `https://instagram.com/mayara_psicopedagoga.rj` (rodapé).

## Formulário de contato (Netlify Forms)
- Está preparado para o Netlify Forms: funciona sozinho assim que o site for
  publicado na Netlify, sem backend. As mensagens aparecem em Netlify > Forms.
- Antes de publicar: em Netlify > Forms > Notifications, apontar o e-mail que
  recebe as mensagens (confirmar com a Mayara qual e-mail).
- Fora da Netlify (abrindo o arquivo direto no navegador, ou em outro host) o
  envio não funciona — nesse caso usar o botão do WhatsApp.
- Tem honeypot (`bot-field`) contra spam simples.

## A fazer antes de publicar
1. ~~Foto real da Mayara~~ — FEITO: `img/mayara-retrato.jpg` (hero) e
   `img/mayara-sobre.jpg` (Sobre), recortadas do banco. Ver `img/_LEIA.txt`.
2. Texto revisado pela Mayara aplicado no index.
3. E-mail de notificação do formulário definido na Netlify.
4. Domínio definido e apontado (a Mayara decide; DNS no registrador).
5. Revisão jurídica/ABPp do texto final.

## Endurecimento para produção (opcional, recomendado antes de escalar)
- Hoje o Tailwind e as fontes vêm por CDN (rápido para evoluir, mas depende do
  CDN em runtime e o Tailwind CDN mostra um aviso de "não use em produção" no
  console). Para produção: compilar o Tailwind num CSS próprio e auto-hospedar
  as fontes (Google Fonts), servindo tudo do próprio site.
- Com isso dá para ligar uma CSP enxuta no `_headers` (modelo comentado lá).

## Deploy (Netlify, conta da Mayara)
- Site estático: publicar esta pasta (`publish = "."`), sem build.
- Lembrete do estúdio: conferir os créditos da Netlify antes de qualquer deploy
  de produção e registrar no `Plano_Deploys_Netlify.md` da raiz. Prévias de
  branch não gastam crédito e servem para testar.
- Nada vai ao ar sem aprovação do Alex e da Mayara.
