# Space Coast · "The Invisible Architecture of Hospitality" (preview)

Revitalização completa do site, desenvolvida em paralelo à versão publicada.
**A versão publicada na raiz do repositório não foi alterada.** Esta pasta é um preview independente.

- Preview (após o merge desta pasta no `main`): https://ixmiami.github.io/space-coast/preview/
- Versão atual (intacta): https://ixmiami.github.io/space-coast/

## Estrutura

```
preview/
  index.html              gerado a partir de src/index.src.html (não edite direto)
  src/index.src.html      HTML-fonte (textos EN, marcação semântica, data-i para traduções)
  assets/css/tokens.css   design tokens (cores, tipografia, espaços, curvas de movimento)
  assets/css/main.css     estilos por capítulo + responsivo + reduced motion
  assets/js/config.js     modo demonstrativo e endpoints dos formulários
  assets/js/i18n.js       traduções ES e PT (EN fica no HTML)
  assets/js/content.js    conteúdo estruturado: ambientes do Living Hotel, bases, horários
  assets/js/app.js        idioma, navegação, revelações, motor das cenas por scroll
  assets/js/living-hotel.js  modelo isométrico SVG interativo (The Living Hotel)
  assets/js/coverage.js   mapa do sudeste dos EUA (The Coast to Inland Network)
  assets/js/map-data.js   geometria dos estados (gerada por tools/genmap.mjs)
  assets/js/forms.js      wizard "Request a Crew" (4 etapas) e candidatura
  assets/js/sound.js      som ambiente opcional gerado no navegador (desligado por padrão)
  assets/img/mark.svg     símbolo (favicon)
  seo/robots.txt, seo/sitemap.xml   para a raiz do domínio no lançamento
tools/build_html.py       expande as imagens (srcset AVIF/WebP) -> preview/index.html
tools/genmap.mjs          gera map-data a partir do us-atlas
```

Sem framework e sem build pesado: HTML/CSS/JS puro, compatível com o GitHub Pages atual.
Por que não React/Three.js: o site é uma página única com cenas guiadas por scroll; CSS sticky + um único loop `requestAnimationFrame` entregam o mesmo efeito com ~45 KB de JS, sem tela de carregamento e sem WebGL obrigatório no celular. O Living Hotel é SVG isométrico: nítido em qualquer tela, acessível por teclado e leve.

### Editar
1. Edite `preview/src/index.src.html` (e `i18n.js` para ES/PT).
2. Rode `python3 tools/build_html.py`.
3. Teste: `python3 -m http.server` na raiz do repo e abra `/preview/`.

### Formulários
`assets/js/config.js` está em `demo: true`. Nesse modo os formulários validam tudo, mostram o que seria enviado e **nunca** exibem "enviado". Para produção: defina um endpoint que aceite POST JSON (Formspree, Netlify Function ou webhook do CRM) e `demo: false`. A mensagem de sucesso só aparece com resposta 2xx.

### Deploy em produção
1. Remover `<meta name="robots" content="noindex, nofollow">` do `src/index.src.html` e rodar o build.
2. Configurar endpoints dos formulários.
3. Remover o selo "Preview" (`.demo-flag`) e as notas `demo-note`.
4. Copiar `seo/robots.txt` e `seo/sitemap.xml` para a raiz do domínio; ajustar `canonical` se o domínio mudar.
5. Trocar a fotografia conceitual por fotos reais autorizadas assim que existirem.

## Capítulos
I The Arrival · II Behind Every Stay (The Invisible Reveal) · III Every Space. One Standard. (The Living Hotel + The Guest Room) · IV A Day in Hospitality · V The People Behind the Standard · VI Operational Intelligence (Mission: Guest Ready) · VII Built to Scale · VIII Three States. One Standard. · IX Your Next Opportunity · X Let's Prepare Your Property.

## Registro de fontes e licenças
- **Fotografia:** Unsplash License (uso comercial gratuito, sem atribuição obrigatória). Servida pelo CDN do Unsplash com `auto=format` (AVIF/WebP). IDs: photo-1678913308053-316cee77afe9 (hero), photo-1549638441-b787d2e11f14, photo-1573014196346-87ac0314faf5, photo-1763478958716-bf86c217ce64, photo-1631049421450-348ccd7f8949, photo-1507652313519-d4e9174996dd, photo-1631015108968-ba3b87f89005, photo-1576354302919-96748cb8299e, photo-1573507811472-909cd17e834d, photo-1580256081112-e49377338b7f, photo-1686828751885-040f0a0fb77a, photo-1576698483491-8c43f0862543, photo-1743592323538-5238ba2b78aa, photo-1743592323414-15152252430d, photo-1729774091842-8b8597c4ec38, photo-1699797467199-6bdf301649e8, photo-1580842402762-6f5868c17412, photo-1742840255166-b576896fa0a6, photo-1758448500688-3ababa93fd67, photo-1758448511255-ac2a24a135d7, photo-1631049780150-c197bf723954, photo-1662386392805-573808794a21, photo-1777264935754-aa53096c2d68, photo-1629326657424-09f56582e701, photo-1783936535299-6ff0f8bbd1d0. Página de cada uma: `https://unsplash.com/photos/<id sem "photo-">`. São imagens conceituais: o site diz isso e não as apresenta como propriedades, clientes ou funcionários da Space Coast.
- **Fontes:** Archivo, Manrope, IBM Plex Mono (SIL Open Font License, Google Fonts).
- **Mapa:** us-atlas / US Census Bureau (domínio público).
- **Som:** sintetizado no navegador (Web Audio), sem gravação nem música licenciada.

## Relatório de validação (05/12/2026)
- Sem erros de JavaScript em desktop (1440×900) e iPhone 13 (390×844), Chromium.
- Sem rolagem horizontal no celular.
- Wizard testado em PT: bloqueia etapa vazia, exige ao menos uma necessidade, rejeita e-mail e telefone inválidos, e no modo demo mostra "validado, não enviado" com o payload.
- Três idiomas trocam navegação, capítulos, formulários, erros, confirmações, Living Hotel, mapa, alt das imagens e meta title/description.
- Acessibilidade: HTML semântico, skip link, foco visível, abas com setas no Living Hotel, zonas e bases operáveis por teclado, `aria-live` nos passos, `prefers-reduced-motion` desliga deslocamentos. Contraste dos textos ≥ 4.5:1 (latão só em linhas e textos grandes sobre escuro).
- Performance: hero com `fetchpriority=high` e preload; demais imagens lazy com srcset; JS `defer`; sem tela de carregamento. Medição Lighthouse/LCP real fica para o link do GitHub Pages (o ambiente de build não acessa o CDN de imagens).
- Pendente de teste em aparelho real: Safari iOS e Chrome Android.

## Comparativo: versão anterior × revitalizada
| | Versão 03/12 ("Launch-ready") | Revitalizada ("Invisible Architecture") |
|---|---|---|
| Posicionamento | Empresa de equipes com tema de lançamento | Parceira de operações hoteleiras |
| Atmosfera | Noite escura, laranja de ignição, órbitas | Manhã luminosa, marfim, oceano profundo, latão do logo original |
| Tipografia | Archivo ExtraBold + Geist | Archivo 700/300 + Manrope + Plex Mono (Bodoni Moda testada e recusada) |
| Fotografia | Nenhuma (100% gráfico) | Direção fotográfica de hospitalidade, conceitual e sinalizada |
| Assinatura | Sistema solar fixo, cartas | The Invisible Reveal (costura de latão que revela a operação) |
| Mapa de propriedade | Planta 2D simples | The Living Hotel: modelo isométrico com câmera, foto, serviços e CTA |
| Contagem regressiva | T–24h até T+1 (horários) | Mission: Guest Ready, 8 etapas T–07 a T–00 sem prometer prazos |
| Painel de turnos | Números de exemplo parecendo ao vivo | Removido |
| Números | 200+, 30+ marcas, 3 estados, EN/ES | 200+, 20+ anos, 3 estados, 2 linhas de serviço, com fonte |
| Formulário B2B | Uma tela | 4 etapas com validação, revisão e modo demo honesto |
| Careers | Bloco laranja | Experiência própria em areia, funções detalhadas, candidatura curta |
