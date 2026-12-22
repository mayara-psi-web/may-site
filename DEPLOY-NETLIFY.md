# Pôr a landing no ar — Netlify da Mayara

O site já é um repositório git com o primeiro commit feito. Faltam dois passos
que só você/a Mayara podem fazer (precisam do login da conta dela). Abaixo, o
caminho curto.

> Importante: a landing fica na **conta da Mayara** (como o painel), não na do
> estúdio. Deploy de produção gasta ~15 créditos; prévia de branch/PR é grátis.
> Se o painel estiver na mesma conta Netlify, os dois dividem os créditos —
> conferir o saldo antes de publicar. Ver `Plano_Deploys_Netlify.md` na raiz.

## 1. Enviar o repositório ao GitHub da Mayara
Sugestão de nome: **`site-mayara`** na org `mayara-psi-web`, repositório **privado**.

1. Criar o repo vazio em https://github.com/organizations/mayara-psi-web/repositories/new
   (privado, sem README/licença — o repo já tem conteúdo).
2. Na pasta do site (`02-codigo/site`), apontar o remoto e enviar:

   ```
   git remote add origin https://github.com/mayara-psi-web/site-mayara.git
   git push -u origin main
   ```

   (Se preferir o GitHub Desktop: "Add Local Repository" apontando para
   `02-codigo/site`, depois "Publish repository" na org mayara-psi-web, privado.)

## 2. Criar o site na Netlify da Mayara (importar do Git)
Logada na conta da Mayara:

1. **Add new site → Import an existing project → GitHub** e autorizar a org
   `mayara-psi-web`.
2. Escolher o repo **`site-mayara`**, branch **`main`**.
3. Build: **deixar o comando de build vazio**; **Publish directory = `/`** (a raiz
   do repo já é o site). O `netlify.toml` do repo já diz isso.
4. **Deploy**. Sai uma URL `*.netlify.app` para revisar.

> Dica de prévia sem publicar em produção: dá para subir primeiro numa branch
> (ex.: `previa`) e usar a Deploy Preview — não gasta crédito — e só levar para a
> `main` quando a Mayara aprovar. (No painel as prévias estão desligadas; aqui,
> neste site novo, elas vêm ligadas por padrão.)

## 3. Ligar o e-mail do formulário (Netlify Forms)
O formulário é detectado automaticamente no primeiro deploy.

1. Aba **Forms** do site → deve aparecer o formulário **contato**.
2. **Forms → Form notifications → Add notification → Email notification** e
   apontar o e-mail que a Mayara quer que receba as mensagens.
3. Testar enviando uma mensagem pelo site; ela cai em Forms e no e-mail, e o
   visitante vai para a página `obrigado.html`.

## 4. Domínio (quando decidirem)
**Domain settings → Add a domain** e seguir o apontamento de DNS no registrador.
Enquanto não houver domínio, a URL `*.netlify.app` já serve para revisar.

## Antes de divulgar
Pendências do projeto que não dependem do deploy: texto revisado pela Mayara,
revisão jurídica/ABPp do texto final. Nada vai ao ar sem o ok do Alex e da Mayara.
