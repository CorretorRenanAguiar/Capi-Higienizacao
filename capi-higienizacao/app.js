(() => {
    'use strict';

    // Quando sua VPS com backend + Evolution API + PostgreSQL estiver no ar,
    // coloque a URL aqui (ex: 'https://api.capihigienizacao.com.br/orcamento')
    const API_ENDPOINT = '';
    const WHATSAPP_NUMBER = '5532991312038';

    document.addEventListener('DOMContentLoaded', () => {
        initYear();
        initNavigation();
        initServiceShortcuts();
        initPhoneMask();
        initPhotoUpload();
        initQuoteForm();
        initCapiAssistant();
    });

    function initYear() {
        const yearEl = document.getElementById('year');
        if (yearEl) {
            yearEl.textContent = new Date().getFullYear();
        }
    }

    function initNavigation() {
        const menuToggle = document.getElementById('menu-toggle');
        const mainNav = document.getElementById('main-nav');

        if (!menuToggle || !mainNav) return;

        menuToggle.addEventListener('click', () => {
            const isOpen = mainNav.classList.toggle('open');
            menuToggle.setAttribute('aria-expanded', String(isOpen));
        });

        mainNav.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', () => {
                mainNav.classList.remove('open');
                menuToggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    function initServiceShortcuts() {
        const serviceSelect = document.getElementById('service');
        if (!serviceSelect) return;

        document.querySelectorAll('[data-service]').forEach((link) => {
            link.addEventListener('click', () => {
                const selected = link.getAttribute('data-service');
                if (!selected) return;

                const match = [...serviceSelect.options].find(
                    (opt) => opt.text.toLowerCase() === selected.toLowerCase()
                );
                serviceSelect.value = match ? match.value : 'Poltrona';
            });
        });
    }

    function initPhoneMask() {
        const phoneInput = document.getElementById('client-phone');
        if (!phoneInput) return;

        phoneInput.addEventListener('input', () => {
            let v = phoneInput.value.replace(/\D/g, '').slice(0, 11);
            if (v.length > 10) {
                v = v.replace(/^(\d{2})(\d{5})(\d{4})$/, '($1) $2-$3');
            } else if (v.length > 6) {
                v = v.replace(/^(\d{2})(\d{4})(\d{0,4})$/, '($1) $2-$3');
            } else if (v.length > 2) {
                v = v.replace(/^(\d{2})(\d{0,5})$/, '($1) $2');
            }
            phoneInput.value = v;
        });
    }

    let selectedPhotos = [];

    function initPhotoUpload() {
        const cameraInput = document.getElementById('camera-input');
        const galleryInput = document.getElementById('gallery-input');
        const photoList = document.getElementById('photo-list');

        function updatePhotoList(files) {
            selectedPhotos = [...selectedPhotos, ...files];
            if (!photoList) return;

            if (selectedPhotos.length === 0) {
                photoList.textContent = 'Nenhuma foto selecionada.';
                return;
            }

            photoList.textContent =
                `${selectedPhotos.length} foto(s) selecionada(s): ` +
                selectedPhotos.map((f) => f.name).join(', ');
        }

        cameraInput?.addEventListener('change', () => updatePhotoList(cameraInput.files));
        galleryInput?.addEventListener('change', () => updatePhotoList(galleryInput.files));
    }

    function initQuoteForm() {
        const quoteForm = document.getElementById('quote-form');
        const formFeedback = document.getElementById('form-feedback');

        if (!quoteForm) return;

        quoteForm.addEventListener('submit', async (event) => {
            event.preventDefault();

            const payload = {
                nome: document.getElementById('client-name')?.value.trim() || '',
                telefone: document.getElementById('client-phone')?.value.trim() || '',
                servico: document.getElementById('service')?.value.trim() || '',
                quantidade_tamanho: document.getElementById('size')?.value.trim() || 'Não informado',
                tecido: document.getElementById('fabric')?.value.trim() || 'Não sei informar',
                bairro: document.getElementById('neighborhood')?.value.trim() || 'Não informado',
                detalhes: document.getElementById('details')?.value.trim() || 'Nenhum detalhe adicional',
                tem_fotos: selectedPhotos.length > 0,
                nomes_fotos: selectedPhotos.map((f) => f.name),
                origem: 'site',
                criado_em: new Date().toISOString()
            };

            const consent = document.getElementById('privacy-consent')?.checked;

            if (!payload.nome || !payload.telefone || !payload.servico || !consent) {
                if (formFeedback) {
                    formFeedback.textContent = 'Preencha nome, WhatsApp, serviço desejado e aceite a autorização de contato.';
                }
                return;
            }

            if (formFeedback) {
                formFeedback.textContent = '';
            }

            // 1. Se o backend estiver configurado, envia direto para a API (PostgreSQL + Evolution API)
            if (API_ENDPOINT) {
                try {
                    const response = await fetch(API_ENDPOINT, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(payload)
                    });

                    if (response.ok) {
                        quoteForm.reset();
                        selectedPhotos = [];
                        const photoList = document.getElementById('photo-list');
                        if (photoList) photoList.textContent = 'Nenhuma foto selecionada.';

                        showCapiNotice(
                            'Prontinho! 🎉',
                            `Recebemos seu pedido de ${payload.servico}, ${payload.nome}! Nossa equipe já está com seu resumo no WhatsApp.`
                        );
                        return;
                    }
                } catch (err) {
                    console.warn('API indisponível, usando redirecionamento para WhatsApp.', err);
                }
            }

            // 2. Fallback imediato: abre o WhatsApp da Capi com o relatório formatado
            const photoNote = payload.tem_fotos
                ? `${payload.nomes_fotos.length} foto(s) pronta(s) para anexar na conversa`
                : 'Nenhuma foto selecionada';

            const message =
                `Olá, Capi Higienização! Gostaria de solicitar uma avaliação:\n\n` +
                `• *Nome:* ${payload.nome}\n` +
                `• *WhatsApp:* ${payload.telefone}\n` +
                `• *Serviço:* ${payload.servico}\n` +
                `• *Quantidade/Tamanho:* ${payload.quantidade_tamanho}\n` +
                `• *Tecido:* ${payload.tecido}\n` +
                `• *Bairro:* ${payload.bairro}\n` +
                `• *Detalhes:* ${payload.detalhes}\n` +
                `• *Fotos:* ${photoNote}`;

            const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
            window.open(whatsappUrl, '_blank', 'noopener');
        });
    }

    function showCapiNotice(title, text) {
        const assistant = document.getElementById('capi-assistant');
        const toggle = document.getElementById('assistant-toggle');
        const msgBox = document.getElementById('assistant-message');

        if (!assistant || !msgBox) return;

        const strong = msgBox.querySelector('strong');
        const p = msgBox.querySelector('p');

        if (strong) strong.textContent = title;
        if (p) p.textContent = text;

        assistant.classList.remove('is-collapsed');
        toggle?.setAttribute('aria-expanded', 'true');
    }

    function initCapiAssistant() {
        const assistant = document.getElementById('capi-assistant');
        const toggle = document.getElementById('assistant-toggle');
        const closeBtn = document.getElementById('assistant-close');
        const msgBox = document.getElementById('assistant-message');

        if (!assistant || !toggle) return;

        // Mensagens dinâmicas que a Capi pode alternar ao abrir o balão
        const greetings = [
            {
                title: 'Oi! Eu sou a Capi! 🐾',
                text: 'Posso ajudar você a cuidar do seu sofá, colchão ou estofado em Juiz de Fora.'
            },
            {
                title: 'Quer uma avaliação rápida? ✨',
                text: 'Preencha o formulário abaixo ou clique no botão para falar direto com a nossa equipe.'
            }
        ];
        let greetingIndex = 0;

        function setOpen(open) {
            assistant.classList.toggle('is-collapsed', !open);
            toggle.setAttribute('aria-expanded', String(open));
        }

        function triggerWave() {
            toggle.style.animation = 'none';
            // força reflow para reiniciar a animação
            void toggle.offsetWidth;
            toggle.style.animation = 'capi-wave 0.6s ease-in-out';
            setTimeout(() => {
                toggle.style.animation = '';
            }, 650);
        }

        toggle.addEventListener('click', () => {
            const isCollapsed = assistant.classList.contains('is-collapsed');
            triggerWave();

            if (isCollapsed) {
                greetingIndex = (greetingIndex + 1) % greetings.length;
                const strong = msgBox?.querySelector('strong');
                const p = msgBox?.querySelector('p');
                if (strong) strong.textContent = greetings[greetingIndex].title;
                if (p) p.textContent = greetings[greetingIndex].text;
            }

            setOpen(isCollapsed);
        });

        closeBtn?.addEventListener('click', () => {
            setOpen(false);
        });

        // Aceno sutil automático após 3 segundos na página
        setTimeout(() => {
            triggerWave();
        }, 3000);
    }
})();
