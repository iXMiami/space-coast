# Decisões e notas: Space Coast

Histórico dos pedidos do Marcos e do que foi decidido. Adicione no topo, com data.

## 10/12/2026 · Nada de itálico
Marcos: "eu não quero nada com itálico no site". O rodapé ("exceptional stay.") e o "Beyond hospitality:" estavam em itálico pelo padrão do navegador. Regra global no CSS: `em`, `i` e afins sempre retos; ênfase só por peso (300) ou cor (latão).

## 10/12/2026 · Ajustes de experiência
Marcos aprovou as melhorias apontadas na revisão. Abertura do hero mais rápida (título em ~1,1 s e botões em ~2 s, antes 2,5 s e 3,8 s) com uma prévia borrada da foto embutida no CSS enquanto a imagem carrega. A barra fixa do celular some também sobre o formulário de vagas. O menu passa a hambúrguer até 1180px e os links não quebram linha. O e-mail do RH aparece inteiro. Âncoras e a seção III foram conferidas e estavam corretas; o que parecia erro na revisão era a captura no meio da rolagem.

## 10/12/2026 · Prévia vira a versão oficial
Marcos pediu para promover "The Invisible Architecture of Hospitality" para a raiz. Os arquivos de `preview/` foram para a raiz (`index.html`, `src/`, `assets/`, `seo/`), a versão "Launch-ready" foi guardada em `v1/` e `preview/` virou um redirecionamento para a raiz. O selo "Preview", o `noindex` e o modo demonstrativo dos formulários continuam até o lançamento no domínio do cliente.

## 05/12/2026 · Fonte dos títulos do preview
Marcos aprovou o preview, mas achou a Bodoni Moda "de hotel, não comercial". Títulos trocados para **Archivo** (700, ênfase em 300 em vez de itálico), mantendo Manrope e IBM Plex Mono. Regra: nada de serifadas nos títulos deste cliente.

## 05/12/2026 · Revitalização "The Invisible Architecture of Hospitality"
**Pedido.** Master prompt do Marcos (Creative Direction: Marcos Vorn, Miami iX): transformar o site num "Hospitality Operations Partner", luminoso e cinematográfico, com 10 capítulos, The Invisible Reveal, The Living Hotel, A Day in Hospitality, Mission: Guest Ready, mapa, Careers próprio e formulário em etapas. Sem inventar dados.

**O que foi feito.** Nova experiência completa em `preview/` (branch `claude/project-thread-rh0w79`), sem tocar na versão da raiz. Documentação técnica, licenças, validação e comparativo em `preview/README.md`.

**Decisões.**
- Paleta do master prompt (Midnight Ocean, Deep Atlantic, Coastal Blue, Warm Sand, Ivory) + **latão #B0925A e prata** tirados do logo original (prédio dourado com órbita prateada), para manter reconhecimento. Diferente da Enso: marfim quente em vez de branco, serifada em vez de Inter, azuis dessaturados em vez de azul vivo.
- Tipografia: **Bodoni Moda** (serifada larga e encorpada, não condensada como a Instrument Serif rejeitada em 03/12) + Manrope + IBM Plex Mono. A orientação antiga "Archivo ExtraBold" foi substituída pelo próprio master prompt; vale só para a versão da raiz.
- Símbolo: evolução do logo original (prédio + órbita) em linha fina. Provisório até o cliente aprovar.
- Dados: usados apenas os publicados no site do cliente (200+ empresas nacionais e 20+ anos, página Clients; 3 escritórios). "30+ marcas" e "supervisão bilíngue" saíram por não estarem publicados. Painel de turnos "ao vivo" removido. Lavanderia não aparece como serviço (só como função em Careers, que já existia).
- Marcas hoteleiras: o site do cliente mostra logos (Hilton, Marriott, Hyatt etc.), mas sem autorização registrada; o preview só fala em "marcas reconhecidas", sem nomes nem logos.
- Fotografia: Unsplash (licença livre), sinalizada como conceitual. Nada de vídeo gerado: storyboards ficam para aprovação de custo.
- Formulários em modo demonstrativo honesto (`preview/assets/js/config.js`).
- Técnica: HTML/CSS/JS puro (sem React/Three), Living Hotel em SVG isométrico, mapa a partir do us-atlas.

**Pendências com o cliente.** Confirmar "200+" e "20+ anos"; autorização de logos de marcas; fotos reais da equipe/propriedades; destino dos formulários; endereços com CEP; se oferecem lavanderia; aprovação do símbolo.

## 03/12/2026
**Pedido inicial.** O Marcos quer um site de serviço "que ainda não existe no mercado, o melhor", porque o cliente não tem identidade visual. Referências que ele passou: site atual (spacecoastservicesmgt.com), a proposta dele em spacecoast1.netlify.app e a Enso (yoenso.com) só como nível de qualidade, nunca para copiar.

**Direção escolhida:** "Launch-ready hospitality". A empresa é da costa espacial da Flórida; cada turno de housekeeping vira uma "missão" (painel de escala ao vivo tipo quadro de partidas, linha do tempo T-24h até T+1, bases como launch sites). Fundo escuro + marfim + laranja de ignição #FF5A1F. Detalhes em `DESIGN.md`.

**Feedbacks do Marcos e o que mudou (em ordem):**
1. Prévia tem que sair por link do GitHub, não Netlify. Criado este repo público e ligado o GitHub Pages.
2. "A fonte tá muito esticada para cima, tem que ser mais encorpada, mais profissional." Trocada a Instrument Serif por **Archivo ExtraBold**, destaque em laranja itálico pesado.
3. "O efeito de sistema solar da home tem que continuar nas telas de baixo, independente da cor." Órbitas fixas na tela com `mix-blend-mode: difference`, girando com a rolagem.
4. "Tem que ser em 3 idiomas: português, inglês e espanhol." Seletor EN · ES · PT, tudo traduzido, idioma salvo no navegador.
5. Pediu "embaralhamento ao subir as telas"; foi feito como letras embaralhando e ele corrigiu: **não é letra, são as seções vindo como cartas de baralho**. Letras removidas; cada seção gruda no topo e a próxima desliza por cima, a de trás encolhe e escurece.

**Fatos do cliente:** Space Coast Services Management, housekeeping hoteleiro e limpeza. Sócios Henrique Alcoforado e Fernando Barros. Escritórios: Melbourne FL (sede), Fort Mill SC, Hoover AL. Telefone +1 (321) 458-5559. Diz atender 200+ empresas e 30+ marcas hoteleiras (Hilton, Marriott, Hyatt...).

**Pendências com o cliente:** fotos reais, tempo de operação ("20+ anos" conflita com rodapé 2022-2025, não usado), destino dos formulários (Netlify Forms, Formspree ou e-mail), vagas abertas, logo definitivo, se o painel de turnos fica ilustrativo.
