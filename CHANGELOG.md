# CHANGELOG

Formato baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/).

## [0.20.0] - 2026-12-22

### Segurança
- A política de segurança deixou de aceitar scripts e estilos embutidos (`'unsafe-inline'` removido de `script-src` e `style-src`). Antes, qualquer script injetado na página ainda executaria. Agora só rodam arquivos do próprio site.
- Para isso, a lógica saiu do `index.html` para `app.js`, os estilos para `estilo.css`, e os `onclick`, `onchange`, `oninput`, `onkeydown` e `onerror` do HTML foram trocados por ouvintes centrais (`data-act`, `data-chg`, `data-inp`). Os 14 estilos embutidos viraram classes.

### Alterado
- Nome do PWA: "Manual de Tarot" (antes "Manual de Tarot · DEVA ARCHIVE", com nome curto "Tarot"). Também adicionados `application-name` e `apple-mobile-web-app-title`, usados pelo iPhone na tela inicial.
- O service worker passou a guardar `estilo.css` e `app.js`; cache base renomeado para `tarot-base-v2`, e o `v1` é apagado na atualização.
- A página, as telas e os resultados são idênticos aos da 0.19.1: 33 capturas de tela (celular e desktop) comparadas pixel a pixel, sem diferença.

## [0.19.1] - 2026-12-21

### Alterado
- O service worker entrega os arquivos sem esperar a gravação no cache.

## [0.19.0] - 2026-12-21

### Adicionado
- PWA: o manual pode ser instalado e funciona offline (manifesto, ícones e service worker).

## [0.18.2] - 2026-12-21

### Adicionado
- Diagrama de arquitetura (Mermaid) no README.

## [0.18.1] - 2026-12-21

### Segurança
- Política de segurança de conteúdo (CSP): bloqueia scripts externos, conexões de rede e envio de formulários.

### Corrigido
- Um registro inválido no armazenamento do navegador impedia o manual inteiro de abrir.
- Um diário ilegível era sobrescrito ao salvar; agora uma cópia fica em `tarot-diario-corrompido`.
- Palavras como "constructor" no campo de cartas geravam estatísticas erradas.

## [0.18.0] - 2026-12-21

### Alterado
- Os dados saíram do `index.html` para `dados/cartas.js`, `dados/tiragens.js` e `dados/referencia.js`, sem mudança de conteúdo. Continua funcionando sem servidor.

## [0.17.1] - 2026-12-21

### Corrigido
- Busca: o aviso de "nenhuma carta" aparecia nos Maiores mesmo com resultados nos Menores, e os Menores ficavam vazios sem aviso.
- Importação de backup: leituras que diferiam só na pergunta ou nas etiquetas eram descartadas; repetidas no mesmo backup entravam duas vezes; um texto inválido apagava o que foi colado.
- Diário: salvar sem cartas nem notas não dava retorno; a lista não se atualizava com mudanças feitas em outra aba.
- Navegação: o botão Voltar redesenhava a seção duas vezes.

### Alterado
- A busca de cartas e do diário aceita termos sem acento (ex.: "forca" encontra "Força").

## [0.17.0] - 2026-12-18

### Adicionado
- História ampliada: linha do tempo com 16 marcos (das cartas de jogo ao tarot de hoje), seis mitos e verdades, dez biografias curtas e leituras recomendadas.

### Corrigido
- Etteilla: o baralho passa a constar como "c. 1789", data mais consistente nas fontes consultadas.

## [0.16.2] - 2026-12-18

### Alterado
- A "Tradução Gen Z" foi ajustada para evitar termos e referências muito de nicho (jogos, séries e siglas específicas), mantendo gírias e referências conhecidas por quase todo mundo.

## [0.16.1] - 2026-12-18

### Alterado
- A "Tradução Gen Z" das 78 cartas foi reescrita com mais gírias e referências da cultura pop (séries, jogos, redes sociais), em tom mais casual e contemporâneo. Os textos continuam originais.

## [0.16.0] - 2026-12-18

### Adicionado
- "Tradução Gen Z" em cada uma das 78 cartas, logo abaixo do Aviso: um resumo de uma frase, bem-humorado e sarcástico. Os textos são originais.

## [0.15.1] - 2026-12-18

### Corrigido
- Revisão geral dos textos: "errarência" corrigido para "errância" (Louco, Marselha) e "Áses" para "Ases" (plural de Ás, em três trechos).
- "aba Leituras" corrigido para "aba Tiragens" em Por onde começar, que usava o nome antigo da seção.
- História: o Rider-Waite-Smith deixou de ser descrito como o primeiro baralho com cenas nos Menores (o Sola Busca, do século XV, já tinha), e passou a ser o que popularizou essas cenas.

## [0.15.0] - 2026-12-17

### Adicionado
- Correspondências populares em cada carta: cor, cristal, erva e fase da lua. Nos Maiores, também o arquétipo junguiano; nos Menores, a função psicológica de Jung do naipe.

## [0.14.0] - 2026-12-17

### Adicionado
- Texto descritivo em cada uma das 24 tiragens, com "Quando usar" e "Como ler".
- Campo "Aviso" abaixo de "Conselho" nas 78 cartas (dicionário e arcano pessoal), com o ponto de atenção de cada carta.

## [0.13.1] - 2026-12-17

### Corrigido
- Formulários: campos e listas na mesma linha agora ficam alinhados (mesma altura de 44 px e mesma base), inclusive na seção Arcano pessoal, onde a lista de mês ficava mais alta e o rótulo "Outra data" ocupava três linhas.

### Alterado
- O botão Voltar do navegador continua funcionando e, se o navegador impedir alterar o histórico (por exemplo, em páginas embutidas), a navegação entre seções segue normal.
- Arcano pessoal: o rótulo da segunda data ficou mais curto, com a explicação em uma linha de apoio.

## [0.13.0] - 2026-12-17

### Adicionado
- Compartilhamento: metadados Open Graph e Twitter, endereço canônico, ícone para iPhone e imagem `assets/deva/og-image.png` (a versão SVG não é exibida pelas redes sociais).
- Link "Ir para o conteúdo" para quem navega pelo teclado e aviso para quem está sem JavaScript.
- Título da aba acompanha a seção aberta.
- Quiz: o resultado de cada pergunta aparece em texto ("Correto" ou "Incorreto" com a resposta), não só em cor.

### Alterado
- O botão Voltar do navegador agora percorre as seções visitadas.
- Ao trocar de seção, o foco vai para o título dela, e o item ativo do menu fica visível no desktop.
- Menu no celular: enquanto aberto, o restante da página fica inacessível ao teclado e a leitores de tela.
- Quiz: o foco acompanha a pergunta e o botão "Próxima", e o último botão diz "Ver resultado".
- Imagens do Marselha recomprimidas (de 9,3 MB para 4,9 MB), sem mudar o tamanho em pixels.
- Rodapé: registro 2026.12 e crédito da digitalização do Waite.

## [0.12.4] - 2026-12-17

### Alterado
- Menu reordenado: Começar, História, Baralhos, Manual, Cartas, Tiragens, Combinações, Cheat sheet, Astrologia, Cabala, Arcano pessoal, Sortear, Diário, Quiz e Glossário.

## [0.12.3] - 2026-12-17

### Corrigido
- Sortear: as cartas viram com Enter e com Espaço, e o foco permanece na carta.

### Alterado
- Origem e situação das imagens do Rider-Waite-Smith documentadas no README e em `img/waite/LEIAME.md`.

## [0.12.2] - 2026-12-17

### Corrigido
- Diário: se o navegador recusar a gravação, o texto digitado e o backup colado permanecem nos campos e um aviso aparece.
- Diário: excluir uma leitura agora pede confirmação.

## [0.12.1] - 2026-12-15

### Alterado
- Nova tagline no cabeçalho.
- No dicionário de cartas, a ordem das imagens é Símbolos, Marselha e Waite, com o Waite em destaque (maior e com moldura dourada).
- O texto sobre as imagens saiu da seção Cartas; os créditos das imagens (incluindo a atribuição CC BY-NC-SA do Marselha) ficam no rodapé.

## [0.12.0] - 2026-12-15

### Adicionado
- Leitura por tema no dicionário de cartas: filtro por amor, trabalho, dinheiro e saúde.
- Tom de sim, depende ou cautela em cada uma das 78 cartas, com filtro por tom.

## [0.11.0] - 2026-12-15

### Adicionado
- Seção Combinações: leitura de um par de cartas, com 13 combinações clássicas de Maiores, papel de cada carta, relação entre elementos (Golden Dawn), números e naipes, e conselhos lado a lado. Inclui sorteio de par.

## [0.10.0] - 2026-12-15

### Adicionado
- Significado geral das 78 cartas, logo abaixo do simbolismo, no dicionário de cartas e no arcano pessoal.

## [0.9.0] - 2026-12-15

### Adicionado
- Numerologia estendida em Arcano pessoal: arcanos da alma, da personalidade e do mês, ciclo de 9 anos e compatibilidade entre duas datas (arcano do casal).

## [0.8.0] - 2026-12-15

### Adicionado
- Baralho Marselha (CBD Tarot de Marseille, Yoav Ben-Dov, CC BY-NC-SA 3.0) em `img/marselha/`, exibido nas cartas e no arcano pessoal.
- Sortear com seleção de tiragem (todas as tiragens do estudo), escolha de baralho, cartas viradas uma a uma e cartas invertidas giradas.
- Seis novos modelos de tiragem: Cruz de 5, Sim ou não, Sete chakras, Seis meses, Quatro estações e Tomada de decisão.
- Quiz por tema (cartas, naipes, astrologia, Cabala, imagem) e por dificuldade.
- Diário com etiquetas, busca, estatísticas e backup por exportação e importação.

## [0.7.0] - 2026-12-15

### Adicionado
- As 78 imagens do Rider-Waite-Smith em `img/waite/`, exibidas ao lado do esquema simbólico DEVA no dicionário de cartas e no arcano pessoal.

## [0.6.1] - 2026-11-23

### Alterado
- As cartas mostram o esquema simbólico DEVA e a arte do Rider-Waite-Smith lado a lado, com legendas. O esquema simbólico passa a ser sempre exibido.

## [0.6.0] - 2026-11-23

### Adicionado
- Seção Arcano pessoal: calcula o arcano da data de nascimento e o arcano do ano consultado, com passo a passo da soma e leitura aprofundada.

## [0.5.1] - 2026-11-23

### Alterado
- Navegação responsiva: barra fixa no topo em telas largas e menu sanduíche no celular (até 820 px).

## [0.5.0] - 2026-11-22

### Adicionado
- Suporte às imagens do Rider-Waite-Smith no dicionário de cartas, a partir da pasta `img/waite/`, com esquema simbólico como alternativa.
- Guia de nomes dos 78 arquivos em `img/waite/LEIAME.md`.

## [0.4.0] - 2026-11-22

### Adicionado
- Arcanos Menores aprofundados (56 cartas): simbolismo da cena do Waite, leitura no amor e no trabalho, e conselho.

### Alterado
- Menu de navegação em formato sanduíche (painel lateral).
- Limpeza de estilos legados: todo o visual usa os tokens DEVA.
- Árvore da Vida e roda zodiacal operáveis pelo teclado.

## [0.3.0] - 2026-11-22

### Adicionado
- Tiragem Templo de Afrodite (método de Nei Naiff, 7 casas) para análise de relacionamentos.

## [0.2.0] - 2026-11-22

### Adicionado
- Oito novas tiragens: Triângulo de resolução, Luz e sombra, Carreira e dinheiro, Pentagrama dos elementos, Pirâmide, Hexagrama, Árvore da Vida e Casas astrológicas.

### Alterado
- Embaralhamento do sorteador e do quiz com Fisher-Yates.
- Link da página publicada no README.

## [0.1.0] - 2026-11-22

### Adicionado
- Dicionário das 78 cartas com significados em pé e invertido, simbolismo, astrologia e ilustração simbólica.
- Manual de leitura, cheat sheet, tiragens com formação desenhada e comparação de baralhos.
- Seções de Cabala (Árvore da Vida) e astrologia (roda zodiacal e decanatos).
- Sorteador, diário de leituras e quiz de treino.
- Identidade visual DEVA v1.3.
