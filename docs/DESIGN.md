# Space Coast Services Management · Identidade visual e decisões

## Conceito: "Launch-ready hospitality"
A Space Coast nasceu na costa espacial da Flórida (Melbourne, FL) e vive de colocar equipes de housekeeping em hotéis no horário exato. O site trata cada turno como uma missão: contagem regressiva, painel de escala ao vivo, bases como "launch sites".

## Por que é diferente da Enso (yoenso.com)
| Enso | Space Coast |
|---|---|
| Fundo branco | Fundo escuro "noite de lançamento" + seções marfim e laranja |
| Inter em tudo | Archivo ExtraBold (títulos) + Geist (texto) + Geist Mono (detalhes) |
| Azul #0B6FD6 | Laranja de ignição #FF5A1F |
| Seções numeradas em grade | Layout editorial assimétrico, painel ao vivo, planta interativa |
| Um público | Dois caminhos na primeira tela: Hotéis e Vagas |

## Paleta
| Token | Hex | Uso |
|---|---|---|
| night | #0D1014 | Fundo principal |
| night-2 | #14181E | Cards, seção de cobertura |
| ivory | #F3EDE2 | Texto em fundo escuro, seções claras |
| ink | #14171C | Texto em fundo claro |
| ignite | #FF5A1F | Acento, CTAs, seção de vagas |
| signal | #7FD1A8 | Status "on site", indicador ao vivo |
| sand | #CFC4B2 | Rótulos secundários |
| muted | #8C9099 | Texto de apoio |

## Tipografia
- Títulos: Archivo 700–800, encorpada e de largura normal, com itálico em laranja para a palavra-chave. (Trocada em 03/12: a Instrument Serif ficou condensada demais para o Marcos.)
- Texto: Geist 400/500.
- Rótulos, horários, coordenadas: Geist Mono em caixa alta, espaçamento 0.08em.

## Logo (provisório)
Órbita inclinada em marfim + núcleo laranja + satélite. Wordmark "SPACE COAST" com "SERVICES MGT." em mono.

## Seções da home
1. Hero: título, dois caminhos (hotel / candidato) e painel de turnos (dados de exemplo).
2. Faixa de marcas hoteleiras (texto, sem logos).
3. Números: 200+ empresas, 30+ marcas, 3 estados, EN/ES.
4. Serviços por área com planta interativa do hotel.
5. "How a shift launches": linha do tempo T-24h até T+1.
6. Frase de marca.
7. Cobertura: Melbourne FL (HQ), Fort Mill SC, Hoover AL.
8. Vagas: candidatura rápida.
9. Pedido de equipe para hotéis.
10. Rodapé.

## Pendências com o cliente
- Fotos reais das equipes e propriedades (hoje o site é 100% tipográfico/gráfico).
- Confirmar cargos abertos, prazo de resposta do RH e se há oferta de lavanderia.
- Confirmar o tempo de operação ("20+ anos" no site atual conflita com "2022-2025" no rodapé), por isso não foi usado.
- O painel de turnos usa dados de exemplo; decidir se fica ilustrativo ou se mostra dados reais.
- Formulários estão prontos para Netlify Forms; no GitHub Pages eles só mostram a confirmação. Definir destino (Netlify, Formspree ou e-mail).
- Logo definitivo.

## Movimento (03/12)
- Sistema solar fixo: órbitas e planetas ficam fixos na tela em todas as seções, com `mix-blend-mode: difference`, então aparecem em qualquer cor de fundo (escuro, marfim ou laranja). Giram devagar conforme a rolagem.
- Seções em cartas: cada seção é uma "carta" que gruda no topo quando termina, e a próxima desliza por cima, enquanto a de trás encolhe um pouco e escurece. Desligado para quem usa "reduzir movimento". (O embaralhamento de letras foi removido a pedido do Marcos.)

## Idiomas
Inglês (padrão), espanhol e português, com seletor EN · ES · PT no topo. A escolha fica salva no navegador do visitante.
