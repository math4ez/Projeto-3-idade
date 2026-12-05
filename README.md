# Tecnologia para a Terceira Idade

Site institucional de cursos de tecnologia para a terceira idade, feito com HTML, CSS e JavaScript puros. A ideia é ensinar celular, computador e internet com linguagem simples e recursos de acessibilidade.

**[▶️ Ver o site no ar](https://math4ez.github.io/Projeto-3-idade/)**

![Página inicial — Tecnologia para 3ª idade](docs/screenshots/01-tela-inicial.png)

![Seção de cursos](docs/screenshots/02-cursos.png)

## O que o site tem

- **Barra de acessibilidade**: aumentar/diminuir o tamanho da fonte (A+ / A−), alto contraste e modo leitor.
- **Cursos** (com carga horária e certificado):
  - Celular Básico — 5 horas
  - Computador para Iniciantes — 8,5 horas
  - Internet Segura — 12 horas
  - Programação Básica — 4,4 horas
  - Quiz Interativo
- **Dicas de segurança e uso** em acordeão: como criar uma senha segura, como identificar e-mails falsos, como aumentar o tamanho da letra e como fazer backup de fotos.
- **Depoimentos** de alunos (Maria Silva, João Santos e Ana Oliveira).
- **Recursos úteis** em carrossel, incluindo o quiz interativo.
- **Formulário de contato** e menu mobile.

## Tecnologias

- HTML5, CSS3 e JavaScript (sem frameworks e sem build)
- Font Awesome (ícones) e Google Fonts (Open Sans e Roboto) via CDN
- GitHub Pages para a demo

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

> Para o layout completo é preciso ter internet, porque as fontes e os ícones vêm de CDNs e o logotipo é carregado de um endereço externo.

## Estrutura de arquivos

```text
Projeto-3-idade/
├── index.html   # Estrutura de todas as seções do site
├── style.css    # Estilos e responsividade
├── script.js    # Menu mobile, acordeão de dicas, acessibilidade e modal de cursos
├── LICENSE
└── README.md
```

## Limitações e observações

- **Não há backend.** O formulário de contato apenas simula o envio (mostra um alerta) e a inscrição nos cursos abre um modal — não existe área de aulas nem envio real de dados.
- O **favicon** referenciado no `index.html` (`imagens/favicon.ico`) **não existe no repositório**; o mesmo vale para a pasta `imagens/` inteira. O logotipo e a foto do hero são carregados de um endereço externo (postimg.cc), então somem se esse endereço sair do ar.
- Os cursos são apresentados em cartões informativos; não há videoaulas ou material didático dentro do repositório — o link "Videoaulas Gratuitas" aponta para recursos externos.

## Autor

[Matheus Brasil](https://github.com/math4ez)
