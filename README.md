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

Aplicação web estática de página única que reúne, em português, um manual completo de tarot: dicionário das 78 cartas, método de leitura, 18 tiragens com suas formações, comparação entre baralhos (do Marselha ao Wild Unknown), correspondências com a Cabala e a astrologia, sorteador de cartas, cálculo do arcano pessoal e do ano, diário de leituras e quiz de treino. Funciona sem servidor, sem dependências e sem cadastro.

Cada carta é exibida com um esquema simbólico DEVA gerado no próprio código (letra hebraica, glifo astrológico e naipes), que não reproduz a arte de nenhum baralho. A arte do Rider-Waite-Smith, na pasta `img/waite/`, aparece ao lado do esquema.

## ✧ Especificações Técnicas

| Componente | Tecnologia / Protocolo | Finalidade |
|---|---|---|
| **Interface** | HTML5 semântico, arquivo único (`index.html`) | Seções navegáveis por barra fixa no desktop, menu sanduíche no celular e hash (`#cartas`, `#cabala`...) |
| **Estilo** | CSS com tokens `--deva-*`, tema escuro único | Identidade DEVA v1.3, layout responsivo e alvos de toque de 44 px |
| **Lógica** | JavaScript puro (sem frameworks) | Dicionário com busca, sorteador, quiz e renderização das tiragens |
| **Gráficos** | SVG gerado por JavaScript | Formações das tiragens, Árvore da Vida, roda zodiacal e faces das cartas |
| **Persistência** | `localStorage` do navegador | Diário de leituras salvo apenas no aparelho de quem usa |
| **Fontes** | Google Fonts (Cinzel, Inter, JetBrains Mono) | Tipografia da marca, com alternativas do sistema se não carregarem |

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
| **Cartas** | 22 Maiores aprofundados e 56 Menores com significado em pé e invertido, simbolismo da cena, leitura no amor e no trabalho e conselho, busca e ilustração |
| **Cheat sheet** | Consulta rápida de naipes, números, corte e correspondências |
| **Tiragens** | 18 tiragens com formação desenhada e legenda das posições (da carta do dia à Cruz Celta, Árvore da Vida, casas astrológicas e Templo de Afrodite) |
| **Baralhos** | Comparação entre baralhos e a mesma carta em tradições diferentes |
| **Cabala e Astrologia** | Árvore da Vida, caminhos, decanatos e roda zodiacal interativos |
| **Sortear, Arcano pessoal, Diário e Quiz** | Ferramentas de prática, incluindo o cálculo do arcano pessoal (data de nascimento) e do arcano do ano |

## ✧ Imagens do Rider-Waite-Smith

As 78 imagens do baralho estão em `img/waite/` (300 × 527 px, `.jpg`). O dicionário de cartas e o resultado do arcano pessoal mostram a arte do Waite ao lado do esquema simbólico DEVA, com as legendas "Waite" e "Símbolos". Se algum arquivo faltar, só o esquema aparece e nada quebra.

Os nomes seguem o padrão descrito em [`img/waite/LEIAME.md`](img/waite/LEIAME.md): `00.jpg` a `21.jpg` para os Maiores e `paus-01.jpg`, `copas-01.jpg`, `espadas-01.jpg`, `ouros-01.jpg` (até `-14`) para os Menores. Para trocar por outro baralho, basta substituir os arquivos mantendo os nomes.

**Licença das imagens:** o Rider-Waite-Smith foi publicado em 1909, mas a licença depende da edição e da digitalização. Confirme a origem do arquivo antes de publicar o repositório.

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
