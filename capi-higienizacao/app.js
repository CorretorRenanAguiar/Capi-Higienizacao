(() => {
'use strict';

const WA = '5532991312038';

const S = {
    item: '',
    size: '',
    fabric: '',
    soil: '',
    neighborhood: '',
    photo: '',
    name: '',
    phone: ''
};

const prices = {
    'Sofá|2 lugares': 180,
    'Sofá|Retrátil': 200,
    'Sofá|3 lugares': 250,
    'Colchão|Solteiro': 100,
    'Colchão|Casal': 150,
    'Colchão|Queen': 200,
    'Colchão|King': 250,
    'Poltrona|1 poltrona': 150,
    'Cadeira|1 cadeira': 100
};

let step = 0;

document.addEventListener('DOMContentLoaded', () => {
    const el = id => document.getElementById(id);

    if (el('year')) {
        el('year').textContent = new Date().getFullYear();
    }

    // Mantém a identificação da foto e informa quando um arquivo não carregar.
    document.querySelectorAll('#resultados .gallery-photo img').forEach(img => {
        img.addEventListener('error', () => {
            img.closest('.gallery-photo')?.classList.add('image-unavailable');
        }, { once: true });
    });

    // Menu de navegação
    const menu = el('menu-toggle');
    const nav = el('main-nav');

    menu?.addEventListener('click', () => {
        const open = nav.classList.toggle('open');
        menu.setAttribute('aria-expanded', String(open));
    });

    nav?.querySelectorAll('a').forEach(a => {
        a.addEventListener('click', () => {
            nav.classList.remove('open');
            menu?.setAttribute('aria-expanded', 'false');
        });
    });

    // Máscara de telefone
    const phone = el('client-phone');

    phone?.addEventListener('input', () => {
        let v = phone.value.replace(/\D/g, '').slice(0, 11);

        if (v.length > 10) {
            v = v.replace(
                /^(\d{2})(\d{5})(\d{4})$/,
                '($1) $2-$3'
            );
        } else if (v.length > 6) {
            v = v.replace(
                /^(\d{2})(\d{4})(\d{0,4})$/,
                '($1) $2-$3'
            );
        } else if (v.length > 2) {
            v = v.replace(
                /^(\d{2})(\d{0,5})$/,
                '($1) $2'
            );
        }

        phone.value = v;
    });

    // Seleção de fotos do formulário tradicional
    let photos = [];

    const updatePhotos = files => {
        photos = [...photos, ...Array.from(files || [])];

        if (el('photo-list')) {
            el('photo-list').textContent = photos.length
                ? `${photos.length} foto(s) selecionada(s): ${photos.map(f => f.name).join(', ')}`
                : 'Nenhuma foto selecionada.';
        }
    };

    el('camera-input')?.addEventListener('change', e => {
        updatePhotos(e.target.files);
    });

    el('gallery-input')?.addEventListener('change', e => {
        updatePhotos(e.target.files);
    });

    // Atalhos dos serviços
    document.querySelectorAll('[data-service]').forEach(a => {
        a.addEventListener('click', () => {
            const s = el('service');

            if (s) {
                const o = [...s.options].find(x =>
                    x.text.toLowerCase() === a.dataset.service.toLowerCase()
                );

                if (o) s.value = o.value;
            }
        });
    });

    // Formulário tradicional
    el('quote-form')?.addEventListener('submit', e => {
        e.preventDefault();

        const val = id => el(id)?.value.trim() || '';

        const d = {
            nome: val('client-name'),
            telefone: val('client-phone'),
            servico: val('service'),
            tamanho: val('size') || 'Não informado',
            tecido: val('fabric') || 'Não sei informar',
            bairro: val('neighborhood') || 'Não informado',
            detalhes: val('details') || 'Nenhum detalhe adicional'
        };

        const digits = d.telefone.replace(/\D/g, '');

        if (
            !d.nome ||
            digits.length < 10 ||
            !d.servico ||
            !el('privacy-consent')?.checked
        ) {
            el('form-feedback').textContent =
                'Confira nome, WhatsApp com DDD, serviço e autorização de contato.';
            return;
        }

        const msg =
            `Olá, Capi Higienização! Gostaria de solicitar uma avaliação:\n\n` +
            `• Nome: ${d.nome}\n` +
            `• WhatsApp: ${d.telefone}\n` +
            `• Serviço: ${d.servico}\n` +
            `• Tamanho: ${d.tamanho}\n` +
            `• Tecido: ${d.tecido}\n` +
            `• Bairro: ${d.bairro}\n` +
            `• Detalhes: ${d.detalhes}\n` +
            `• Fotos selecionadas: ${photos.length} (vou anexá-las na conversa).`;

        window.open(
            `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`,
            '_blank',
            'noopener'
        );
    });

    initAssistant();
});

function initAssistant() {
    const root = document.getElementById('capi-assistant');
    const toggle = document.getElementById('assistant-toggle');
    const close = document.getElementById('assistant-close');
    const box = document.getElementById('assistant-message');

    if (!root || !toggle || !box) return;

    // Estilos do atendimento guiado
    const css = document.createElement('style');

    css.textContent = `
        .capi-assistant {
            right: 12px;
            bottom: 10px;
            max-width: calc(100vw - 20px);
        }

        .assistant-avatar {
            width: 82px;
            height: 94px;
        }

        .assistant-message {
            width: min(360px, calc(100vw - 24px));
            max-height: 76vh;
            overflow: auto;
            padding: 16px;
        }

        .capi-assistant.is-collapsed .assistant-message {
            display: none;
        }

        .capi-flow {
            border-top: 1px solid #e5edf2;
            margin-top: 12px;
            padding-top: 12px;
        }

        .capi-flow small {
            font-size: 11px;
            color: #718493;
            font-weight: 700;
        }

        .capi-flow h3 {
            font: 800 17px Manrope, sans-serif;
            color: #0b3553;
            margin: 10px 0;
        }

        .capi-progress {
            height: 6px;
            background: #e8eff3;
            border-radius: 9px;
            overflow: hidden;
            margin: 8px 0 13px;
        }

        .capi-progress span {
            display: block;
            height: 100%;
            background: #b9eb5d;
        }

        .capi-options {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 8px;
        }

        .capi-contact-fields {
            grid-template-columns: 1fr;
        }

        .capi-option {
            min-height: 42px;
            padding: 9px;
            border: 1px solid #d6e3eb;
            border-radius: 9px;
            background: #f8fbfd;
            color: #17394e;
            font-size: 12px;
            font-weight: 700;
            text-align: left;
            cursor: pointer;
        }

        .capi-actions {
            display: flex;
            flex-wrap: wrap;
            gap: 10px;
            margin-top: 12px;
        }

        .capi-actions button {
            border: 0;
            background: none;
            color: #176b91;
            font-size: 11px;
            font-weight: 800;
            padding: 5px 0;
            cursor: pointer;
        }

        .capi-summary {
            background: #f1f7fa;
            padding: 11px;
            border-radius: 9px;
            font-size: 12px;
            line-height: 1.6;
            color: #294657;
        }

        .capi-summary p,
        .capi-note {
            font-size: 10px;
            line-height: 1.5;
            color: #637988;
        }

        .capi-wa {
            display: block;
            text-align: center;
            margin-top: 12px;
            padding: 12px;
            background: #b9eb5d;
            border-radius: 9px;
            color: #17334a;
            font-weight: 800;
            font-size: 12px;
        }

        .capi-input {
            width: 100%;
            padding: 10px;
            border: 1px solid #d6e3eb;
            border-radius: 8px;
        }

        @media (max-width: 480px) {
            .assistant-avatar {
                width: 70px;
                height: 80px;
            }

            .assistant-message {
                width: calc(100vw - 16px);
                max-height: 74vh;
                padding: 13px;
            }
        }
    `;

    document.head.appendChild(css);

    // Chat fechado inicialmente
    root.classList.add('is-collapsed');
    toggle.setAttribute('aria-expanded', 'false');

    const intro = box.querySelector(':scope > p');

    if (intro) {
        intro.textContent =
            'Responda algumas perguntas rápidas e receba uma estimativa inicial pelo WhatsApp.';
    }

    box.querySelector(':scope > a')?.remove();

    const flow = document.createElement('div');
    flow.className = 'capi-flow';
    box.appendChild(flow);

    // Etapas do atendimento
    const list = [
        [
            'item',
            'O que você deseja higienizar?',
            ['Sofá', 'Colchão', 'Poltrona', 'Cadeira', 'Tapete']
        ],
        [
            'size',
            'Qual é o tamanho ou modelo?',
            null
        ],
        [
            'fabric',
            'Você sabe qual é o tecido?',
            [
                'Suede / poliéster',
                'Linho',
                'Veludo',
                'Chenille',
                'Couro / courino',
                'Não sei informar'
            ]
        ],
        [
            'soil',
            'Como está a sujidade?',
            ['Leve', 'Média', 'Pesada']
        ],
        [
            'neighborhood',
            'Em qual bairro será o atendimento?',
            [
                'São Pedro',
                'Centro',
                'Cascatinha',
                'Bom Pastor',
                'Outro bairro'
            ]
        ],
        [
            'photo',
            'Você tem foto para enviar?',
            [
                'Sim, vou enviar',
                'Ainda não tenho foto'
            ]
        ],
        [
            'name',
            'Qual é o seu nome?',
            null
        ],
        [
            'phone',
            'Qual telefone com DDD podemos usar para retornar?',
            null
        ]
    ];

    // Opções de tamanho conforme o serviço
    const sizeOpts = () => {
        if (S.item === 'Sofá') {
            return [
                '2 lugares',
                '3 lugares',
                'Retrátil',
                'Outro modelo'
            ];
        }

        if (S.item === 'Colchão') {
            return [
                'Solteiro',
                'Casal',
                'Queen',
                'King'
            ];
        }

        if (S.item === 'Poltrona') {
            return [
                '1 poltrona',
                '2 poltronas',
                'Mais de 2'
            ];
        }

        if (S.item === 'Cadeira') {
            return [
                '1 cadeira',
                '2 a 4 cadeiras',
                '5 ou mais'
            ];
        }

        return [
            'Pequeno',
            'Médio',
            'Grande',
            'Não sei informar'
        ];
    };

    const neighborhoodError = value => {
        const normalized = value
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .toLowerCase()
            .trim();

        if (value.trim().length < 3) {
            return 'Digite o nome do bairro (pelo menos 3 caracteres).';
        }

        if (!/^[\p{L}\p{M}\d][\p{L}\p{M}\d .'-]*$/u.test(value.trim())) {
            return 'Use apenas o nome do bairro, sem símbolos ou texto adicional.';
        }

        const blockedPhrases = [
            'qualquer lugar',
            'qualquer bairro',
            'onde judas perdeu as botas',
            'onde judas perdeu a bota',
            'nao sei',
            'tanto faz'
        ];

        if (blockedPhrases.some(phrase => normalized.includes(phrase))) {
            return 'Informe o nome do bairro onde será o atendimento.';
        }

        const profanity = new Set([
            'arrombado', 'bosta', 'buceta', 'cacete', 'caralho', 'cu',
            'desgraca', 'foda', 'foder', 'fdp', 'merda', 'piranha',
            'pora', 'porra', 'puta', 'puto', 'viado'
        ]);
        const words = normalized
            .split(/[^a-z0-9]+/)
            .filter(Boolean)
            .map(word => word.replace(/(.)\1+/g, '$1'));

        if (words.some(word => profanity.has(word))) {
            return 'Informe um bairro válido, sem palavrões.';
        }

        if (!/[\p{L}]/u.test(value)) {
            return 'O nome do bairro precisa conter letras.';
        }

        return '';
    };

    // Consulta de preço inicial
    const price = () => {
        return prices[`${S.item}|${S.size}`] || null;
    };

    const money = n => {
        return n.toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        });
    };

    // Montagem da mensagem para WhatsApp
    function url() {
        const n = price();

        const msg =
            `Olá, Capi Higienização! Gostaria de solicitar uma avaliação.\n\n` +
            `• Nome: ${S.name || 'Vou informar na conversa'}\n` +
            `• Telefone: ${S.phone || 'Este número do WhatsApp'}\n` +
            `• Item: ${S.item}\n` +
            `• Tamanho/modelo: ${S.size}\n` +
            `• Tecido: ${S.fabric}\n` +
            `• Sujidade: ${S.soil}\n` +
            `• Bairro: ${S.neighborhood}\n` +
            `• Foto: ${S.photo}\n` +
            `• Referência: ${n ? `a partir de ${money(n)}` : 'sob orçamento individual'}\n\n` +
            `Se necessário, vou anexar fotos nesta conversa. ` +
            `Entendo que o valor final depende da avaliação de tamanho, tecido e sujidade.`;

        return `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;
    }

    // Renderização das etapas
    function render() {
        if (step === list.length) {
            summary();
            return;
        }

        const [key, title, opts] = list[step];

        const choices = key === 'size'
            ? sizeOpts()
            : opts;

        const percent = Math.round(step / list.length * 100);

        flow.innerHTML = `
            <small>PASSO ${step + 1} DE ${list.length}</small>

            <div class="capi-progress"
                 role="progressbar"
                 aria-valuenow="${percent}"
                 aria-valuemin="0"
                 aria-valuemax="100">

                <span style="width:${percent}%"></span>
            </div>

            <h3>${title}</h3>

            <div class="capi-options"></div>
            <p class="capi-note" data-contact-feedback role="alert"></p>

            <div class="capi-actions">
                <button data-a="back" ${step === 0 ? 'disabled' : ''}>
                    ← Voltar
                </button>

                <button data-a="restart">
                    Recomeçar
                </button>

                <button data-a="wa">
                    WhatsApp direto
                </button>
            </div>
        `;

        const optsBox = flow.querySelector('.capi-options');

        if (key === 'name' || key === 'phone') {
            optsBox.classList.add('capi-contact-fields');

            const input = document.createElement('input');
            const next = document.createElement('button');

            input.className = 'capi-input';
            input.type = key === 'phone' ? 'tel' : 'text';
            input.autocomplete = key === 'phone' ? 'tel' : 'name';
            input.inputMode = key === 'phone' ? 'tel' : 'text';
            input.maxLength = key === 'phone' ? 16 : 80;
            input.placeholder = key === 'phone' ? '(32) 99999-9999' : 'Digite seu nome';
            input.setAttribute('aria-label', title);
            input.value = S[key];

            next.type = 'button';
            next.className = 'capi-option';
            next.textContent = key === 'phone' ? 'Ver resumo' : 'Continuar';

            next.addEventListener('click', () => {
                const value = input.value.trim();
                const feedback = flow.querySelector('[data-contact-feedback]');

                if (key === 'name' && value.length < 2) {
                    feedback.textContent = 'Digite seu nome para continuar.';
                    input.focus();
                    return;
                }

                if (key === 'phone' && !/^\d{10,11}$/.test(value.replace(/\D/g, ''))) {
                    feedback.textContent = 'Confira o telefone com DDD. Exemplo: (32) 99999-9999.';
                    input.focus();
                    return;
                }

                S[key] = value;
                step++;
                render();
            });

            input.addEventListener('keydown', event => {
                if (event.key === 'Enter') next.click();
            });

            optsBox.append(input, next);
            input.focus();
        }

        (choices || []).forEach(choice => {
            const b = document.createElement('button');

            b.type = 'button';
            b.className = 'capi-option';
            b.textContent = choice;

            b.addEventListener('click', () => {

                if (key === 'neighborhood' && choice === 'Outro bairro') {
                    optsBox.innerHTML = `
                        <input
                            class="capi-input"
                            maxlength="70"
                            placeholder="Digite o nome do bairro"
                            aria-label="Nome do bairro"
                        >

                        <button class="capi-option" type="button">Continuar</button>
                    `;

                    const input = optsBox.querySelector('input');
                    const next = optsBox.querySelector('button');
                    const feedback = flow.querySelector('[data-contact-feedback]');
                    optsBox.classList.add('capi-contact-fields');

                    const continueWithNeighborhood = () => {
                        const value = input.value.trim();
                        const error = neighborhoodError(value);

                        if (error) {
                            feedback.textContent = error;
                            input.focus();
                            return;
                        }

                        S.neighborhood = value;
                        step++;
                        render();
                    };

                    next.addEventListener('click', continueWithNeighborhood);
                    input.addEventListener('keydown', event => {
                        if (event.key === 'Enter') continueWithNeighborhood();
                    });
                    input.focus();
                    return;
                }

                S[key] = choice;

                if (key === 'item') {
                    S.size = '';
                    S.fabric = '';
                    S.soil = '';
                    S.neighborhood = '';
                    S.photo = '';
                    S.name = '';
                    S.phone = '';
                }

                step++;
                render();
            });

            optsBox.appendChild(b);
        });

        flow.querySelector('[data-a="back"]')
            .addEventListener('click', () => {
                if (step > 0) step--;
                render();
            });

        flow.querySelector('[data-a="restart"]')
            .addEventListener('click', restart);

        flow.querySelector('[data-a="wa"]')
            .addEventListener('click', () => {
                window.open(url(), '_blank', 'noopener');
            });
    }

    // Resumo final
    function summary() {
        const n = price();

        const priceText = n
            ? `A partir de ${money(n)}`
            : 'Valor sob orçamento individual';

        const travel = S.neighborhood === 'São Pedro'
            ? 'Para São Pedro, não há taxa de deslocamento.'
            : 'A eventual taxa de deslocamento é confirmada conforme o bairro.';

        const esc = s => String(s).replace(/[&<>"']/g, c => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        }[c]));

        flow.innerHTML = `
            <small>RESUMO DA SOLICITAÇÃO</small>

            <div class="capi-progress">
                <span style="width:100%"></span>
            </div>

            <div class="capi-summary">

                <strong>Nome:</strong>
                ${esc(S.name)}
                <br>

                <strong>Telefone:</strong>
                ${esc(S.phone)}
                <br>

                <strong>Item:</strong>
                ${esc(S.item)}
                <br>

                <strong>Tamanho:</strong>
                ${esc(S.size)}
                <br>

                <strong>Tecido:</strong>
                ${esc(S.fabric)}
                <br>

                <strong>Sujidade:</strong>
                ${esc(S.soil)}
                <br>

                <strong>Bairro:</strong>
                ${esc(S.neighborhood)}
                <br>

                <strong>Foto:</strong>
                ${esc(S.photo)}

                <hr>

                <strong>Referência:</strong>
                ${priceText}

                <p>
                    ${travel}
                    O valor final depende da avaliação do tamanho,
                    tecido e sujidade. A equipe confirma o orçamento
                    após analisar as informações e, se possível, as fotos.
                </p>

            </div>

            <a
                class="capi-wa"
                href="${url()}"
                target="_blank"
                rel="noopener"
            >
                Enviar resumo pelo WhatsApp ↗
            </a>

            <div class="capi-actions">

                <button data-a="back">
                    ← Corrigir respostas
                </button>

                <button data-a="restart">
                    Recomeçar
                </button>

                <button data-a="close">
                    Fechar atendimento
                </button>

            </div>

            <p class="capi-note">
                Anexe a foto diretamente na conversa do WhatsApp,
                se tiver selecionado essa opção.
            </p>
        `;

        flow.querySelector('[data-a="back"]')
            .addEventListener('click', () => {
                step = list.length - 1;
                render();
            });

        flow.querySelector('[data-a="restart"]')
            .addEventListener('click', restart);

        flow.querySelector('[data-a="close"]')
            .addEventListener('click', () => setOpen(false));
    }

    // Reiniciar atendimento
    function restart() {
        Object.keys(S).forEach(k => {
            S[k] = '';
        });

        step = 0;
        render();
    }

    // Abrir e fechar chat
    function setOpen(open) {
        root.classList.toggle('is-collapsed', !open);

        toggle.setAttribute(
            'aria-expanded',
            String(open)
        );

        if (open) {
            render();
        } else {
            toggle.focus();
        }
    }

    toggle.addEventListener('click', () => {
        setOpen(root.classList.contains('is-collapsed'));
    });

    close?.addEventListener('click', () => {
        setOpen(false);
    });

    render();
}
})();
