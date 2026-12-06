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
        modalConteudo.innerHTML = `
            <p>${curso.descricao}</p>
            <h4>Conteúdo do curso:</h4>
            <ul>
                ${curso.topicos.map(topico => `<li>${topico}</li>`).join('')}
            </ul>
            <p><strong>Duração:</strong> ${curso.duracao}</p>
            <p><strong>Formato:</strong> ${curso.formato}</p>
        `;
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
    const elementosAnimar = document.querySelectorAll('.beneficio, .curso, .recurso-card, .dica');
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
