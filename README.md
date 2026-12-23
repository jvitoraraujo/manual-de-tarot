<div align="center">

<img src="assets/deva/deva-sigilo.svg" width="96" alt="DEVA">

✦ . * . ⟡ . * . ✦

<h1>MANUAL_DE_TAROT</h1>

<em>Cartografia simbólica do tarot: dicionário das 78 cartas, tiragens, baralhos, Cabala e astrologia.</em>

<code>⟡ HTML · ⟡ CSS · ⟡ JAVASCRIPT</code>

<a href="https://jvitoraraujo.github.io/manual-de-tarot/"><strong>⟡ ACESSAR O MANUAL ⟡</strong></a>

<img src="https://img.shields.io/badge/DEVA-ECOSYSTEM-0B111E?style=flat-square&labelColor=0B111E&color=DFB15B" alt="DEVA Ecosystem">
<img src="https://img.shields.io/badge/STATUS-ATIVO-0B111E?style=flat-square&labelColor=0F172A&color=7FC4A0" alt="Status">
<img src="https://img.shields.io/badge/LICENSE-MIT-0B111E?style=flat-square&labelColor=0F172A&color=CBD5E1" alt="Licença">

✦ . * . ⟡ . * . ✦

</div>

## ✧ Visão Geral

**Acesso online:** [https://jvitoraraujo.github.io/manual-de-tarot/](https://jvitoraraujo.github.io/manual-de-tarot/)

Aplicação web estática de página única que reúne, em português, um manual completo de tarot: dicionário das 78 cartas, método de leitura, 24 tiragens com suas formações, comparação entre baralhos (do Marselha ao Wild Unknown), correspondências com a Cabala e a astrologia, sorteador de cartas, numerologia do tarot (arcanos pessoal, da alma, da personalidade, do ano, do mês, ciclo de 9 anos e compatibilidade entre duas datas), diário de leituras e quiz de treino. Funciona sem servidor, sem dependências e sem cadastro.

Cada carta é exibida com um esquema simbólico DEVA gerado no próprio código (letra hebraica, glifo astrológico e naipes), que não reproduz a arte de nenhum baralho. A arte do Rider-Waite-Smith, na pasta `img/waite/`, aparece ao lado do esquema.

## ✧ Especificações Técnicas

| Componente | Tecnologia / Protocolo | Finalidade |
|---|---|---|
| **Interface** | HTML5 semântico em `index.html`, com os textos em `dados/` (`cartas.js`, `tiragens.js`, `referencia.js`) e a lógica em `app.js` | Seções navegáveis por barra fixa no desktop, menu sanduíche no celular, hash (`#cartas`, `#cabala`...) e botão Voltar do navegador |
| **Estilo** | CSS em `estilo.css`, com tokens `--deva-*`, tema escuro único | Identidade DEVA v1.3, layout responsivo e alvos de toque de 44 px |
| **Lógica** | JavaScript puro (sem frameworks) | Dicionário com busca, sorteador, quiz e renderização das tiragens |
| **Gráficos** | SVG gerado por JavaScript | Formações das tiragens, Árvore da Vida, roda zodiacal e faces das cartas |
| **Persistência** | `localStorage` do navegador | Diário de leituras salvo apenas no aparelho de quem usa |
| **Segurança** | Política de segurança (CSP) que não aceita scripts nem estilos embutidos: `script-src` e `style-src` só permitem arquivos do próprio site (e a folha de fontes do Google); sem conexões de rede, formulários ou objetos | Reduz o estrago de qualquer código injetado. Os botões usam ouvintes centrais em `app.js`, e não `onclick` no HTML |
| **Fontes** | Google Fonts (Cinzel, Inter, JetBrains Mono) | Tipografia da marca, com alternativas do sistema se não carregarem |

## ✧ Arquitetura

```mermaid
flowchart TD
    U(["Visitante"]) --> H["index.html<br/>marcação"]
    ST["estilo.css"] --> H
    AJ["app.js<br/>lógica"] --> H

    subgraph D["dados/"]
        C["cartas.js"]
        T["tiragens.js"]
        R["referencia.js"]
    end

    subgraph M["Arquivos visuais"]
        IW["img/waite/"]
        IM["img/marselha/"]
        A["assets/deva/<br/>ícones e imagem social"]
    end

    C --> H
    T --> H
    R --> H
    IW --> H
    IM --> H
    A --> H
    GF["Google Fonts"] -.-> H
    SW["sw.js<br/>cache offline"] <--> H

    H --> F["Consulta<br/>Cartas, Combinações, Cheat sheet"]
    H --> P["Prática<br/>Sortear, Arcano pessoal, Quiz"]
    H --> E["Estudo<br/>Manual, História, Astrologia, Cabala"]
    H --> J["Diário"]
    P -- "Enviar ao diário" --> J
    J <--> LS[("localStorage<br/>só no navegador")]
```

O diagrama resume as principais partes; nem todas as seções aparecem nele. A linha tracejada é a única dependência externa, com fontes alternativas do sistema caso não carregue.

## ✧ Instalação e uso offline (PWA)

No site publicado, use **Instalar app** (Chrome e Edge) ou **Compartilhar → Adicionar à Tela de Início** (iPhone). Os textos ficam disponíveis offline após a primeira visita; as imagens das cartas, depois de vistas uma vez. O PWA exige HTTPS ou `localhost` e não é ativado ao abrir o arquivo direto do disco.

## ✧ Execução do Projeto

```bash
# Clone do repositório
git clone https://github.com/jvitoraraujo/manual-de-tarot.git

cd manual-de-tarot

# Opção 1: abrir direto no navegador
open index.html            # macOS (Linux: xdg-open · Windows: start)

# Opção 2: servidor local
python3 -m http.server 8080   # http://localhost:8080
```

**Publicação no GitHub Pages:** em *Settings → Pages*, escolha a branch `main` e a pasta `/ (root)`.

## ✧ Conteúdo

| Seção | O que contém |
|---|---|
| **Começar e Manual** | Passo a passo de leitura, perguntas, cartas vizinhas, invertidas, sim ou não, ética |
| **Cartas** | 22 Maiores aprofundados e 56 Menores com significado em pé e invertido, simbolismo da cena, significado geral, leitura no amor e no trabalho, conselho, aviso, uma "tradução Gen Z" bem-humorada, correspondências populares (cor, cristal, erva, lua e arquétipo junguiano), busca, ilustração, filtro por tema (amor, trabalho, dinheiro, saúde) e tom de sim, depende ou cautela |
| **Cheat sheet** | Consulta rápida de naipes, números, corte e correspondências |
| **Combinações** | Escolha duas cartas e veja a leitura do par: combinações clássicas, papel de cada carta, elementos que se reforçam ou se desafiam e conselhos lado a lado |
| **Tiragens** | 24 tiragens com formação desenhada, texto de quando usar e como ler, e legenda das posições (da carta do dia à Cruz Celta, Árvore da Vida, casas astrológicas, Templo de Afrodite e sete chakras) |
| **Baralhos** | Comparação entre baralhos e a mesma carta em tradições diferentes |
| **História** | Linha do tempo do tarot (das cartas de jogo aos baralhos de hoje), mitos e verdades, biografias curtas e leituras recomendadas |
| **Cabala e Astrologia** | Árvore da Vida, caminhos, decanatos e roda zodiacal interativos |
| **Sortear, Arcano pessoal, Diário e Quiz** | Sorteio dentro de qualquer tiragem (com cartas viradas e baralho à escolha), cálculo do arcano pessoal e do ano, diário com etiquetas, busca, estatísticas e backup, e quiz por tema e dificuldade |

## ✧ Imagens dos baralhos

O app usa imagens de dois baralhos, em `img/waite/` (Rider-Waite-Smith) e `img/marselha/` (CBD Tarot de Marseille). No dicionário de cartas e no resultado do arcano pessoal, cada carta aparece com três representações: o esquema simbólico DEVA ("Símbolos"), o Waite e o Marselha. Em **Sortear**, você escolhe com qual baralho virar as cartas, e o verso (`verso.jpg`) de cada baralho aparece enquanto a carta está fechada. Se um arquivo faltar, as demais representações continuam funcionando.

Os nomes seguem o guia [`img/waite/LEIAME.md`](img/waite/LEIAME.md): `00.jpg` a `21.jpg` para os Maiores e `paus-01.jpg`, `copas-01.jpg`, `espadas-01.jpg`, `ouros-01.jpg` (até `-14`) para os Menores. Os dois baralhos usam a mesma numeração do app, em que Força é a carta 08 e Justiça a 11 (a ordem do Waite). No Marselha, os arquivos já foram ajustados para essa convenção.

### Créditos e licenças das imagens

- **CBD Tarot de Marseille:** reprodução fiel das cartas do baralho de Nicolas Conver (Marselha, 1760), restaurada e adaptada por **Yoav Ben-Dov** (2010). Licença **CC BY-NC-SA 3.0**: exige atribuição, **uso não comercial** e compartilhamento pela mesma licença para derivados (inclusive imagens redimensionadas). Fonte: [bendov.info](http://www.bendov.info). O arquivo `img/marselha/creditos.jpg` traz o crédito original.
- **Rider-Waite-Smith:** ilustrações de Pamela Colman Smith (1878–1951), publicadas em 1909. No Brasil, estão em domínio público desde 2022 (Lei 9.610/1998, art. 41). As digitalizações vêm do pacote [Rider-Waite Smith Tarot Cards CC0](https://luciellaes.itch.io/rider-waite-smith-tarot-cards-cc0), de Luciella Elisabeth Scarlett, feito a partir de imagens da Wikipédia; o verso, criação dela, foi liberado sob CC0. A autora do pacote libera o uso pessoal e comercial, pede que as imagens não sejam apenas revendidas como estão e recomenda que cada um avalie a situação no seu país.
- O código do projeto segue a licença MIT (arquivo `LICENSE`). As imagens têm licenças próprias, descritas acima.

## ✧ Observações

- As correspondências astrológicas e cabalísticas seguem a Golden Dawn. Outras escolas divergem em alguns pontos.
- O tarot é uma ferramenta de reflexão e não substitui orientação médica, jurídica, financeira ou psicológica.

## ✧ Registro

Histórico de alterações em `CHANGELOG.md`.

<div align="center">

✦ . * DEVA ARCHIVE * . ✦

<sub>Projetado e desenvolvido por Vitor Araújo sob o ecossistema DEVA.</sub>

<sub><a href="https://github.com/jvitoraraujo">GitHub</a> · <a href="https://www.linkedin.com/in/vitor-ara%C3%BAjo-55a98942b">LinkedIn</a></sub>

</div>
