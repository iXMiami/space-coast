A governança carregada na sessão do operador prevalece sobre este arquivo em prévia, assinatura e publicação. Não copie essa governança para cá.

# Guia para agentes de IA (Claude, Grok Build, Cursor, Codex)

**Projeto:** site da Space Coast Services Management, cliente do Marcos (dono da conta iXMiami, estúdio Miami Versum / Miami iX). Fale com ele em português brasileiro. O site é trilíngue: inglês (padrão), espanhol e português.

## Onde está cada coisa
- `index.html`: o site, gerado. Edite `src/index.src.html` (EN) e `assets/js/i18n.js` (ES/PT) e rode `python3 tools/build_html.py`. Estrutura completa em `docs/invisible-architecture.md`.
- `v1/index.html`: versão anterior "Launch-ready hospitality" (arquivo único), só referência.
- `docs/DESIGN.md`: identidade visual (paleta, fontes, logo), seções, movimento e pendências com o cliente. Use sempre esses tokens.
- `docs/decisoes-e-notas.md`: histórico de pedidos e decisões do Marcos. Leia antes de mudar algo e registre no topo o que decidir.

## Revitalização (dez/2026)
- Em 10/12 a experiência "The Invisible Architecture of Hospitality" saiu de `preview/` e virou a raiz. `preview/` agora só redireciona para a raiz.

## Regras
- Prévia pública: GitHub Pages deste repositório, branch `main`, raiz: https://ixmiami.github.io/space-coast/ . Um push no `main` atualiza a prévia em ~1 min.
- **Nunca** mexa em https://spacecoast1.netlify.app : é a proposta comercial do Marcos para o cliente.
- **Nunca** deixe o site parecido com a Enso (yoenso.com, fundo branco, Inter, azul): também é cliente do Marcos e o portfólio não pode ter dois sites iguais.
- Títulos em Archivo (700, ênfase em 300); nada de serifada nos títulos deste cliente. Nada de embaralhamento de letras.
- Nunca coloque chaves de API ou senhas no repositório.
