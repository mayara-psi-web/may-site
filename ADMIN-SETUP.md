# Painel de edição (/admin) — ativação na Netlify

O site tem um painel em **`/admin`** onde a Mayara edita textos e imagens sem mexer no código.
Usa o **Decap CMS** (sucessor do Netlify CMS), com login **por e-mail** (Netlify Identity + Git
Gateway) — sem precisar de conta no GitHub. (O site do estúdio usa o Sveltia CMS com login por
GitHub; o Sveltia descontinuou o Git Gateway, por isso aqui o motor é o Decap.)

Como funciona: a Mayara edita no `/admin` → o painel grava no arquivo `content/site.json` do
repositório (via **Git Gateway**) → a Netlify refaz o deploy sozinha → o site mostra o novo conteúdo.
Se o `site.json` sumir ou falhar, o site volta ao texto fixo do código (não quebra).

## Ativar (uma vez, no painel da Netlify da Mayara)

1. **Identity**: *Site configuration → Identity → Enable Identity*.
2. **Registro só por convite**: em *Identity → Registration*, deixe **Invite only**.
3. **Git Gateway**: em *Identity → Services → Git Gateway → Enable*. (Liga o painel ao GitHub sem a Mayara ter conta no GitHub.)
4. **Convidar a Mayara**: *Identity → Invite users* → e-mail dela. Ela recebe um link, define a senha e pronto.
   - Para você testar antes, convide também o seu e-mail.
5. Acessar o painel em **`https://mayarapsicopedagoga.com.br/admin`** (ou a URL `.netlify.app`).

## Depois de ativar
- Teste: entrar no `/admin`, mudar um texto, salvar, e ver o deploy novo no ar em 1–2 minutos.
- As imagens enviadas pelo painel vão para `img/uploads/` e são convertidas para WebP (máx. 2 MB).

## Observações
- O `/admin` é **noindex** e fica atrás do login — não aparece no Google.
- A CSP do site é estrita; o `/admin` tem uma CSP própria (mais permissiva) no `_headers`, porque o
  painel carrega o script do CMS por CDN. O site em si continua sem depender de CDN.
- Campo vazio no painel faz o site usar o texto padrão que está no código.
