# YMA Imagem Estratégica: notas da demonstração

Site de demonstração de layout para a consultora de imagem Yu Mie Ahn. Duas páginas: `index.html` (home) e `quem-e.html`.
HTML, CSS e JS puros, sem build. Preview local: configuração `yma` do `.claude/launch.json`, porta 5217.
No ar em https://guleite.github.io/yma-imagem/ (repositório guleite/yma-imagem, GitHub Pages pela branch `main`). Continua com `noindex` de propósito: é demonstração.

## O que tem em cada seção da home

1. **Capa**: "YMA" gigante em Newsreader fina, a Yu Mie recortada na frente das letras, botão "Agendar diagnóstico".
2. **Manifesto**: as palavras acendem com a rolagem, com miniaturas no meio do texto (ideia tirada do vonder.ai).
3. **Arquétipos**: roda com os 12 arquétipos (o mostrador de 12 posições do vonder). A rolagem veste a cliente: antes, depois os 12 na ordem da roda. A linha sobre a foto compara com o "antes". Abaixo de 1100 px vira uma faixa de nomes.
4. **Coloração**: a capa cinza da foto troca de cor no canvas, preservando as dobras. Tecidos que valorizam e que pesam, e uma prévia das 12 estações (Profunda + Quente = Outono Profundo, a estação da cliente fictícia).
5. Serviços (abas Para você / Para empresas), mapa do método, frase sobre foto, "O que muda depois", "Para quem é", "O que você leva", "Como funciona", fechamento e rodapé.

Popup "Cartela": cada resposta prende uma amostra de tecido. No fim aparece um resumo e o envio pelo WhatsApp. Abre com `?contato` na URL.

## Para confirmar com a Yu Mie antes de publicar de verdade

- [ ] **WhatsApp**: preencher `YMA_WHATSAPP` em `assets/js/config.js` (só números, com 55 e DDD). Vazio, o wa.me abre sem destinatário.
- [ ] **Texto "A história"** e a frase entre aspas da página Quem é: escritos por nós, sem dados reais. Trocar pela história dela.
- [ ] Formação, certificações, cidade e se atende presencial em qual lugar (nada disso está no site ainda).
- [ ] Lista de serviços e formatos (presencial/online): inferida do mercado, não confirmada.
- [ ] "Um processo em quatro encontros": confirmar o número real de encontros.
- [ ] **Fotos da Yu Mie**: vieram do post do fotógrafo Lucas Fonseca (@lucasfonsecafoto) no Instagram. Pedir autorização e os arquivos originais em alta. O crédito já está no rodapé e na Quem é.
- [ ] Logo: hoje "YMA" é escrito em Newsreader. Se ela tiver logo, substituir no topo e na capa.
- [ ] Instagram: o link aponta para @yma.imagemestrategica.

## Imagens geradas por IA (cliente fictícia)

- A cliente dos arquétipos e da coloração **não é uma pessoa real**: gerada no Higgsfield (Soul 2 para a base, Seedream 5.5 para as 12 roupas e o retrato com capa). O site avisa isso na seção e no rodapé.
- Versão 2 (17/12): refeita com cara de modelo fotográfica, no estilo de catálogo de moda (fundo bege de estúdio, luz quente lateral, poses de modelo), a pedido, com base num reel de referência de arquétipos. Base atual: job f2f91234 (Soul 2); brutos em `_fontes/hf2/`. A versão 1 ficou em `_fontes/hf/`.
- Gasto: cerca de 23 créditos na versão 1 e 17 na versão 2, uns 40 no total (limite aprovado: 50).
- Máscara da capa para o canvas: Adobe (seleção por partes do corpo), em `assets/img/cor/mascara.png`.
- Arquivos brutos em `_fontes/` (fica fora do git).

## Antes de ir ao ar

- Tirar `noindex` das duas páginas e trocar o `robots.txt` (hoje bloqueia tudo).
- Aberto via `file://`, o canvas da coloração não lê os pixels e a capa só ganha um reflexo de cor. Pelo servidor funciona completo.
