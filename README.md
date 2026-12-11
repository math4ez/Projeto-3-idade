# Tecnologia para a Terceira Idade

Site institucional de cursos de tecnologia para a terceira idade, feito com HTML, CSS e JavaScript puros. A ideia é ensinar celular, computador e internet com linguagem simples e recursos de acessibilidade.

**[▶️ Ver o site no ar](https://math4ez.github.io/Projeto-3-idade/)**

![Página inicial — Tecnologia para 3ª idade](docs/screenshots/01-tela-inicial.png)

![Aulas gratuitas com progresso](docs/screenshots/02-aulas.png)

![Planos](docs/screenshots/03-planos.png)

## O que o site tem

O site tem 8 seções, diretas e sem enrolação:

- **Aulas gratuitas no site**: 3 aulas passo a passo (mandar mensagem no WhatsApp, fazer videochamada, identificar um golpe), com progresso salvo no navegador e opção de imprimir a aula. No fim da seção, uma lista compacta "Quer se aprofundar?" com 4 cursos externos.
- **Quiz no site**: 6 perguntas com explicação imediata a cada resposta e melhor pontuação salva.
- **Depoimentos** de alunos (Maria Silva, João Santos e Ana Oliveira), com avatares de iniciais.
- **Glossário com busca**: 14 termos de tecnologia explicados em linguagem simples.
- **Planos**: Aula avulsa, Mensal e Para instituições, com garantia de 7 dias; o botão de cada plano leva ao formulário já preenchido com o plano escolhido.
- **Ajuda**: dicas rápidas, problemas comuns (celular sem internet, senha esquecida, celular travado, sem espaço) e perguntas frequentes — tudo em um só lugar.
- **Barra de acessibilidade**: aumentar/diminuir o tamanho da fonte (A+ / A−, com limite e sem alertas), alto contraste e modo leitor (lê um resumo curto da página, não o site inteiro).
- **Formulário de contato** com validação e mensagem de retorno na própria página (sem `alert`) e menu mobile.

## Tecnologias

- HTML5, CSS3 e JavaScript (sem frameworks e sem build)
- Font Awesome (ícones) e Google Fonts (Open Sans e Roboto) via CDN
- GitHub Pages para a demo
- Foto do hero otimizada no repositório (`imagens/hero.jpg`, 120 KB — era 2,4 MB externa)

## Como rodar localmente

Não precisa instalar nada. Basta abrir o arquivo no navegador:

```bash
git clone https://github.com/math4ez/Projeto-3-idade.git
cd Projeto-3-idade
```

Depois abra `index.html` no navegador — ou, se preferir, suba um servidor local:

```bash
python3 -m http.server 8000
# abra http://localhost:8000
```

> Para o layout completo é preciso ter internet, porque as fontes e os ícones vêm de CDNs e o logotipo é carregado de um endereço externo. Sem internet o site continua funcionando: os botões do carrossel e de voltar ao topo usam caracteres (‹ › ↑) em vez de depender dos ícones.

## Estrutura de arquivos

```text
Projeto-3-idade/
├── index.html   # Estrutura de todas as seções do site
├── style.css    # Estilos e responsividade
├── script.js    # Menu mobile, acordeão de dicas, acessibilidade e modal de cursos
├── imagens/
│   └── hero.jpg # Foto do hero otimizada (120 KB)
├── LICENSE
└── README.md
```

## Versão comercial (dez/2026)

O site virou um produto usável e vendável, não só uma vitrine: aulas gratuitas de verdade dentro do site (passo a passo com progresso salvo e impressão), quiz próprio com feedback e pontuação, glossário com busca, planos com garantia e formulário pré-preenchido, seção "Deu problema?" e FAQ. Os preços dos planos (R$ 49 / R$ 149 / R$ 499) e a garantia de 7 dias são sugestões para ajustar com os valores reais do negócio.

## Simplificação da interface (dez/2026)

O site tinha 13 seções e muito texto. Virou 8, com textos curtos e diretos:

- **Removidas:** Benefícios (texto genérico), Cursos (duplicava as Aulas) e Recursos Úteis (o quiz e o dicionário já existem no site). Os 4 cursos externos viraram uma lista compacta "Quer se aprofundar?" no fim das Aulas.
- **Fundidas:** Dicas, "Deu problema?" e Perguntas frequentes viraram uma só seção, Ajuda, em 3 subgrupos. Duas dicas repetidas (aumentar a letra e backup) foram cortadas — o conteúdo já existe na barra de acessibilidade e no quiz.
- **Textos cortados:** hero, aulas, quiz, planos, glossário e contato reescritos de forma direta, sem rodeios.
- **Design:** paleta unificada em uma só cor de destaque (verde da marca, antes azul + verde misturados), seções mais enxutas (menos espaçamento), `scroll-margin` para a âncora não ficar escondida atrás do cabeçalho fixo, barra de acessibilidade mais compacta no celular e código morto removido (modal de cursos, CSS das seções excluídas).

## Correções (dez/2026)

- **Redundância removida:** o hero tinha um quadro "Recursos Úteis" em carrossel que duplicava a seção "Recursos Úteis" da página; o botão "Quiz interativo" do hero apontava para a seção errada.
- **Prévias em branco:** os cartões de recursos embutiam os sites em `iframe`, mas CodePen e Curso em Vídeo bloqueiam incorporação (`X-Frame-Options: SAMEORIGIN`) — as prévias apareciam vazias. Os iframes foram removidos e os cartões agora têm um cabeçalho com ícone; o quiz aponta para a demo própria no GitHub Pages.
- **"Acessar Curso" abria o modal junto:** o seletor do modal pegava também os links de acesso, então clicar abria o modal E uma nova aba. Agora só o botão "Saiba mais" abre o modal, e o modal mostra o conteúdo de verdade de cada curso (antes era o mesmo texto genérico para os quatro). Os links de cursos do rodapé estavam mortos (`href="#"`) e agora abrem o modal do curso.
- **Curso fora do tema:** "Programação Básica" foi trocado por "WhatsApp e Videochamadas", muito mais útil para o público do site. Os selos "Certificado" em todos os cursos eram falsos (a playlist do YouTube não dá certificado): agora cada curso mostra a fonte e se é gratuito ou pago.
- **Depoimentos:** os três usavam a mesma imagem genérica de "usuário", com textos alternativos descrevendo fotos que não existiam; um deles citava um curso ("Celular Avançado") que não existe no site. Agora são avatares com as iniciais e o curso correto.
- **Formulário:** tinha atributo `netlify` (o site está no GitHub Pages, não no Netlify) e mentia com um `alert` dizendo que a mensagem tinha sido enviada. Agora valida na página, mostra o erro/sucesso em texto e registra a mensagem no navegador, avisando que é uma demonstração.
- **Modal:** não fechava com Esc, não devolvia o foco e mantinha `aria-hidden="true"` mesmo aberto (leitores de tela o ignoravam). Corrigido, com trava de rolagem do fundo.
- **CSS quebrado:** havia "Copy" solto no meio de três media queries (resto de cópia), que anulava as regras de responsividade seguintes; o bloco `.recursos-box` estava duplicado; `.btn-curso` tinha duas definições conflitantes; e o menu mobile tinha duas implementações brigando (dropdown por `display` e menu fixo por `left: -100%`). Tudo limpo e unificado.
- **Erros de console:** o favicon apontava para arquivos que não existiam e o site tentava registrar um service worker (`/sw.js`) que também não existe. O favicon agora é um SVG embutido e o registro do service worker foi removido.
- **Acessibilidade:** os botões A+/A− usavam `alert` ao bater no limite (agora ficam desativados); o "Leitor" lia o site inteiro, incluindo menus e rodapé (agora lê um resumo curto); o carrossel girava sozinho sem respeitar `prefers-reduced-motion` nem pausa por teclado; as animações de rolagem usavam `scroll` sem limitação (agora usam `IntersectionObserver`).
- **Leitura:** o texto dos cursos era justificado (espaços irregulares, ruim para a terceira idade) — agora alinhado à esquerda. Foto do hero: 2,4 MB externa → 120 KB no repositório.
- Contato: removidos o endereço falso ("Rua Exemplo, 123") e os ícones de redes sociais que levavam para lugar nenhum (`href="#"`).

## Limitações e observações

- **Não há backend.** O formulário de contato registra a mensagem só neste navegador e a inscrição nos cursos abre um modal — não existe área de aulas nem envio real de dados.
- Os cursos são apresentados em cartões informativos; não há videoaulas ou material didático dentro do repositório — os links apontam para recursos externos gratuitos ou pagos, conforme indicado em cada cartão.
- Os dados de contato (telefone e e-mail) são exemplos e precisam ser trocados pelos reais.

## Autor

[Matheus Brasil](https://github.com/math4ez)

## Licença

© 2026 Matheus Brasil. Todos os direitos reservados. Este código é disponibilizado apenas para visualização no portfólio; não é permitido copiar, usar, modificar ou redistribuir sem autorização prévia.
