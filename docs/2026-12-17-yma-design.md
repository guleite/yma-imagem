# YMA Imagem Estratégica — site de demonstração (design aprovado em 17/12/2026)

## Intenção
Pitch de layout para Yu Mie Ahn (consultora de imagem, YMA Imagem Estratégica). Precisa passar
sofisticação, alto valor e interação. Duas páginas: Home e Quem é. Estrutura e linguagem do
vonder.ai (e-commerce de óculos) adaptadas a consultoria, sem loja.

## Metas
- Seção de arquétipos: mesma pessoa "sem intenção" e vestida em 12 arquétipos (Sábio, Inocente,
  Explorador, Governante, Criador, Cuidador, Mago, Herói, Rebelde, Amante, Tolo, Pessoa Comum).
- Seção de análise de coloração interativa.
- Página Quem é com as 3 fotos P&B do post de @lucasfonsecafoto (crédito no rodapé da página).

## Não-metas / anti-metas
- Não é e-commerce. Sem preços.
- Nada de serifa gorda, título empilhado sobre foto, caixa de vidro fosco, popup skeuomórfico,
  recorte de foto em arco por hábito, hero ou popup de propostas anteriores.
- Arquétipos sem caricatura: o "antes" é roupa sem intenção, não ridícula.

## Abordagens consideradas
1. **Imagens geradas por IA (escolhida).** Cliente fictícia base (Soul 2) + 12 edições
   (Seedream 5.5, que preserva rosto/pose/fundo). Consistência real entre as 13 imagens.
2. Fotos de banco (Unsplash/Pexels): impossível ter a mesma pessoa em 13 roupas.
3. Ilustração vetorial: mais barata, mas perde o "alto valor" fotográfico.

## Como (decidido)
- Pasta `yma-imagem/`, HTML/CSS/JS puro, preview "yma" porta 5217.
- Fontes: Newsreader (serifa fina) + Zalando Sans. Paleta off-white / cinza-oliva / preto.
- Home: hero capa de revista (YMA gigante + Yu Mie recortada na frente) → manifesto que acende
  no scroll → roda dos 12 arquétipos (mostrador do vonder) com cortina antes/depois → coloração
  (capa que muda de cor com dobras preservadas + fichas Temperatura/Profundidade/Intensidade →
  estação em leque) → serviços → método (mapa de linhas) → foto cheia → acordeão → entregáveis →
  como funciona → rodapé escuro.
- Popup "Cartela": cada resposta prende uma amostra de tecido; termina em cartão-resumo → wa.me.
- Créditos Higgsfield aprovados: até 50.

## Deixado ao construtor
Textos inferidos (lista em NOTAS.md), número de WhatsApp placeholder, cidade não declarada.
