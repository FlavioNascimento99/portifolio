# NASCIMENTO.DEV — Alpha visual

## Classificação da superfície

| Rota/região | Classe | Variável de produto | Persuasão presente |
|---|---|---|---|
| Home e capítulos de apresentação | Aquisição pessoal | Encontrabilidade de identidade e contato | Explica quem é Flavio e encaminha aos projetos e contatos |
| Projetos | Aquisição pessoal | Descoberta e avaliação de trabalhos | Descrições e links reais ajudam o visitante a avaliar evidências |
| Contato | Aquisição pessoal | Conversas iniciadas | Links diretos para email e perfis profissionais |
| Shell editorial (header, palco e navegação) | Aquisição pessoal | Leitura e descoberta sem obstruções | Navegação persistente conduz aos capítulos, sem cobrir conteúdo |

Objetivo da mudança de scroll: aumentar a área visível dos capítulos e deixar o palco visual como contexto, elevando a legibilidade e a descoberta de projetos/contato.

## Diagnóstico Alpha 0.1.3 (antes da correção)

O problema não era resolvível com ajustes de `z-index`: header e navbar eram `fixed`; o palco era `sticky`, tinha `100svh` e stacking context próprio; capítulos e rodapé seguiam no fluxo do documento. Assim, documento e palco ocupavam a mesma área, e header/nav cobriam conteúdo durante o scroll. O `IntersectionObserver` observava a viewport do documento, `scrollIntoView` deslocava o body, e o palco aplicava deslocamento, opacidade e máscara ao canvas quando o scroll avançava. Todos os capítulos permaneciam no mesmo fluxo, sem uma região editorial delimitada nem tamanho estrutural para header e navegação. Isso também tornava frágeis os estados de capítulo e cena.

## Execução

`npm install`, `npm run dev` e `npm run build` usam a stack existente (React, TypeScript e Vite). O renderizador atual usa Canvas 2D e não adiciona dependências.

## Direção e conteúdo

A interface aplica fundo `#101010`, foreground `#E5E5E0`, vermelho de sinal `#E2231A` e as famílias Space Grotesk, Inter e Geist Mono. O conteúdo de apresentação, experiência, competências e projetos vem de `constants.ts`; os contatos e perfis permanecem os já publicados no projeto.

## Renderização e limitações

O canvas persistente amostra geometrias procedurais em pontos e mapeia intensidade para caracteres. A representação é desenhada pelo Canvas 2D com perspectiva, iluminação direcional, rotação, deformação e ramp de glifos. `AsciiRenderer` mantém o contexto e o ciclo de vida do canvas; `AsciiSceneManager` registra e armazena pontos normalizados das cenas. Torus, forma triangular inspirada no Arch, estrutura em camadas, rede esférica, volumes modulares, rack e xícara com vapor são estudos procedurais, não modelos físicos nem logotipos oficiais. As cenas interpolam posições e normais dos pontos durante a transição; movimento contínuo usa delta time, resposta de ponteiro, pausa explícita e `prefers-reduced-motion`. `ResizeObserver` ajusta o backing store sem recriar o elemento canvas.

O primeiro render era pouco legível porque representava a geometria por segmentos de wireframe e variava o brilho pelo índice da amostra, sem iluminação geométrica. O renderizador rasteriza 2.304 amostras por cena e aplica perspectiva e luz a partir das normais. A rota temporária `?ascii-lab` foi removida após a validação isolada.

Ainda não há conversão de imagem/SVG, modelos 3D físicos, calibração de cobertura por glifo ou correspondência semântica entre partículas. As formas são protótipos procedurais; a xícara, a rede e as estruturas precisam de refinamento visual antes de serem tratadas como modelos finais. As transições interpolam amostras normalizadas, sem um pipeline de malha ou GPU.

O carregamento das fontes usa Google Fonts. Se o serviço estiver indisponível, as famílias genéricas de fallback mantêm o conteúdo utilizável.

## Validação

Chrome headless com Playwright validou o canvas isolado em desktop e mobile: 51.533 pixels diferentes do fundo no primeiro quadro desktop; o hash de pixels mudou entre quadros; permaneceu estável durante pausa e com `prefers-reduced-motion`; voltou a mudar ao retomar. No resize para 390×844, o canvas ajustou-se para 367×692 pixels backing. A Home integrada renderizou a 648×558 em 1440×900 e 335×321 em 390×844. Nenhum erro de console/page foi capturado. Capturas estão em `visual-evidence/`.

- [Canvas isolado — quadro 1](visual-evidence/isolated-torus-01.png)
- [Canvas isolado — quadro 2](visual-evidence/isolated-torus-02.png)
- [Canvas isolado — pausado](visual-evidence/isolated-torus-paused.png)
- [Home integrada — desktop](visual-evidence/home-desktop.png)
- [Home integrada — outro quadro](visual-evidence/home-motion.png)
- [Home integrada — mobile](visual-evidence/home-mobile.png)

`npm run build` passa. `npx tsc --noEmit` ainda acusa erro preexistente em `components/ui/HighlightedText.tsx:31`: o tipo `HighlighterProps` não declara `key`. Esse componente legado não foi modificado nesta revisão.

## Alpha 0.1.2 — motion e assinatura

`lib/ascii-motion.ts` centraliza o multiplicador 1.6, a escala 0.75, as velocidades angulares X/Y e a oscilação Z. Delta time alimenta os ângulos e a deformação; rotação e iluminação usam o mesmo sistema de coordenadas 3D antes da projeção. A assinatura do header é `NASCIMENTO.`; nome completo e conteúdo profissional continuam preservados.

Chrome validou a Home a 1440×900 e 390×844, o mesmo canvas durante a passagem para About, quatro segundos de rotação sem clipping (bounding box ficou dentro dos limites do canvas), pausa/retomada e modo `prefers-reduced-motion`. Pixels do canvas mudaram em movimento e ficaram estáveis pausados/reduzidos. Console sem erros. Capturas desta rodada:

- [Home desktop — frame 1](visual-evidence/refinement-home-01.png)
- [Home desktop — frame 2](visual-evidence/refinement-home-02.png)
- [Canvas pausado](visual-evidence/refinement-paused.png)
- [Movimento reduzido](visual-evidence/refinement-reduced.png)
- [Passagem para About](visual-evidence/refinement-about.png)
- [Mobile](visual-evidence/refinement-mobile.png)

## Alpha 0.1.3 — contenção e cenas persistentes

O shell agora reserva três linhas estruturais para header, palco e navbar (`100dvh`, `auto minmax(0, 1fr) auto`). No desktop, o palco contém uma grade tripartida de 27/48/25% na Home e 48/52% nos demais capítulos. Header, arte e navegação não flutuam sobre o fluxo editorial. O body não rola: `.editorial-scroll` é a única área desktop de scroll, com `min-height: 0`, `min-width: 0`, overflow vertical próprio e máscara limitada a essa área. Container queries refluem as grades quando a coluna editorial é estreita, evitando overflow horizontal mesmo na coluna Home. Em telas móveis, o palco torna-se o único fluxo rolável e o conteúdo editorial participa do fluxo via `display: contents`.

O capítulo ativo e o contexto editorial são a fonte de estado para navbar, capítulo, conteúdo acessível e cena. Conteúdos de outros capítulos recebem `inert` e `aria-hidden`. A observação usa o scroller editorial como root e seleciona o bloco próximo ao centro; uma banda de histerese e 120 ms de estabilização reduzem alternâncias de contexto. Não há captura de `wheel`. Quando uma navegação direta sai da Home, o destino é recalculado ao fim da mudança de largura do palco, para que capítulos longos terminem com o título e o início do conteúdo enquadrados. A associação declarativa escolhe torus (Home), estudo geométrico inspirado no Arch (About), estrutura modular (Engineering), rede computacional (Projects) e xícara procedural (Contact); sub-regiões de Engineering selecionam estudos de Java, Spring Boot, arquitetura, containers e rack. Transições podem ser interrompidas e redirecionadas a partir dos pontos e do movimento atuais. A associação não declara logotipos oficiais nem modelos finais.

Chrome headless mediu bounding boxes em 1440×900, 1024×768 e 390×844. Header→palco e palco→navbar ficaram sem interseção; canvas permaneceu dentro da região artística; a área editorial não apresentou overflow horizontal; o documento manteve `scrollTop = 0` durante rolagem lenta e rápida. O último rodapé foi alcançado no limite de scroll. Navegação direta (inclusive Home→capítulos longos), sequência rápida de capítulos, retorno à Home, tecla Enter, cenas contextuais após estabilização, persistência do mesmo canvas, movimento, pausa, movimento reduzido, resize e erros do console foram verificados. Não houve erro de console/page.

Evidências da rodada:

- [Home desktop — 1440×900](visual-evidence/alpha-013-home-desktop.png)
- [About desktop — conteúdo editorial rolável](visual-evidence/alpha-013-about-desktop.png)
- [Engineering — cena contextual](visual-evidence/alpha-013-engineering-desktop.png)
- [Contact — cena procedural](visual-evidence/alpha-013-contact-desktop.png)
- [Home mobile — 390×844](visual-evidence/alpha-013-home-mobile.png)
- [Home — 1024×768](visual-evidence/alpha-013-home-1024.png)

## Revisão das cenas ASCII

Na revisão seguinte, o torus de Home foi mantido inalterado. Os demais geradores foram reconstruídos com pontos próprios, contornos e relações geométricas explícitas: A aberto para Arch, camadas retangulares conectadas para arquitetura, módulos conectados para Spring Boot, grafo de nós/arestas para Projects, baleia com contêineres para Docker, gabinete com bandejas para rack e xícaras com abertura horizontal e vapor para café/Java. A cena Contact também tem alça. O renderer mantém apenas a amostra mais próxima em cada célula ASCII nessas cenas opacas; o torus continua no pipeline original de profundidade.

Formas planas usam oscilação angular limitada para não girarem de perfil e perderem leitura. Estruturas tridimensionais mantêm movimentos próprios. As capturas abaixo foram feitas após a troca de cena e a conclusão da transição, no Chrome a 1440×900; não houve erro no console.

- [Arch Linux](visual-evidence/model-review-arch-linux.png)
- [Arquitetura em camadas](visual-evidence/model-review-layered-structure.png)
- [Java](visual-evidence/model-review-java.png)
- [Spring Boot](visual-evidence/model-review-spring-boot.png)
- [Docker](visual-evidence/model-review-docker.png)
- [Rack de servidores](visual-evidence/model-review-server-rack.png)
- [Rede computacional](visual-evidence/model-review-computational-network.png)
- [Café](visual-evidence/model-review-coffee.png)

São estudos geométricos ASCII, não cópias de logotipos vetoriais nem malhas 3D de produto. O grafo e a xícara continuam estilizados; uma próxima passada de arte pode aumentar a semelhança sem alterar o sistema de renderização.

## Motor de referência canônico

`ascii-reference/ascii-engine.mjs` passa a ser a fonte canônica do renderizador e das sete cenas aprovadas. A implementação anterior em `lib/ascii-renderer.ts` e seus geradores foram preservados no repositório, mas não são mais usados pelo palco. O motor novo é inicializado uma vez por montagem do canvas persistente; mudanças de capítulo chamam `setScene`, e o desmontar chama `dispose`. O contrato e os parâmetros de comparação estão em [ascii-reference/INTEGRATION.md](ascii-reference/INTEGRATION.md).

Mapeamento: Home → torus, About → Arch, Engineering → architecture, Projects → network, Contact → coffee. Server e ThinkPad também estão disponíveis no motor. O contrato não prevê morphing; mudanças de cena usam a ativação direta da cena de referência.

A comparação foi feita no Chrome com canvas de 900 × 360 CSS px, DPR 1, fonte genérica `monospace` e os valores de referência (speed 1.6, scale 0.85, glyph 7, ambient 0.28). Nos sete modelos, os pixels renderizados foram idênticos nos tempos de animação 0, 1.5 e 3 segundos. As capturas integradas estão em `visual-evidence/canonical-*.png`, e os hashes/comparação em `visual-evidence/canonical-parity.json`. As capturas isoladas estão em `visual-evidence/reference-*.png`.

## Scroll, interação e transições

O shell da aplicação agora é o único scroll root nativo; a rolagem foi verificada sobre arte, texto, header e navbar. Header e navbar permanecem sticky, a arte fica sticky no palco desktop e retorna ao fluxo vertical no mobile. O canvas responde a clique e arraste de mouse com ajuste de yaw/pitch; eventos de toque não são capturados, para preservar scroll vertical nativo.

Durante uma mudança de cena com movimento ativo, os pontos ASCII se espalham em 3D e se reorganizam na próxima geometria. Uma mudança durante outra transição começa na nuvem visível atual. Pausa e `prefers-reduced-motion` fazem a troca sem animação. Capturas da transição Torus → Arch: [fragmentos](visual-evidence/fragment-transition-mid.png) e [cena formada](visual-evidence/fragment-transition-end.png).

Capturas do layout com o scroll global: [Home](visual-evidence/global-scroll-home.png) e [About](visual-evidence/global-scroll-about.png).

## ThinkPad na Home e xícara inspirada na marca Java

A Home agora seleciona o ThinkPad procedural fornecido, mantendo-o no canvas persistente. Após revisão do enquadramento, sua projeção foi reduzida de 2.65 para 1.45; depois recebeu ajuste para 1.65 para equilibrar escala e definição ASCII. A oscilação ficou mais suave: yaw `-0.48 + 0.12·sin(t·0.22)` e pitch `0.32 + 0.04·sin(t·0.18)`. Os parâmetros são exclusivos dessa cena; as demais preservam seus movimentos.

A cena Contact foi alterada para uma xícara convencional aberta, com corpo afunilado, borda, superfície do café e alça lateral. O vapor ASCII ganhou uma terceira trilha vermelha e maior opacidade. Referências flutuantes a Java, Spring Boot, Spring Security, PostgreSQL, REST APIs e Docker vêm da experiência Freelancer já descrita no repositório; são texto HTML decorativo ao redor do canvas, com movimento discreto e desativado em `prefers-reduced-motion`.

Na otimização de transições, a coordenada de profundidade do ponto e a normal da superfície passaram a usar variáveis distintas. Isso preserva o depth buffer e evita que detalhes do teclado atravessem a tela ou o chassi conforme o ângulo. A redução de amostras permanece temporária: ao fim da transição, o motor restaura todos os pontos do modelo.

Validação desta alteração: `npm run build` concluiu e `git diff --check` não apontou whitespace inválido. O Docker `portifolio-dev` permaneceu ativo em `localhost:3002`. A captura automatizada no Chrome headless não foi concluída neste ambiente (uma tentativa reportou múltiplos alvos e a execução isolada excedeu 30 segundos); portanto, não afirmo validação visual ou equivalência por screenshot nesta rodada.
