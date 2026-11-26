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
