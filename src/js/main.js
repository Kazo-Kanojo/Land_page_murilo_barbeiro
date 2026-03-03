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

    // --- 3. Lógica do ViaCEP e WhatsApp ---
    const cepInput = document.getElementById('cep');
    const ruaInput = document.getElementById('rua');
    const bairroInput = document.getElementById('bairro');
    const cidadeInput = document.getElementById('cidade');
    const ufInput = document.getElementById('uf');
    const numeroInput = document.getElementById('numero');
    const complementoInput = document.getElementById('complemento');
    const whatsappForm = document.getElementById('whatsapp-form');

    // Evento que dispara quando o usuário tira o foco do campo de CEP (blur)
    if (cepInput) {
        cepInput.addEventListener('blur', async (e) => {
            // Remove tudo que não for número
            let cep = e.target.value.replace(/\D/g, ''); 

            if (cep.length === 8) {
                try {
                    const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
                    const data = await response.json();
                    
                    if (!data.erro) {
                        // Preenche os campos automaticamente
                        ruaInput.value = data.logradouro;
                        bairroInput.value = data.bairro;
                        cidadeInput.value = data.localidade;
                        ufInput.value = data.uf;
                        
                        // Joga o cursor (foco) direto para o campo de número para o usuário não perder tempo
                        numeroInput.focus(); 
                    } else {
                        alert("CEP não encontrado. Verifique os números e tente novamente.");
                    }
                } catch (error) {
                    console.error("Erro ao consultar o ViaCEP:", error);
                }
            }
        });
    }

    // Envio do formulário para o WhatsApp
    if (whatsappForm) {
        whatsappForm.addEventListener('submit', function(event) {
            event.preventDefault();

            const nome = document.getElementById('nome').value;
            const rua = ruaInput.value;
            const numero = numeroInput.value;
            const bairro = bairroInput.value;
            const cidade = cidadeInput.value;
            const complemento = complementoInput.value ? ` (${complementoInput.value})` : '';
            
            // O número do WhatsApp do barbeiro
            const numeroTelefone = '551199982-4001';

            // Monta a mensagem completa com o endereço formatado
            const mensagem = `Olá, Murilo! Meu nome é *${nome}*. \n\nVi o seu site e gostaria de consultar os valores e disponibilidade para um atendimento a domicílio.\n\n📍 *Meu Endereço:* ${rua}, ${numero}${complemento} - ${bairro}, ${cidade}.`;

            const mensagemCodificada = encodeURIComponent(mensagem);
            const urlWhatsApp = `https://wa.me/${numeroTelefone}?text=${mensagemCodificada}`;

            window.open(urlWhatsApp, '_blank');
        });
    }


    // --- 4. Lógica do Slider do Portfólio ---
    
    // Lista de imagens do portfólio (dados falsos)
    const portfolioImages = [
        'src/assets/img/img_portifolio_1.jpeg'
    ];

    let currentImageIndex = 0; // Começa na primeira imagem
    const portfolioImgElement = document.getElementById('portfolio-img');
    const prevBtn = document.getElementById('prev-slide');
    const nextBtn = document.getElementById('next-slide');

    // Função auxiliar para trocar a imagem com efeito fade
    function updateImage(index) {
        // Adiciona classe CSS que deixa a imagem transparente (fade out)
        portfolioImgElement.classList.add('fade');
        
        // Espera o tempo da transição CSS (0.4s) antes de trocar a fonte
        setTimeout(() => {
            portfolioImgElement.src = portfolioImages[index];
            // Remove a classe para a imagem reaparecer (fade in)
            portfolioImgElement.classList.remove('fade');
        }, 400); 
    }

    // Lógica do botão "Próximo"
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            currentImageIndex++;
            // Se chegar no fim da lista, volta para o começo (loop)
            if (currentImageIndex >= portfolioImages.length) {
                currentImageIndex = 0;
            }
            updateImage(currentImageIndex);
        });
    }

    // Lógica do botão "Anterior"
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            currentImageIndex--;
            // Se estiver no começo e clicar em anterior, vai para a última (loop)
            if (currentImageIndex < 0) {
                currentImageIndex = portfolioImages.length - 1;
            }
            updateImage(currentImageIndex);
        });
    }
    // Inicia a observação para cada elemento
    elementsToAnimate.forEach(el => {
        observer.observe(el);
    });

});