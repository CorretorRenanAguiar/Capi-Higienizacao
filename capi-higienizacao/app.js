(() => {
    'use strict';

    const API_ENDPOINT = '/api/chat';
    const WHATSAPP_NUMBER = '5532991312038';
    const MAX_HISTORY = 12;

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
        if (yearEl) yearEl.textContent = new Date().getFullYear();
    }

    function initNavigation() {
        const menuToggle = document.getElementById('menu-toggle');
        const mainNav = document.getElementById('main-nav');

        if (!menuToggle || !mainNav) return;

        menuToggle.addEventListener('click', () => {
            const isOpen = mainNav.classList.toggle('open');
            menuToggle.setAttribute('aria-expanded', String(isOpen));
        });

        mainNav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mainNav.classList.remove('open');
                menuToggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    function initServiceShortcuts() {
        const serviceSelect = document.getElementById('service');
        if (!serviceSelect) return;

        document.querySelectorAll('[data-service]').forEach(link => {
            link.addEventListener('click', () => {
                const selected = link.getAttribute('data-service');
                if (!selected) return;

                const match = [...serviceSelect.options].find(
                    option => option.text.toLowerCase() === selected.toLowerCase()
                );

                serviceSelect.value = match ? match.value : 'Poltrona';
            });
        });
    }

    function initPhoneMask() {
        const phoneInput = document.getElementById('client-phone');
        if (!phoneInput) return;

        phoneInput.addEventListener('input', () => {
            let value = phoneInput.value.replace(/\D/g, '').slice(0, 11);

            if (value.length > 10) {
                value = value.replace(/^(\d{2})(\d{5})(\d{4})$/, '($1) $2-$3');
            } else if (value.length > 6) {
                value = value.replace(/^(\d{2})(\d{4})(\d{0,4})$/, '($1) $2-$3');
            } else if (value.length > 2) {
                value = value.replace(/^(\d{2})(\d{0,5})$/, '($1) $2');
            }

            phoneInput.value = value;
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

            photoList.textContent = selectedPhotos.length
                ? `${selectedPhotos.length} foto(s) selecionada(s): ` +
                  selectedPhotos.map(file => file.name).join(', ')
                : 'Nenhuma foto selecionada.';
        }

        cameraInput?.addEventListener('change', () => updatePhotoList(cameraInput.files));
        galleryInput?.addEventListener('change', () => updatePhotoList(galleryInput.files));
    }

    function initQuoteForm() {
        const quoteForm = document.getElementById('quote-form');
        const formFeedback = document.getElementById('form-feedback');

        if (!quoteForm) return;

        quoteForm.addEventListener('submit', async event => {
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
                nomes_fotos: selectedPhotos.map(file => file.name),
                origem: 'site',
                criado_em: new Date().toISOString()
            };

            const consent = document.getElementById('privacy-consent')?.checked;

            if (!payload.nome || !payload.telefone || !payload.servico || !consent) {
                if (formFeedback) {
                    formFeedback.textContent =
                        'Preencha nome, WhatsApp, serviço desejado e aceite a autorização de contato.';
                }
                return;
            }

            if (formFeedback) formFeedback.textContent = '';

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

            const whatsappUrl =
                `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

            window.open(whatsappUrl, '_blank', 'noopener');
        });
    }

    function showCapiNotice(title, text) {
        const assistant = document.getElementById('capi-assistant');
        const toggle = document.getElementById('assistant-toggle');
        const msgBox = document.getElementById('assistant-message');

        if (!assistant || !msgBox) return;

        const strong = msgBox.querySelector('strong');
        const paragraph = msgBox.querySelector(':scope > p');

        if (strong) strong.textContent = title;
        if (paragraph) paragraph.textContent = text;

        assistant.classList.remove('is-collapsed');
        toggle?.setAttribute('aria-expanded', 'true');
    }

    function addChatStyles() {
        if (document.getElementById('capi-chat-styles')) return;

        const style = document.createElement('style');
        style.id = 'capi-chat-styles';

        style.textContent = `
            .assistant-message {
                width: min(360px, calc(100vw - 30px));
            }

            .capi-chat {
                margin-top: 12px;
                border-top: 1px solid #e5edf2;
                padding-top: 12px;
            }

            .capi-chat-history {
                display: flex;
                flex-direction: column;
                gap: 9px;
                max-height: 230px;
                overflow-y: auto;
                padding: 3px 4px 10px 0;
                scroll-behavior: smooth;
            }

            .capi-chat-message {
                max-width: 88%;
                padding: 9px 11px;
                border-radius: 12px;
                font-size: 12px;
                line-height: 1.5;
                white-space: pre-wrap;
                overflow-wrap: anywhere;
            }

            .capi-chat-message.bot {
                align-self: flex-start;
                background: #eef4f7;
                color: #294657;
                border-bottom-left-radius: 3px;
            }

            .capi-chat-message.user {
                align-self: flex-end;
                background: #0b3553;
                color: #fff;
                border-bottom-right-radius: 3px;
            }

            .capi-chat-message.error {
                background: #fff0ed;
                color: #9a3528;
            }

            .capi-chat-form {
                display: flex;
                align-items: flex-end;
                gap: 7px;
                margin-top: 8px;
            }

            .capi-chat-input {
                flex: 1;
                min-width: 0;
                min-height: 42px;
                max-height: 90px;
                resize: vertical;
                border: 1px solid #d6e2e9;
                border-radius: 10px;
                padding: 10px;
                color: #18394d;
                background: #fff;
                font: 12px 'DM Sans', sans-serif;
                outline: none;
            }

            .capi-chat-input:focus {
                border-color: #0b719a;
                box-shadow: 0 0 0 2px rgba(11, 113, 154, .12);
            }

            .capi-chat-send {
                min-width: 43px;
                height: 42px;
                border: 0;
                border-radius: 10px;
                background: #b9eb5d;
                color: #17334a;
                font-size: 19px;
                font-weight: 800;
                cursor: pointer;
            }

            .capi-chat-send:disabled,
            .capi-chat-input:disabled {
                opacity: .55;
                cursor: wait;
            }

            .capi-chat-status {
                min-height: 15px;
                margin: 5px 2px 0 !important;
                font-size: 10px !important;
                color: #718493 !important;
            }

            .capi-chat-hint {
                display: block;
                margin-top: 6px;
                color: #7a8c98;
                font-size: 10px;
                line-height: 1.4;
            }

            @media (max-width: 480px) {
                .assistant-message {
                    width: min(340px, calc(100vw - 24px));
                }

                .capi-chat-history {
                    max-height: 190px;
                }
            }
        `;

        document.head.appendChild(style);
    }

    function initCapiAssistant() {
        const assistant = document.getElementById('capi-assistant');
        const toggle = document.getElementById('assistant-toggle');
        const closeBtn = document.getElementById('assistant-close');
        const msgBox = document.getElementById('assistant-message');

        if (!assistant || !toggle || !msgBox) return;

        addChatStyles();

        const intro = msgBox.querySelector(':scope > p');
        const whatsappLink = msgBox.querySelector(':scope > a');

        if (intro) {
            intro.textContent =
                'Estou aqui para ajudar com a higienização dos seus estofados. Pode me contar o que precisa?';
        }

        const chat = document.createElement('section');
        chat.className = 'capi-chat';
        chat.setAttribute('aria-label', 'Conversa com a assistente Capi');

        const historyBox = document.createElement('div');
        historyBox.className = 'capi-chat-history';
        historyBox.setAttribute('role', 'log');
        historyBox.setAttribute('aria-live', 'polite');

        const welcome = document.createElement('div');
        welcome.className = 'capi-chat-message bot';
        welcome.textContent =
            'Olá! 🐾 Sou a Capi. Qual estofado você gostaria de higienizar?';

        historyBox.appendChild(welcome);

        const form = document.createElement('form');
        form.className = 'capi-chat-form';

        const input = document.createElement('textarea');
        input.className = 'capi-chat-input';
        input.rows = 1;
        input.maxLength = 2000;
        input.placeholder = 'Digite sua mensagem...';
        input.setAttribute('aria-label', 'Digite sua mensagem');

        const sendButton = document.createElement('button');
        sendButton.className = 'capi-chat-send';
        sendButton.type = 'submit';
        sendButton.textContent = '➤';
        sendButton.setAttribute('aria-label', 'Enviar mensagem');

        form.append(input, sendButton);

        const status = document.createElement('p');
        status.className = 'capi-chat-status';
        status.setAttribute('role', 'status');

        const hint = document.createElement('small');
        hint.className = 'capi-chat-hint';
        hint.textContent =
            'Não envie dados pessoais sensíveis. Para enviar fotos, utilize o WhatsApp.';

        chat.append(historyBox, form, status, hint);

        if (whatsappLink) {
            msgBox.insertBefore(chat, whatsappLink);
        } else {
            msgBox.appendChild(chat);
        }

        const conversation = [];
        let sending = false;

        function addMessage(text, type) {
            const message = document.createElement('div');
            message.className = `capi-chat-message ${type}`;
            message.textContent = text;
            historyBox.appendChild(message);
            historyBox.scrollTop = historyBox.scrollHeight;
            return message;
        }

        function setSending(value) {
            sending = value;
            input.disabled = value;
            sendButton.disabled = value;
            sendButton.textContent = value ? '…' : '➤';
            status.textContent = value ? 'Capi está preparando uma resposta...' : '';
        }

        async function sendMessage(text) {
            if (sending || !text.trim()) return;

            const message = text.trim();

            if (message.length > 2000) {
                status.textContent = 'Sua mensagem ultrapassou o limite de 2.000 caracteres.';
                return;
            }

            const previousHistory = conversation.slice(-MAX_HISTORY);

            addMessage(message, 'user');
            input.value = '';
            setSending(true);

            try {
                const response = await fetch(API_ENDPOINT, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        message,
                        history: previousHistory
                    })
                });

                let data;

                try {
                    data = await response.json();
                } catch {
                    throw new Error('Não foi possível interpretar a resposta do atendimento.');
                }

                if (!response.ok) {
                    throw new Error(
                        data.error || 'O atendimento está temporariamente indisponível.'
                    );
                }

                if (typeof data.reply !== 'string' || !data.reply.trim()) {
                    throw new Error('A Capi não conseguiu preparar uma resposta.');
                }

                conversation.push(
                    { role: 'user', content: message },
                    { role: 'assistant', content: data.reply }
                );

                if (conversation.length > MAX_HISTORY) {
                    conversation.splice(0, conversation.length - MAX_HISTORY);
                }

                addMessage(data.reply, 'bot');
            } catch (error) {
                console.error('Erro no chat da Capi:', error);

                addMessage(
                    error.message || 'Não consegui acessar o atendimento. Tente novamente.',
                    'bot error'
                );

                status.textContent = 'Se preferir, fale diretamente com nossa equipe pelo WhatsApp.';
            } finally {
                setSending(false);
                input.focus();
            }
        }

        form.addEventListener('submit', event => {
            event.preventDefault();
            sendMessage(input.value);
        });

        input.addEventListener('keydown', event => {
            if (event.key === 'Enter' && !event.shiftKey) {
                event.preventDefault();
                form.requestSubmit();
            }
        });

        function setOpen(open) {
            assistant.classList.toggle('is-collapsed', !open);
            toggle.setAttribute('aria-expanded', String(open));

            if (open) {
                setTimeout(() => input.focus(), 100);
            }
        }

        toggle.addEventListener('click', () => {
            const isCollapsed = assistant.classList.contains('is-collapsed');
            setOpen(isCollapsed);
        });

        closeBtn?.addEventListener('click', () => setOpen(false));

        // Mantém o comportamento de aceno do mascote.
        function triggerWave() {
            toggle.style.animation = 'none';
            void toggle.offsetWidth;
            toggle.style.animation = 'capi-wave 0.6s ease-in-out';

            setTimeout(() => {
                toggle.style.animation = '';
            }, 650);
        }

        setTimeout(triggerWave, 3000);
    }
})();
