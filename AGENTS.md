A governança carregada na sessão do operador prevalece sobre este arquivo em prévia, assinatura e publicação. Não copie essa governança para cá.

# Guia para agentes de IA (Claude, Grok Build, Cursor, Codex)

**Projeto:** site da Space Coast Services Management, cliente do Marcos (dono da conta iXMiami, estúdio Miami Versum / Miami iX). Fale com ele em português brasileiro. O site é trilíngue: inglês (padrão), espanhol e português.

## Onde está cada coisa
- `index.html`: o site inteiro (HTML + CSS + JS inline, sem build). Textos dos 3 idiomas ficam no objeto de traduções dentro do JS.
- `docs/DESIGN.md`: identidade visual (paleta, fontes, logo), seções, movimento e pendências com o cliente. Use sempre esses tokens.
- `docs/decisoes-e-notas.md`: histórico de pedidos e decisões do Marcos. Leia antes de mudar algo e registre no topo o que decidir.

## Revitalização (dez/2026)
- `preview/`: nova experiência "The Invisible Architecture of Hospitality" (multi-arquivo, ver `preview/README.md`). Edite `preview/src/index.src.html` e rode `python3 tools/build_html.py`. As regras de fonte Archivo abaixo valem só para a versão da raiz.

## Regras
- Prévia pública: GitHub Pages deste repositório, branch `main`, raiz: https://ixmiami.github.io/space-coast/ . Um push no `main` atualiza a prévia em ~1 min.
- **Nunca** mexa em https://spacecoast1.netlify.app : é a proposta comercial do Marcos para o cliente.
- **Nunca** deixe o site parecido com a Enso (yoenso.com, fundo branco, Inter, azul): também é cliente do Marcos e o portfólio não pode ter dois sites iguais.
- Títulos em Archivo ExtraBold (o Marcos rejeitou fonte serifada condensada). Nada de embaralhamento de letras.
- Nunca coloque chaves de API ou senhas no repositório.
