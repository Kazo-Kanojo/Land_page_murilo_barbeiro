document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Lógica do Menu Mobile (Hambúrguer) ---
    const menuToggle = document.querySelector('#mobile-menu');
    const navLinks = document.querySelector('.nav-links');
    const links = document.querySelectorAll('.nav-links li a');

    // Alternar o menu ao clicar no hambúrguer
    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('is-active');
        navLinks.classList.toggle('active');
    });

    // Fechar o menu automaticamente ao clicar num link
    links.forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('is-active');
            navLinks.classList.remove('active');
        });
    });


    // --- 2. Lógica das Animações de Scroll (Fade In) ---
    // Selecionamos os elementos que queremos animar
    const elementsToAnimate = document.querySelectorAll('.card, .portfolio-item, .about-text, .section-title');

    // Adicionamos a classe base de animação a todos eles
    elementsToAnimate.forEach(el => {
        el.classList.add('fade-in');
    });

    // Configuração do Observador
    const observerOptions = {
        root: null, // Observa o viewport principal (o ecrã inteiro)
        threshold: 0.15, // Dispara a animação quando 15% do elemento estiver visível
        rootMargin: "0px"
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            // Se o elemento entrou no ecrã
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Deixa de observar o elemento após a animação acontecer uma vez
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const whatsappForm = document.getElementById('whatsapp-form');

    if (whatsappForm) {
        whatsappForm.addEventListener('submit', function(event) {
            // Evita que a página recarregue (padrão do formulário)
            event.preventDefault();

            // Pega os valores digitados pelo usuário
            const nome = document.getElementById('nome').value;
            const bairro = document.getElementById('bairro').value;
            
            // O número do WhatsApp do barbeiro (coloque o número real aqui, com DDI e DDD)
            // Exemplo: 55 (Brasil) 11 (DDD) 999999999
            const numeroTelefone = '5511999824001';

            // Monta a mensagem que vai chegar pronta para o barbeiro
            const mensagem = `Olá, Murilo! Meu nome é ${nome}. Vi o seu portfólio no site e gostaria de saber mais sobre como funciona o atendimento a domicílio e os valores para a região de ${bairro}.`;

            // Codifica a mensagem para o formato de URL (substitui espaços por %20, etc.)
            const mensagemCodificada = encodeURIComponent(mensagem);

            // Cria o link da API do WhatsApp
            const urlWhatsApp = `https://wa.me/${numeroTelefone}?text=${mensagemCodificada}`;

            // Redireciona o usuário para o WhatsApp (abre em nova aba)
            window.open(urlWhatsApp, '_blank');
        });
    }

    // Inicia a observação para cada elemento
    elementsToAnimate.forEach(el => {
        observer.observe(el);
    });

});