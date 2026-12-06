// Tecnologia para a Terceira Idade — interações do site
// (menu mobile, acordeão de dicas, carrossel de depoimentos, modal de
// cursos, acessibilidade, formulário de contato e animações de rolagem)

document.addEventListener('DOMContentLoaded', function() {
    const reduzirMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // O acesso ao localStorage pode falhar (modo privado, arquivo local).
    // Isso nunca pode quebrar o site.
    function lerPreferencia(chave) {
        try { return localStorage.getItem(chave); } catch (e) { return null; }
    }
    function salvarPreferencia(chave, valor) {
        try { localStorage.setItem(chave, valor); } catch (e) { /* sem salvar */ }
    }

    // Atualizar ano no rodapé
    const anoElemento = document.getElementById('current-year');
    if (anoElemento) anoElemento.textContent = new Date().getFullYear();

    // ============ MENU MOBILE ============
    const menuBtn = document.getElementById('menu-mobile');
    const menu = document.getElementById('menu');

    if (menuBtn && menu) {
        menuBtn.addEventListener('click', function() {
            const isExpanded = this.getAttribute('aria-expanded') === 'true';
            this.setAttribute('aria-expanded', String(!isExpanded));
            menu.classList.toggle('ativo');
        });

        // Fechar menu ao clicar em um link
        menu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', function() {
                menuBtn.setAttribute('aria-expanded', 'false');
                menu.classList.remove('ativo');
            });
        });
    }

    // ============ ACCORDION DE DICAS ============
    const dicasTitulos = document.querySelectorAll('.dica-titulo');

    dicasTitulos.forEach(titulo => {
        titulo.addEventListener('click', function() {
            const dica = this.parentElement;
            const isExpanded = this.getAttribute('aria-expanded') === 'true';
            this.setAttribute('aria-expanded', String(!isExpanded));
            dica.classList.toggle('ativo');

            // Fechar outras dicas abertas
            dicasTitulos.forEach(outroTitulo => {
                if (outroTitulo !== this) {
                    outroTitulo.setAttribute('aria-expanded', 'false');
                    outroTitulo.parentElement.classList.remove('ativo');
                }
            });
        });
    });

    // ============ BOTÃO VOLTAR AO TOPO ============
    const btnTopo = document.getElementById('btn-topo');

    if (btnTopo) {
        window.addEventListener('scroll', function() {
            btnTopo.classList.toggle('visivel', window.scrollY > 300);
        }, { passive: true });

        btnTopo.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: reduzirMovimento ? 'auto' : 'smooth'
            });
        });
    }

    // ============ DADOS DOS CURSOS (conteúdo do modal) ============
    // Antes o modal mostrava o mesmo texto genérico para todos os cursos.
    const CURSOS = {
        'celular-basico': {
            titulo: 'Celular Básico',
            descricao: 'Aprenda a usar o smartphone no dia a dia: ligações, mensagens, fotos e aplicativos, com calma e no seu ritmo.',
            video: {
                titulo: 'Educação Digital Tec+ — apresentação (Serpro)',
                embed: 'https://www.youtube.com/embed/BDzmuDpndJ8'
            },
            topicos: [
                'Ligar, desligar e carregar o celular',
                'Fazer e receber ligações',
                'Enviar mensagens e fotos',
                'Baixar e usar aplicativos',
                'Ajustar volume, brilho e tamanho da letra'
            ],
            duracao: '5 horas',
            formato: 'YouTube • gratuito'
        },
        'computador-iniciantes': {
            titulo: 'Computador para Iniciantes',
            descricao: 'Domine o uso do computador: ligar/desligar, navegar na internet, usar programas básicos.',
            topicos: [
                'Ligar, desligar e usar mouse e teclado',
                'Criar pastas e organizar arquivos',
                'Navegar na internet e pesquisar',
                'Escrever textos e abrir documentos',
                'Imprimir e salvar arquivos'
            ],
            duracao: '8,5 horas',
            formato: 'Udemy • curso pago'
        },
        'internet-segura': {
            titulo: 'Internet Segura',
            descricao: 'Navegue com segurança: identificar golpes, criar senhas seguras, proteger seus dados.',
            topicos: [
                'Como reconhecer golpes e mensagens falsas',
                'Criar senhas fortes e fáceis de lembrar',
                'Proteger seus dados pessoais',
                'Compras e bancos online com segurança',
                'O que fazer se cair em um golpe'
            ],
            duracao: '12 horas',
            formato: 'Fundação Bradesco • gratuito'
        },
        'whatsapp-videochamadas': {
            titulo: 'WhatsApp e Videochamadas',
            descricao: 'Fale com a família todos os dias: mensagens, áudios, fotos, ligações e videochamadas — e aprenda a se proteger de golpes no WhatsApp.',
            topicos: [
                'Baixar e configurar o WhatsApp',
                'Enviar mensagens, áudios e fotos',
                'Fazer ligações e videochamadas',
                'Criar grupos da família',
                'Identificar golpes no WhatsApp'
            ],
            duracao: 'No seu ritmo',
            formato: 'YouTube • gratuito'
        }
    };

    // ============ MODAL DE CURSOS ============
    const modal = document.getElementById('modal-curso');
    const modalTitulo = document.getElementById('modal-titulo');
    const modalConteudo = document.getElementById('modal-conteudo');
    const modalInscrever = document.getElementById('modal-inscrever');
    let ultimoFoco = null;

    function abrirModal(cursoId) {
        if (!modal || !CURSOS[cursoId]) return;
        const curso = CURSOS[cursoId];
        ultimoFoco = document.activeElement;

        modalTitulo.textContent = curso.titulo;
        let conteudoHTML = `
            <p>${curso.descricao}</p>
            <h4>Conteúdo do curso:</h4>
            <ul>
                ${curso.topicos.map(topico => `<li>${topico}</li>`).join('')}
            </ul>
            <p><strong>Duração:</strong> ${curso.duracao}</p>
            <p><strong>Formato:</strong> ${curso.formato}</p>
        `;
        if (curso.video) {
            conteudoHTML += `
                <h4>Vídeo para assistir:</h4>
                <div class="modal-video">
                    <iframe src="${curso.video.embed}" title="${curso.video.titulo}"
                        loading="lazy" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowfullscreen></iframe>
                </div>
                <p>${curso.video.titulo}</p>
            `;
        }
        modalConteudo.innerHTML = conteudoHTML;
        modalInscrever.onclick = function() {
            fecharModal();
            document.getElementById('assunto').value = 'matricula';
            document.getElementById('mensagem').value = `Gostaria de me inscrever no curso ${curso.titulo}`;
            document.getElementById('contato').scrollIntoView({ behavior: reduzirMovimento ? 'auto' : 'smooth' });
            document.getElementById('nome').focus({ preventScroll: true });
        };

        modal.classList.add('ativo');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        modal.querySelector('.modal-fechar').focus();
    }

    function fecharModal() {
        if (!modal) return;
        modal.classList.remove('ativo');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        if (ultimoFoco && ultimoFoco.focus) ultimoFoco.focus();
    }

    if (modal) {
        // Só o botão "Saiba mais" abre o modal. Antes, o seletor pegava
        // também o link "Acessar Curso": clicando nele, o modal abria E
        // uma nova aba abria ao mesmo tempo.
        document.querySelectorAll('button.btn-curso').forEach(botao => {
            botao.addEventListener('click', function() {
                const curso = this.closest('.curso');
                if (curso) abrirModal(curso.dataset.curso);
            });
        });

        // Os links do rodapé também abrem o modal do curso.
        document.querySelectorAll('.footer-cursos a[data-curso]').forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                abrirModal(this.dataset.curso);
            });
        });

        modal.querySelector('.modal-fechar').addEventListener('click', fecharModal);
        modal.addEventListener('click', function(e) {
            if (e.target === this) fecharModal();
        });
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && modal.classList.contains('ativo')) fecharModal();
        });
    }

    // ============ FORMULÁRIO DE CONTATO ============
    const formContato = document.getElementById('form-contato');
    const formMensagem = document.getElementById('form-mensagem');

    function mostrarMensagemForm(texto, tipo) {
        if (!formMensagem) return;
        formMensagem.textContent = texto;
        formMensagem.className = 'form-mensagem ' + tipo;
        formMensagem.hidden = false;
    }

    if (formContato) {
        formContato.addEventListener('submit', function(e) {
            e.preventDefault();

            const nome = document.getElementById('nome').value.trim();
            const email = document.getElementById('email').value.trim();
            const assunto = document.getElementById('assunto').value;
            const mensagem = document.getElementById('mensagem').value.trim();

            if (!nome || nome.length < 3) {
                mostrarMensagemForm('Por favor, escreva seu nome completo (mínimo de 3 letras).', 'erro');
                document.getElementById('nome').focus();
                return;
            }
            if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                mostrarMensagemForm('Por favor, escreva um e-mail válido, como seu@email.com.', 'erro');
                document.getElementById('email').focus();
                return;
            }
            if (!assunto) {
                mostrarMensagemForm('Por favor, escolha um assunto.', 'erro');
                document.getElementById('assunto').focus();
                return;
            }
            if (!mensagem || mensagem.length < 10) {
                mostrarMensagemForm('Por favor, escreva sua mensagem (mínimo de 10 letras).', 'erro');
                document.getElementById('mensagem').focus();
                return;
            }

            // Não há servidor: a mensagem fica registrada neste navegador.
            // Antes, o site mostrava um alerta dizendo que a mensagem tinha
            // sido enviada, o que não era verdade.
            try {
                const salvas = JSON.parse(localStorage.getItem('mensagensContato') || '[]');
                salvas.push({ nome, email, assunto, mensagem, data: new Date().toISOString() });
                localStorage.setItem('mensagensContato', JSON.stringify(salvas));
            } catch (err) { /* demonstração: segue sem salvar */ }

            mostrarMensagemForm(`Obrigado, ${nome}! Sua mensagem foi registrada. Este é um site de demonstração, sem envio por e-mail — responderemos assim que o contato oficial estiver ativo.`, 'sucesso');
            this.reset();
        });
    }

    // ============ CARROSSEL DE DEPOIMENTOS ============
    setupCarrossel({
        carrosselSelector: '.depoimentos-carrossel',
        itemSelector: '.depoimento',
        intervalo: 7000,
        controlesSelector: '.depoimentos-carrossel + .carrossel-controles'
    });

    // ============ FUNÇÃO REUTILIZÁVEL PARA CARROSSÉIS ============
    function setupCarrossel({ carrosselSelector, itemSelector, intervalo, controlesSelector }) {
        const carrossel = document.querySelector(carrosselSelector);
        if (!carrossel) return;

        const items = document.querySelectorAll(`${carrosselSelector} ${itemSelector}`);
        if (items.length === 0) return;

        const controlesContainer = document.querySelector(controlesSelector);
        if (!controlesContainer) return;

        let currentIndex = 0;
        let carrosselInterval = null;
        const indicadores = [];

        // Cria indicadores
        const indicadoresContainer = controlesContainer.querySelector('.carrossel-indicadores') ||
            document.createElement('div');
        if (!controlesContainer.querySelector('.carrossel-indicadores')) {
            indicadoresContainer.classList.add('carrossel-indicadores');
            controlesContainer.insertBefore(indicadoresContainer, controlesContainer.querySelector('.carrossel-next'));
        }

        indicadoresContainer.innerHTML = '';
        items.forEach((_, index) => {
            const indicador = document.createElement('button');
            indicador.setAttribute('aria-label', `Slide ${index + 1}`);
            indicador.setAttribute('data-index', index);
            indicador.classList.add('carrossel-indicador');
            if (index === 0) indicador.classList.add('ativo');
            indicador.addEventListener('click', () => {
                goToSlide(index);
                resetInterval();
            });
            indicadoresContainer.appendChild(indicador);
            indicadores.push(indicador);
        });

        // Função para mudar slide
        function goToSlide(index) {
            items[currentIndex].classList.remove('ativo');
            if (indicadores[currentIndex]) indicadores[currentIndex].classList.remove('ativo');

            currentIndex = (index + items.length) % items.length;

            items[currentIndex].classList.add('ativo');
            if (indicadores[currentIndex]) indicadores[currentIndex].classList.add('ativo');
        }

        // Controles de navegação
        const nextBtn = controlesContainer.querySelector('.carrossel-next');
        const prevBtn = controlesContainer.querySelector('.carrossel-prev');

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                goToSlide(currentIndex + 1);
                resetInterval();
            });
        }

        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                goToSlide(currentIndex - 1);
                resetInterval();
            });
        }

        // Pausar ao interagir (mouse ou teclado) e quando a aba some
        carrossel.addEventListener('mouseenter', pararIntervalo);
        carrossel.addEventListener('mouseleave', iniciarIntervalo);
        controlesContainer.addEventListener('focusin', pararIntervalo);
        controlesContainer.addEventListener('focusout', iniciarIntervalo);
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) pararIntervalo();
            else iniciarIntervalo();
        });

        // Funções auxiliares do carrossel
        function iniciarIntervalo() {
            // Sem rotação automática para quem prefere menos movimento.
            if (reduzirMovimento || carrosselInterval) return;
            carrosselInterval = setInterval(() => {
                goToSlide(currentIndex + 1);
            }, intervalo);
        }

        function pararIntervalo() {
            clearInterval(carrosselInterval);
            carrosselInterval = null;
        }

        function resetInterval() {
            pararIntervalo();
            iniciarIntervalo();
        }

        // Inicia o auto-rotacionar
        iniciarIntervalo();
    }

    // ============ ACESSIBILIDADE ============
    const html = document.documentElement;

    function aplicarTamanhoFonte(tamanho) {
        html.style.fontSize = tamanho + 'px';
        salvarPreferencia('fonteSize', tamanho);
        atualizarBotoesFonte(tamanho);
    }

    function atualizarBotoesFonte(tamanhoAtual) {
        const tamanho = tamanhoAtual || parseFloat(window.getComputedStyle(html).fontSize);
        if (aumentarFonteBtn) aumentarFonteBtn.disabled = tamanho >= 22;
        if (diminuirFonteBtn) diminuirFonteBtn.disabled = tamanho <= 14;
    }

    // Aumentar Fonte
    const aumentarFonteBtn = document.getElementById('aumentar-fonte');
    if (aumentarFonteBtn) {
        aumentarFonteBtn.addEventListener('click', function() {
            const fontSize = parseFloat(window.getComputedStyle(html).fontSize);
            if (fontSize < 22) aplicarTamanhoFonte(fontSize + 1);
        });
    }

    // Diminuir Fonte
    const diminuirFonteBtn = document.getElementById('diminuir-fonte');
    if (diminuirFonteBtn) {
        diminuirFonteBtn.addEventListener('click', function() {
            const fontSize = parseFloat(window.getComputedStyle(html).fontSize);
            if (fontSize > 14) aplicarTamanhoFonte(fontSize - 1);
        });
    }

    // Alto Contraste
    const altoContrasteBtn = document.getElementById('alto-contraste');
    if (altoContrasteBtn) {
        altoContrasteBtn.addEventListener('click', function() {
            document.body.classList.toggle('alto-contraste');
            const isAtivo = document.body.classList.contains('alto-contraste');
            salvarPreferencia('altoContraste', isAtivo);
            this.classList.toggle('ativo', isAtivo);
        });
    }

    // Leitor de Tela: lê um resumo curto da página (título, apresentação e
    // os nomes das seções). Antes, ele lia o texto inteiro do site — vários
    // minutos de leitura robótica, incluindo menus e rodapé.
    const leitorTelaBtn = document.getElementById('leitor-tela');
    if (leitorTelaBtn) {
        leitorTelaBtn.addEventListener('click', function() {
            if (!('speechSynthesis' in window)) {
                mostrarMensagemForm('Leitor de tela não suportado no seu navegador.', 'erro');
                return;
            }

            if (window.speechSynthesis.speaking) {
                window.speechSynthesis.cancel();
                return;
            }

            const partes = [];
            const titulo = document.querySelector('h1');
            if (titulo) partes.push(titulo.textContent.trim());
            document.querySelectorAll('.hero-texto h2, .hero-texto p').forEach(el => partes.push(el.textContent.trim()));
            partes.push('Seções do site:');
            document.querySelectorAll('main section h2').forEach(el => partes.push(el.textContent.trim()));

            const utterance = new SpeechSynthesisUtterance(partes.join('. '));
            utterance.lang = 'pt-BR';
            utterance.rate = 0.9;
            utterance.onend = () => leitorTelaBtn.classList.remove('ativo');
            utterance.onerror = () => leitorTelaBtn.classList.remove('ativo');
            leitorTelaBtn.classList.add('ativo');
            window.speechSynthesis.speak(utterance);
        });
    }

    // Restaurar preferências ao carregar a página
    (function restaurarPreferencias() {
        const savedSize = lerPreferencia('fonteSize');
        if (savedSize) {
            const tamanho = parseFloat(savedSize);
            if (Number.isFinite(tamanho) && tamanho >= 14 && tamanho <= 22) {
                html.style.fontSize = tamanho + 'px';
            }
        }
        atualizarBotoesFonte();

        if (lerPreferencia('altoContraste') === 'true') {
            document.body.classList.add('alto-contraste');
            if (altoContrasteBtn) altoContrasteBtn.classList.add('ativo');
        }
    })();

    // ============ ROLAGEM SUAVE PARA LINKS INTERNOS ============
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            // Links do rodapé com data-curso abrem o modal, não rolam a página.
            if (this.hasAttribute('data-curso')) return;
            const href = this.getAttribute('href');

            if (href !== '#' && href !== '#!') {
                const targetElement = document.querySelector(href);
                if (targetElement) {
                    e.preventDefault();

                    const header = document.querySelector('header');
                    const headerHeight = header ? header.offsetHeight : 0;
                    const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - headerHeight;

                    window.scrollTo({
                        top: targetPosition,
                        behavior: reduzirMovimento ? 'auto' : 'smooth'
                    });

                    // Leva o foco do teclado junto com a rolagem
                    targetElement.setAttribute('tabindex', '-1');
                    targetElement.focus({ preventScroll: true });

                    if (history.pushState) {
                        history.pushState(null, null, href);
                    } else {
                        location.hash = href;
                    }
                }
            }
        });
    });

    // ============ ANIMAÇÕES AO ROLAR A PÁGINA ============
    const elementosAnimar = document.querySelectorAll('.beneficio, .curso, .aula, .plano, .recurso-card, .dica');
    if (reduzirMovimento || !('IntersectionObserver' in window)) {
        elementosAnimar.forEach(el => el.classList.add('fade-in'));
    } else {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });
        elementosAnimar.forEach(el => observer.observe(el));
    }
});

// ============ AULAS, QUIZ, GLOSSÁRIO E PLANOS (versão comercial) ============
document.addEventListener('DOMContentLoaded', function() {
    const reduzirMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function lerJSON(chave, padrao) {
        try {
            const valor = JSON.parse(localStorage.getItem(chave) || 'null');
            return valor === null ? padrao : valor;
        } catch (e) { return padrao; }
    }
    function salvarJSON(chave, valor) {
        try { localStorage.setItem(chave, JSON.stringify(valor)); } catch (e) { /* sem salvar */ }
    }

    // ---------- DADOS DAS AULAS ----------
    const AULAS = {
        'whatsapp-mensagem': {
            titulo: 'Mandar mensagem no WhatsApp',
            passos: [
                { titulo: 'Abra o WhatsApp', texto: 'Procure o ícone verde com um telefone branco na tela do celular e toque nele uma vez.' },
                { titulo: 'Escolha com quem falar', texto: 'Toque na aba Conversas e depois no nome da pessoa. Se o nome não aparecer, toque no botão verde de nova conversa e procure o nome.' },
                { titulo: 'Escreva sua mensagem', texto: 'Toque na caixa embaixo, onde está escrito "Mensagem". Digite com calma — se errar uma letra, toque no botão de apagar do teclado.' },
                { titulo: 'Envie a mensagem', texto: 'Toque na setinha verde ao lado da caixa. Um tique cinza quer dizer que foi enviada; dois tiques azuis, que a pessoa já leu.' },
                { titulo: 'Mande uma foto', texto: 'Toque no clipe de papel (ou no sinal de +) e depois em Galeria. Escolha a foto e toque na setinha verde para enviar.' },
                { titulo: 'Mande um áudio', texto: 'Segure o botão do microfone, fale e solte para enviar. Se quiser cancelar, arraste o dedo para a esquerda sem soltar.' }
            ],
            dicaFinal: 'Pratique com alguém da família. Errar faz parte — nada que você fizer aqui vai quebrar o celular.'
        },
        'videochamada': {
            titulo: 'Fazer uma videochamada',
            passos: [
                { titulo: 'Abra o WhatsApp', texto: 'Procure o ícone verde com um telefone branco na tela do celular e toque nele uma vez.' },
                { titulo: 'Escolha a pessoa', texto: 'Toque no nome da pessoa com quem você quer falar.' },
                { titulo: 'Toque no ícone da câmera', texto: 'No alto da tela, ao lado do telefone, há uma câmerazinha. Toque nela para ligar com vídeo.' },
                { titulo: 'Espere a pessoa atender', texto: 'Você vai se ver em um quadradinho no canto da tela. Fale normalmente, como se a pessoa estivesse na sua frente.' },
                { titulo: 'Para encerrar, toque no botão vermelho', texto: 'O botão vermelho com o desenho de um telefone é o de desligar. Toque nele quando terminar a conversa.' }
            ],
            dicaFinal: 'Antes de ligar, confira se você está em um lugar com boa luz — assim a outra pessoa vê você bem.'
        },
        'identificar-golpe': {
            titulo: 'Identificar um golpe',
            passos: [
                { titulo: 'Desconfie de urgência', texto: '"Sua conta será bloqueada hoje!" — golpistas usam pressa para você não pensar. Mensagem oficial nunca tem esse tom.' },
                { titulo: 'Olhe quem mandou', texto: 'Toque no nome ou no número de quem enviou. Se for um número desconhecido se passando por banco ou por um familiar, desconfie.' },
                { titulo: 'Não clique em links', texto: 'Nunca toque em links de mensagens suspeitas, mesmo que pareçam do banco. O banco nunca manda link por WhatsApp.' },
                { titulo: 'Não passe códigos', texto: 'Ninguém de banco, operadora ou parente vai pedir o código que chega por SMS. Esse código é como uma senha: quem tem ele entra na sua conta.' },
                { titulo: 'O que fazer', texto: 'Não responda, apague a mensagem e avise um familiar. Se você já clicou ou passou algum dado, ligue para o banco na hora.' }
            ],
            dicaFinal: 'Na dúvida, não faça nada na hora: mostre a mensagem para alguém de confiança antes de responder.'
        }
    };

    // ---------- PROGRESSO DO ALUNO ----------
    const CHAVE_AULAS = 'aulasConcluidas3idade';
    const CHAVE_QUIZ = 'quizMelhor3idade';

    function aulasConcluidas() { return lerJSON(CHAVE_AULAS, []); }

    function renderizarProgresso() {
        const concluidas = aulasConcluidas();
        const total = Object.keys(AULAS).length;
        const texto = document.getElementById('progresso-texto');
        const barra = document.getElementById('progresso-barra');
        const preenchimento = document.getElementById('progresso-preenchimento');
        if (texto) texto.textContent = `${concluidas.length} de ${total} aulas concluídas`;
        if (barra) barra.setAttribute('aria-valuenow', String(concluidas.length));
        if (preenchimento) preenchimento.style.width = `${(concluidas.length / total) * 100}%`;

        document.querySelectorAll('.aula').forEach(card => {
            const id = card.dataset.aula;
            const estado = card.querySelector('[data-estado]');
            const botao = card.querySelector('[data-abrir-aula]');
            if (!estado || !botao) return;
            if (concluidas.includes(id)) {
                estado.textContent = 'Concluída ✓';
                estado.classList.add('concluida');
                botao.textContent = 'Rever aula';
            } else {
                estado.textContent = 'Não iniciada';
                estado.classList.remove('concluida');
                botao.textContent = 'Começar aula';
            }
        });

        const melhor = lerJSON(CHAVE_QUIZ, null);
        const melhorEl = document.getElementById('quiz-melhor');
        if (melhorEl) {
            melhorEl.textContent = melhor === null
                ? 'Sua melhor pontuação: ainda não fez o quiz.'
                : `Sua melhor pontuação: ${melhor} de 6 acertos.`;
        }
    }

    // ---------- MODAL DA AULA ----------
    const modalAula = document.getElementById('modal-aula');
    const aulaTitulo = document.getElementById('aula-titulo');
    const aulaContador = document.getElementById('aula-contador');
    const aulaPreenchimento = document.getElementById('aula-progresso-preenchimento');
    const aulaConteudo = document.getElementById('aula-conteudo');
    const btnAnterior = document.getElementById('aula-anterior');
    const btnProximo = document.getElementById('aula-proximo');
    const btnImprimir = document.getElementById('aula-imprimir');
    let aulaAtual = null;
    let passoAtual = 0;
    let ultimoFocoAula = null;
    let naTelaDeConclusao = false;

    function mostrarPasso() {
        const aula = AULAS[aulaAtual];
        const passo = aula.passos[passoAtual];
        naTelaDeConclusao = false;
        aulaContador.textContent = `Passo ${passoAtual + 1} de ${aula.passos.length}`;
        aulaPreenchimento.style.width = `${((passoAtual + 1) / aula.passos.length) * 100}%`;
        aulaConteudo.innerHTML = `<h4>${passo.titulo}</h4><p>${passo.texto}</p>`;
        btnAnterior.disabled = passoAtual === 0;
        btnProximo.textContent = passoAtual === aula.passos.length - 1 ? 'Concluir aula' : 'Próximo passo';
    }

    function abrirAula(id) {
        if (!modalAula || !AULAS[id]) return;
        aulaAtual = id;
        passoAtual = 0;
        ultimoFocoAula = document.activeElement;
        aulaTitulo.textContent = AULAS[id].titulo;
        btnImprimir.hidden = false;
        mostrarPasso();
        modalAula.classList.add('ativo');
        modalAula.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        modalAula.querySelector('.modal-fechar').focus();
    }

    function fecharAula() {
        if (!modalAula) return;
        modalAula.classList.remove('ativo');
        modalAula.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        if (ultimoFocoAula && ultimoFocoAula.focus) ultimoFocoAula.focus();
    }

    function concluirAula() {
        const concluidas = aulasConcluidas();
        if (!concluidas.includes(aulaAtual)) {
            concluidas.push(aulaAtual);
            salvarJSON(CHAVE_AULAS, concluidas);
        }
        renderizarProgresso();
        const aula = AULAS[aulaAtual];
        aulaContador.textContent = 'Aula concluída ✓';
        aulaPreenchimento.style.width = '100%';
        aulaConteudo.innerHTML = `<h4>Muito bem!</h4><p>Você terminou a aula "${aula.titulo}".</p><p><strong>Dica para lembrar:</strong> ${aula.dicaFinal}</p>`;
        btnAnterior.disabled = true;
        btnProximo.textContent = 'Fazer o quiz';
        naTelaDeConclusao = true;
        btnImprimir.hidden = false;
    }

    if (modalAula) {
        document.querySelectorAll('[data-abrir-aula]').forEach(botao => {
            botao.addEventListener('click', () => abrirAula(botao.dataset.abrirAula));
        });
        btnAnterior.addEventListener('click', () => {
            if (passoAtual > 0) { passoAtual--; mostrarPasso(); }
        });
        btnProximo.addEventListener('click', () => {
            if (naTelaDeConclusao) {
                fecharAula();
                document.getElementById('quiz').scrollIntoView({ behavior: reduzirMovimento ? 'auto' : 'smooth' });
                document.getElementById('quiz-comecar').focus({ preventScroll: true });
                return;
            }
            const aula = AULAS[aulaAtual];
            if (passoAtual === aula.passos.length - 1) concluirAula();
            else { passoAtual++; mostrarPasso(); }
        });
        btnImprimir.addEventListener('click', () => window.print());
        modalAula.querySelector('.modal-fechar').addEventListener('click', fecharAula);
        modalAula.addEventListener('click', e => { if (e.target === modalAula) fecharAula(); });
        document.addEventListener('keydown', e => {
            if (e.key === 'Escape' && modalAula.classList.contains('ativo')) fecharAula();
        });
    }

    // ---------- QUIZ ----------
    const PERGUNTAS = [
        {
            pergunta: 'Você recebe uma mensagem dizendo que sua conta do banco será bloqueada hoje se você não clicar em um link. O que fazer?',
            opcoes: ['Clicar no link rapidinho para não bloquear', 'Não clicar, apagar a mensagem e avisar um familiar', 'Responder pedindo mais informações'],
            correta: 1,
            explicacao: 'Bancos nunca mandam link por WhatsApp, e pressa é o principal sinal de golpe. Não clique, apague e avise alguém de confiança.'
        },
        {
            pergunta: 'Como você sabe que a pessoa leu sua mensagem no WhatsApp?',
            opcoes: ['A mensagem some da tela', 'Aparecem dois tiques azuis', 'O celular vibra'],
            correta: 1,
            explicacao: 'Um tique cinza quer dizer que foi enviada, dois cinzas que foi entregue, e dois azuis que a pessoa já leu.'
        },
        {
            pergunta: 'Para mandar um áudio no WhatsApp, o que você faz?',
            opcoes: ['Escrevo a palavra "áudio"', 'Seguro o botão do microfone, falo e solto', 'Ligo para a pessoa'],
            correta: 1,
            explicacao: 'Segure o microfone, fale e solte para enviar. Para cancelar, arraste o dedo para a esquerda sem soltar.'
        },
        {
            pergunta: 'Para aumentar o tamanho da letra no celular, onde você procura?',
            opcoes: ['Na loja de aplicativos', 'Em Configurações, depois Acessibilidade', 'No botão de ligar e desligar'],
            correta: 1,
            explicacao: 'Em Configurações > Acessibilidade > Tamanho da Fonte você ajusta a letra do jeito que fica bom para você.'
        },
        {
            pergunta: 'Qual é a forma mais segura de guardar suas fotos?',
            opcoes: ['Só na galeria do celular', 'Em dois lugares: no celular e na nuvem (Google Fotos ou iCloud)', 'Imprimindo todas as fotos'],
            correta: 1,
            explicacao: 'Com o backup na nuvem, suas fotos ficam seguras mesmo se o celular quebrar ou for perdido.'
        },
        {
            pergunta: 'Alguém que você não conhece liga dizendo ser do banco e pede o código que chegou por SMS. O que fazer?',
            opcoes: ['Passar o código, pois é do banco', 'Passar só os três primeiros números', 'Não passar o código e desligar'],
            correta: 2,
            explicacao: 'O código do SMS é como uma senha: quem tem ele entra na sua conta. Banco nenhum pede código por telefone.'
        }
    ];

    const quizInicio = document.getElementById('quiz-inicio');
    const quizPerguntaEl = document.getElementById('quiz-pergunta');
    const quizContador = document.getElementById('quiz-contador');
    const quizPreenchimento = document.getElementById('quiz-progresso-preenchimento');
    const quizEnunciado = document.getElementById('quiz-enunciado');
    const quizOpcoes = document.getElementById('quiz-opcoes');
    const quizFeedback = document.getElementById('quiz-feedback');
    const quizProxima = document.getElementById('quiz-proxima');
    const quizResultado = document.getElementById('quiz-resultado');
    let perguntaAtual = 0;
    let acertos = 0;

    function mostrarPergunta() {
        const p = PERGUNTAS[perguntaAtual];
        quizContador.textContent = `Pergunta ${perguntaAtual + 1} de ${PERGUNTAS.length}`;
        quizPreenchimento.style.width = `${(perguntaAtual / PERGUNTAS.length) * 100}%`;
        quizEnunciado.textContent = p.pergunta;
        quizFeedback.hidden = true;
        quizProxima.hidden = true;
        quizOpcoes.innerHTML = '';
        p.opcoes.forEach((opcao, i) => {
            const botao = document.createElement('button');
            botao.type = 'button';
            botao.className = 'quiz-opcao';
            botao.textContent = opcao;
            botao.addEventListener('click', () => responder(i, botao));
            quizOpcoes.appendChild(botao);
        });
    }

    function responder(indice, botaoClicado) {
        const p = PERGUNTAS[perguntaAtual];
        quizOpcoes.querySelectorAll('button').forEach(b => { b.disabled = true; });
        botaoClicado.classList.add(indice === p.correta ? 'certa' : 'errada');
        quizOpcoes.querySelectorAll('button')[p.correta].classList.add('certa');
        if (indice === p.correta) acertos++;
        quizFeedback.textContent = (indice === p.correta ? 'Correto! ' : 'Não foi dessa vez. ') + p.explicacao;
        quizFeedback.className = 'quiz-feedback ' + (indice === p.correta ? 'acerto' : 'erro');
        quizFeedback.hidden = false;
        quizProxima.textContent = perguntaAtual === PERGUNTAS.length - 1 ? 'Ver resultado' : 'Próxima pergunta';
        quizProxima.hidden = false;
        quizProxima.focus();
    }

    function mostrarResultado() {
        quizPerguntaEl.hidden = true;
        quizResultado.hidden = false;
        document.getElementById('quiz-pontuacao').textContent = `Você acertou ${acertos} de ${PERGUNTAS.length}!`;
        document.getElementById('quiz-mensagem').textContent =
            acertos === PERGUNTAS.length ? 'Perfeito! Você já sabe se virar com segurança.' :
            acertos >= 4 ? 'Muito bem! Revise as aulas das perguntas que errou e refaça quando quiser.' :
            'Um bom começo! Faça as aulas gratuitas e tente o quiz de novo — você vai melhorar rapidinho.';
        const melhor = lerJSON(CHAVE_QUIZ, 0);
        if (acertos > melhor) salvarJSON(CHAVE_QUIZ, acertos);
        renderizarProgresso();
    }

    const btnComecar = document.getElementById('quiz-comecar');
    if (btnComecar) {
        btnComecar.addEventListener('click', () => {
            perguntaAtual = 0;
            acertos = 0;
            quizInicio.hidden = true;
            quizResultado.hidden = true;
            quizPerguntaEl.hidden = false;
            mostrarPergunta();
        });
        quizProxima.addEventListener('click', () => {
            if (perguntaAtual === PERGUNTAS.length - 1) mostrarResultado();
            else { perguntaAtual++; mostrarPergunta(); }
        });
        document.getElementById('quiz-refazer').addEventListener('click', () => {
            perguntaAtual = 0;
            acertos = 0;
            quizResultado.hidden = true;
            quizPerguntaEl.hidden = false;
            mostrarPergunta();
        });
    }

    // ---------- GLOSSÁRIO ----------
    const TERMOS = [
        { termo: 'Aplicativo (app)', definicao: 'Programa do celular. WhatsApp, YouTube e o aplicativo do banco são aplicativos.' },
        { termo: 'Wi-Fi', definicao: 'Internet sem fio. Quando o celular está no Wi-Fi, você usa a internet de casa sem gastar os dados do plano.' },
        { termo: 'Dados móveis', definicao: 'A internet do seu plano de celular, que funciona fora de casa. Quando acaba, a internet fica lenta ou para.' },
        { termo: 'Senha', definicao: 'Código secreto que só você sabe e que protege suas contas. Nunca compartilhe com ninguém.' },
        { termo: 'Nuvem', definicao: 'Um lugar na internet onde suas fotos e arquivos ficam guardados, mesmo se o celular quebrar ou for perdido.' },
        { termo: 'Link', definicao: 'Um endereço na internet. Tocar em um link abre uma página ou um aplicativo. Cuidado com links de estranhos.' },
        { termo: 'Vírus', definicao: 'Um programa maldoso que pode roubar dados ou estragar o celular. Evite baixar aplicativos fora da loja oficial.' },
        { termo: 'Atualização', definicao: 'Uma melhoria do aplicativo ou do celular. Manter atualizado deixa tudo mais seguro.' },
        { termo: 'Tela inicial', definicao: 'A primeira tela do celular, onde ficam os ícones dos aplicativos.' },
        { termo: 'Notificação', definicao: 'Um aviso que aparece no alto da tela, como uma mensagem nova ou uma ligação perdida.' },
        { termo: 'Videochamada', definicao: 'Uma ligação em que você vê e ouve a outra pessoa ao mesmo tempo, como uma conversa cara a cara.' },
        { termo: 'Grupo', definicao: 'Uma conversa com várias pessoas ao mesmo tempo no WhatsApp, como o grupo da família.' },
        { termo: 'Backup', definicao: 'Uma cópia de segurança das suas fotos e conversas, guardada na nuvem ou no computador.' },
        { termo: 'Navegador', definicao: 'O aplicativo que abre sites na internet, como o Chrome ou o Safari.' }
    ];

    const glossarioLista = document.getElementById('glossario-lista');
    const glossarioBusca = document.getElementById('glossario-pesquisa');
    const glossarioVazio = document.getElementById('glossario-vazio');

    function normalizar(texto) {
        return texto.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
    }

    function renderizarGlossario(filtro) {
        const busca = normalizar(filtro || '');
        glossarioLista.innerHTML = '';
        let encontrados = 0;
        TERMOS.forEach(item => {
            if (busca && !normalizar(item.termo + ' ' + item.definicao).includes(busca)) return;
            encontrados++;
            const card = document.createElement('article');
            card.className = 'termo';
            card.innerHTML = `<h3>${item.termo}</h3><p>${item.definicao}</p>`;
            glossarioLista.appendChild(card);
        });
        glossarioVazio.hidden = encontrados !== 0;
    }

    if (glossarioLista) {
        renderizarGlossario('');
        glossarioBusca.addEventListener('input', () => renderizarGlossario(glossarioBusca.value));
    }

    // ---------- PLANOS: LEVAM AO FORMULÁRIO JÁ PREENCHIDO ----------
    document.querySelectorAll('[data-plano]').forEach(botao => {
        botao.addEventListener('click', () => {
            const plano = botao.dataset.plano;
            const assunto = document.getElementById('assunto');
            const mensagem = document.getElementById('mensagem');
            if (assunto) assunto.value = 'matricula';
            if (mensagem) mensagem.value = `Tenho interesse no plano ${plano}. Gostaria de mais informações sobre como começar.`;
            document.getElementById('contato').scrollIntoView({ behavior: reduzirMovimento ? 'auto' : 'smooth' });
            document.getElementById('nome').focus({ preventScroll: true });
        });
    });

    renderizarProgresso();
});
