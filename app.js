
(() => {
    'use strict';

    document.addEventListener('DOMContentLoaded', initApp);

    function initApp() {
        const $ = (selector) => document.querySelector(selector);
        const $$ = (selector) => [...document.querySelectorAll(selector)];

        const elements = {
            productCards: $$('.product-card'),
            quotePanel: $('#quote-panel'),
            summaryPanel: $('#summary-panel'),
            questionArea: $('#question-area'),
            quoteTitle: $('#quote-title'),
            quoteDescription: $('#quote-description'),
            stepLabel: $('#step-label'),
            stepPercent: $('#step-percent'),
            progressFill: $('#progress-fill'),
            nextButton: $('#next-button'),
            backButton: $('#back-button'),
            closeForm: $('#close-form'),
            summaryContent: $('#summary-content'),
            editSummary: $('#edit-summary'),
            finishRequest: $('#finish-request'),
            assistantToggle: $('#assistant-toggle'),
            assistantOpen: $('#open-assistant'),
            assistantClose: $('#assistant-close'),
            assistantWindow: $('#assistant-window'),
            assistantForm: $('#assistant-form'),
            assistantInput: $('#assistant-input'),
            assistantMessages: $('#assistant-messages')
        };

        const products = {
            sofa: 'Sofá',
            colchao: 'Colchão',
            tapete: 'Tapete',
            poltrona: 'Poltrona',
            cadeiras: 'Cadeiras',
            cabeceira: 'Cabeceira',
            puff: 'Puff',
            automotivo: 'Bancos automotivos',
            outros: 'Outros estofados'
        };

        const questions = [
            {
                key: 'quantidade',
                title: 'Sobre o produto',
                description: 'Informe a quantidade e as dimensões aproximadas.',
                label: 'Quantidade e dimensões',
                type: 'text',
                placeholder: 'Ex.: sofá de 3 lugares'
            },
            {
                key: 'tecido',
                title: 'Tipo de revestimento',
                description: 'Selecione o material do seu estofado.',
                label: 'Tipo de tecido',
                type: 'select',
                options: [
                    'Não sei informar',
                    'Suede',
                    'Veludo',
                    'Linho',
                    'Chenille',
                    'Algodão',
                    'Couro ou courino',
                    'Outro'
                ]
            },
            {
                key: 'condicao',
                title: 'Estado do produto',
                description: 'Conte um pouco sobre as condições atuais do produto.',
                label: 'O que precisa de atenção?',
                type: 'textarea',
                placeholder: 'Ex.: manchas, odores, sujeira ou pelos de animais.'
            },
            {
                key: 'fotos',
                title: 'Fotografias',
                description: 'Envie fotos para ajudar nossa equipe na avaliação.',
                label: 'Selecione fotografias',
                type: 'file'
            },
            {
                key: 'cliente',
                title: 'Seus dados',
                description: 'Informe seus dados para que possamos retornar.',
                type: 'customer'
            }
        ];

        let selectedProduct = '';
        let currentStep = 0;
        let selectedFiles = [];
        const answers = {};

        function escapeHTML(value) {
            return String(value ?? '').replace(/[&<>"']/g, char => ({
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                '"': '&quot;',
                "'": '&#039;'
            })[char]);
        }

        function showFeedback(message) {
            let feedback = $('#form-feedback');

            if (!feedback && elements.questionArea) {
                feedback = document.createElement('p');
                feedback.id = 'form-feedback';
                feedback.setAttribute('role', 'alert');
                elements.questionArea.appendChild(feedback);
            }

            if (feedback) {
                feedback.textContent = message;
            }
        }

        function clearFeedback() {
            const feedback = $('#form-feedback');

            if (feedback) {
                feedback.textContent = '';
            }
        }

        function renderStep() {
            if (!elements.questionArea) return;

            const question = questions[currentStep];

            if (elements.quoteTitle) {
                elements.quoteTitle.textContent = question.title;
            }

            if (elements.quoteDescription) {
                elements.quoteDescription.textContent = question.description;
            }

            if (elements.stepLabel) {
                elements.stepLabel.textContent =
                    `Etapa ${currentStep + 1} de ${questions.length}`;
            }

            const percentage = Math.round(
                ((currentStep + 1) / questions.length) * 100
            );

            if (elements.stepPercent) {
                elements.stepPercent.textContent = `${percentage}%`;
            }

            if (elements.progressFill) {
                elements.progressFill.style.width = `${percentage}%`;
            }

            if (elements.backButton) {
                elements.backButton.disabled = currentStep === 0;
            }

            if (elements.nextButton) {
                elements.nextButton.textContent =
                    currentStep === questions.length - 1
                        ? 'Revisar solicitação'
                        : 'Continuar';
            }

            let html = '';

            if (question.type === 'select') {
                html = `
          <div class="field">
            <label for="answer-field">${question.label}</label>
            <select id="answer-field">
              <option value="">Selecione uma opção</option>
              ${question.options.map(option => `
                <option value="${escapeHTML(option)}">
                  ${escapeHTML(option)}
                </option>
              `).join('')}
            </select>
          </div>
        `;
            }

            if (question.type === 'text') {
                html = `
          <div class="field">
            <label for="answer-field">${question.label}</label>
            <input
              id="answer-field"
              type="text"
              placeholder="${escapeHTML(question.placeholder)}"
              value="${escapeHTML(answers.quantidade || '')}"
            >
          </div>
        `;
            }

            if (question.type === 'textarea') {
                html = `
          <div class="field">
            <label for="answer-field">${question.label}</label>
            <textarea
              id="answer-field"
              placeholder="${escapeHTML(question.placeholder)}"
            >${escapeHTML(answers.condicao || '')}</textarea>
          </div>
        `;
            }

            if (question.type === 'file') {
                html = `
          <div class="field">
            <label for="answer-field">${question.label}</label>
            <input
              id="answer-field"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              multiple
            >
            <div id="image-preview" class="image-preview"></div>
            <small>Formatos aceitos: JPG, PNG e WEBP. Máximo de 5 MB por imagem.</small>
          </div>
        `;
            }

            if (question.type === 'customer') {
                html = `
          <div class="field">
            <label for="customer-name">Nome completo</label>
            <input
              id="customer-name"
              type="text"
              value="${escapeHTML(answers.nome || '')}"
              placeholder="Seu nome"
            >
          </div>

          <div class="field">
            <label for="customer-phone">WhatsApp</label>
            <input
              id="customer-phone"
              type="tel"
              value="${escapeHTML(answers.telefone || '')}"
              placeholder="(32) 99999-9999"
            >
          </div>

          <div class="field">
            <label for="customer-email">E-mail (opcional)</label>
            <input
              id="customer-email"
              type="email"
              value="${escapeHTML(answers.email || '')}"
              placeholder="seuemail@exemplo.com"
            >
          </div>

          <div class="field">
            <label for="customer-neighborhood">Bairro</label>
            <input
              id="customer-neighborhood"
              type="text"
              value="${escapeHTML(answers.bairro || '')}"
              placeholder="Seu bairro"
            >
          </div>

          <div class="field">
            <label for="customer-city">Cidade</label>
            <input
              id="customer-city"
              type="text"
              value="${escapeHTML(answers.cidade || 'Juiz de Fora')}"
            >
          </div>
        `;
            }

            elements.questionArea.innerHTML = html;

            clearFeedback();

            if (question.type === 'select') {
                $('#answer-field').value = answers.tecido || '';
            }

            if (question.type === 'file') {
                renderImagePreview();
            }

            if (question.type === 'customer') {
                setupPhoneMask();
            }
        }

        function setupPhoneMask() {
            const phone = $('#customer-phone');

            if (!phone) return;

            phone.addEventListener('input', () => {
                let value = phone.value.replace(/\D/g, '').slice(0, 11);

                if (value.length > 10) {
                    value = value.replace(
                        /^(\d{2})(\d{5})(\d{4})$/,
                        '($1) $2-$3'
                    );
                } else if (value.length > 6) {
                    value = value.replace(
                        /^(\d{2})(\d{4})(\d{0,4})$/,
                        '($1) $2-$3'
                    );
                } else if (value.length > 2) {
                    value = value.replace(
                        /^(\d{2})(\d{0,5})$/,
                        '($1) $2'
                    );
                }

                phone.value = value;
            });
        }

        function renderImagePreview() {
            const preview = $('#image-preview');

            if (!preview) return;

            preview.innerHTML = '';

            selectedFiles.forEach((file, index) => {
                const image = document.createElement('img');
                const url = URL.createObjectURL(file);

                image.src = url;
                image.alt = `Fotografia ${index + 1}`;

                image.style.maxWidth = '100px';
                image.style.borderRadius = '8px';

                image.addEventListener('load', () => {
                    URL.revokeObjectURL(url);
                });

                preview.appendChild(image);
            });
        }

        function saveCurrentStep() {
            const question = questions[currentStep];

            if (question.type === 'text' ||
                question.type === 'select' ||
                question.type === 'textarea') {

                const field = $('#answer-field');
                const value = field ? field.value.trim() : '';

                if (!value) {
                    showFeedback('Preencha o campo antes de continuar.');
                    if (field) field.focus();
                    return false;
                }

                answers[question.key] = value;
            }

            if (question.type === 'file') {
                const field = $('#answer-field');
                const files = field ? [...field.files] : [];

                const invalidFile = files.find(file =>
                    !['image/jpeg', 'image/png', 'image/webp'].includes(file.type) ||
                    file.size > 5 * 1024 * 1024
                );

                if (invalidFile) {
                    showFeedback(
                        'Verifique os arquivos. Utilize JPG, PNG ou WEBP de até 5 MB.'
                    );
                    return false;
                }

                selectedFiles = files;
                answers.fotos = selectedFiles.map(file => file.name);
            }

            if (question.type === 'customer') {
                const name = $('#customer-name').value.trim();
                const phone = $('#customer-phone').value.replace(/\D/g, '');
                const email = $('#customer-email').value.trim();
                const neighborhood = $('#customer-neighborhood').value.trim();
                const city = $('#customer-city').value.trim();

                if (!name || phone.length < 10 || !neighborhood || !city) {
                    showFeedback(
                        'Preencha nome, WhatsApp, bairro e cidade corretamente.'
                    );
                    return false;
                }

                if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                    showFeedback('Informe um e-mail válido.');
                    return false;
                }

                answers.nome = name;
                answers.telefone = phone;
                answers.email = email;
                answers.bairro = neighborhood;
                answers.cidade = city;
            }

            clearFeedback();
            return true;
        }

        function showSummary() {
            if (!elements.summaryPanel || !elements.summaryContent) return;

            const rows = [
                ['Produto', products[selectedProduct]],
                ['Quantidade', answers.quantidade],
                ['Tecido', answers.tecido],
                ['Condição', answers.condicao],
                ['Fotografias', answers.fotos?.length
                    ? answers.fotos.join(', ')
                    : 'Nenhuma fotografia anexada'],
                ['Nome', answers.nome],
                ['WhatsApp', answers.telefone],
                ['E-mail', answers.email || 'Não informado'],
                ['Bairro', answers.bairro],
                ['Cidade', answers.cidade]
            ];

            elements.summaryContent.innerHTML = rows.map(([label, value]) => `
        <div class="summary-row">
          <span>${escapeHTML(label)}</span>
          <strong>${escapeHTML(value || 'Não informado')}</strong>
        </div>
      `).join('');

            if (elements.quotePanel) {
                elements.quotePanel.hidden = true;
            }

            elements.summaryPanel.hidden = false;

            elements.summaryPanel.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }

        function selectProduct(card) {
            const product = card.dataset.product;

            if (!product || !products[product]) return;

            selectedProduct = product;
            currentStep = 0;
            selectedFiles = [];

            Object.keys(answers).forEach(key => {
                delete answers[key];
            });

            elements.productCards.forEach(item => {
                item.setAttribute(
                    'aria-pressed',
                    String(item === card)
                );
            });

            if (elements.quotePanel) {
                elements.quotePanel.hidden = false;
            }

            if (elements.summaryPanel) {
                elements.summaryPanel.hidden = true;
            }

            renderStep();

            elements.quotePanel?.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }

        function initializeForm() {
            elements.productCards.forEach(card => {
                card.addEventListener('click', () => {
                    selectProduct(card);
                });
            });

            elements.nextButton?.addEventListener('click', () => {
                if (!saveCurrentStep()) return;

                if (currentStep < questions.length - 1) {
                    currentStep++;
                    renderStep();
                } else {
                    showSummary();
                }
            });

            elements.backButton?.addEventListener('click', () => {
                if (currentStep > 0) {
                    currentStep--;
                    renderStep();
                }
            });

            elements.closeForm?.addEventListener('click', () => {
                if (elements.quotePanel) {
                    elements.quotePanel.hidden = true;
                }
            });

            elements.editSummary?.addEventListener('click', () => {
                currentStep = 0;

                if (elements.summaryPanel) {
                    elements.summaryPanel.hidden = true;
                }

                if (elements.quotePanel) {
                    elements.quotePanel.hidden = false;
                }

                renderStep();

                elements.quotePanel?.scrollIntoView({
                    behavior: 'smooth'
                });
            });

            elements.finishRequest?.addEventListener('click', () => {
                const request = {
                    produto: products[selectedProduct],
                    ...answers,
                    criadoEm: new Date().toISOString()
                };

                console.log('Solicitação preparada:', request);

                alert(
                    'Seus dados foram preparados para avaliação. ' +
                    'O envio online será ativado após a integração com o sistema de atendimento.'
                );
            });
        }

        function openAssistant() {
            if (!elements.assistantWindow) return;

            elements.assistantWindow.hidden = false;
            elements.assistantInput?.focus();
        }

        function closeAssistant() {
            if (elements.assistantWindow) {
                elements.assistantWindow.hidden = true;
            }
        }

        function addAssistantMessage(message, type) {
            if (!elements.assistantMessages) return;

            const paragraph = document.createElement('p');

            paragraph.className = type === 'user'
                ? 'user-message'
                : 'bot-message';

            paragraph.textContent = message;

            elements.assistantMessages.appendChild(paragraph);

            elements.assistantMessages.scrollTop =
                elements.assistantMessages.scrollHeight;
        }

        function getAssistantResponse(message) {
            const text = message.toLowerCase();

            if (/preço|valor|quanto|orçamento/.test(text)) {
                return 'O orçamento depende do tipo, tamanho e condições do estofado. Selecione o produto no site e preencha nosso formulário para solicitar uma avaliação.';
            }

            if (/sofá|sofa/.test(text)) {
                return 'Realizamos higienização de sofás. Você pode selecionar a opção Sofá na seção de serviços e preencher o formulário de orçamento.';
            }

            if (/colchão|colchao/.test(text)) {
                return 'Para solicitar a higienização de colchões, selecione a opção Colchão na seção de serviços e informe as características do produto.';
            }

            if (/tapete/.test(text)) {
                return 'Também atendemos solicitações de higienização de tapetes. Escolha Tapete na seção de serviços para iniciar seu orçamento.';
            }

            if (/whatsapp|telefone|contato/.test(text)) {
                return 'Você pode entrar em contato pelo WhatsApp (32) 99131-2038.';
            }

            if (/foto|imagem/.test(text)) {
                return 'Você poderá anexar fotografias durante o preenchimento do formulário. Elas ajudam nossa equipe na avaliação.';
            }

            return 'Olá! Sou a assistente virtual da Capi Higienização. Posso ajudar com informações sobre nossos serviços e a solicitação de orçamento. O que você gostaria de saber?';
        }

        function initializeAssistant() {
            elements.assistantToggle?.addEventListener('click', () => {
                if (elements.assistantWindow?.hidden) {
                    openAssistant();
                } else {
                    closeAssistant();
                }
            });

            elements.assistantOpen?.addEventListener('click', openAssistant);
            elements.assistantClose?.addEventListener('click', closeAssistant);

            elements.assistantForm?.addEventListener('submit', event => {
                event.preventDefault();

                const message = elements.assistantInput?.value.trim();

                if (!message) return;

                addAssistantMessage(message, 'user');

                const response = getAssistantResponse(message);

                addAssistantMessage(response, 'bot');

                elements.assistantInput.value = '';
            });
        }

        function initializeNavigation() {
            const menuToggle = $('#menu-toggle');
            const navigation = $('.nav-links');

            menuToggle?.addEventListener('click', () => {
                const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';

                menuToggle.setAttribute('aria-expanded', String(!isOpen));

                navigation?.classList.toggle('active', !isOpen);
            });

            navigation?.querySelectorAll('a').forEach(link => {
                link.addEventListener('click', () => {
                    navigation.classList.remove('active');
                    menuToggle?.setAttribute('aria-expanded', 'false');
                });
            });

            $$('[data-scroll]').forEach(button => {
                button.addEventListener('click', () => {
                    const target = $(button.dataset.scroll);

                    target?.scrollIntoView({
                        behavior: 'smooth'
                    });
                });
            });
        }

        initializeForm();
        initializeAssistant();
        initializeNavigation();

        console.log('Capi Higienização: aplicação inicializada.');
    }
})();
