# build/ — fontes para regenerar os assets do site

Estes arquivos geram o CSS e as fontes que o site serve. Não são publicados
(o deploy serve só o site estático), mas ficam aqui para dar para refazer.

## Regenerar o CSS do Tailwind (css/styles.css)
Precisa de Node. Rode a partir da pasta do site:

    npx tailwindcss@3.4.17 -c build/tailwind.config.js -i build/input.css -o css/styles.css --minify

`tailwind.config.js` reproduz o tema da marca v3 (cores, Fraunces/Atkinson,
cantos, escala tipográfica). O `content` dentro dele aponta para o index.html e
o js/site.js — se criar telas novas, inclua-as ali para as classes entrarem.

## Regerar as fontes auto-hospedadas (css/fonts/ + css/fonts.css)
    node build/baixar-fontes.mjs <caminho-da-pasta-css>

Baixa Fraunces e Atkinson Hyperlegible Next (latin + latin-ext) do Google Fonts
(licença OFL) e escreve o @font-face local.

## Recortar fotos em 4:5 (precisa do pacote sharp)
`recortar.mjs` tem caminhos absolutos da máquina do Alex (banco de imagens e
pasta img/). Ajuste os caminhos e as fotos de origem antes de rodar:

    npm i sharp && node build/recortar.mjs

Observação: estes dois scripts (.mjs) foram escritos com caminhos da máquina de
origem; trate-os como referência e ajuste os caminhos ao rodar em outro lugar.
