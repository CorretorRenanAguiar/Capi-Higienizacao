# PROJETO: PLATAFORMA INTELIGENTE DE ORÇAMENTOS — CAPI HIGIENIZAÇÃO

## 1. OBJETIVO DO SISTEMA

Desenvolver uma plataforma web para a empresa Capi Higienização, cujo objetivo é permitir que clientes solicitem orçamentos de serviços de higienização de estofados de maneira digital, organizada e inteligente.

O sistema deverá funcionar por meio de um fluxo interativo, no qual o cliente informa progressivamente as características do produto que deseja higienizar.

A plataforma deverá coletar informações sobre:

- Tipo de estofado.
- Modelo e dimensões.
- Quantidade de peças.
- Características do tecido.
- Cor.
- Estado de conservação.
- Tipos de manchas.
- Presença de odores.
- Presença de animais domésticos.
- Localização do imóvel.
- Condições de acesso.
- Fotografias do produto.

O objetivo é estruturar essas informações para permitir uma avaliação comercial mais precisa e preparar o sistema para futuras integrações com inteligência artificial e aprendizado de máquina.

## 2. CONCEITO DE NAVEGAÇÃO

O site deverá funcionar como um buscador inteligente, utilizando navegação por etapas e perguntas condicionais.

O cliente não deverá receber um formulário extenso com dezenas de campos simultaneamente.

Em vez disso, o sistema deverá apresentar uma pergunta por vez ou pequenos conjuntos de perguntas relacionadas.

As próximas perguntas deverão ser determinadas pelas respostas anteriores.

Exemplo:

Se o cliente selecionar SOFÁ, o sistema deverá apresentar perguntas específicas sobre sofás.

Se selecionar COLCHÃO, deverá apresentar perguntas específicas sobre colchões.

Se selecionar TAPETE, deverá apresentar perguntas específicas sobre tapetes.

O sistema deverá possuir:

- Indicador de progresso.
- Navegação entre etapas.
- Botão para avançar.
- Botão para voltar.
- Validação dos campos.
- Armazenamento temporário das respostas.
- Resumo final da solicitação.

O cliente deverá poder retornar a uma etapa anterior e modificar suas respostas sem perder os demais dados.

## 3. ESTRUTURA DAS ETAPAS

### ETAPA 1 — INÍCIO

Apresentar uma página inicial explicando o funcionamento da plataforma.

Disponibilizar um botão para iniciar a solicitação de orçamento.

O cliente deverá compreender que precisará informar as características do produto e enviar fotografias para avaliação.

### ETAPA 2 — SELEÇÃO DO PRODUTO

Apresentar cartões de seleção para:

1. Sofá.
2. Colchão.
3. Tapete.
4. Poltrona.
5. Cadeiras.
6. Cabeceira.
7. Puff.
8. Banco automotivo.
9. Outros estofados.

Cada opção deverá direcionar para um fluxo de perguntas específico.

### ETAPA 3 — CARACTERÍSTICAS DO PRODUTO

O conteúdo desta etapa deverá variar conforme o produto selecionado.

#### 3.1. COLCHÕES

Perguntar:

- Tamanho: solteiro, casal, queen size, king size ou super king.
- Quantidade de colchões.
- Possui pillow top?
- Possui uma ou duas faces utilizáveis?
- Cor predominante.
- Outras características relevantes.

#### 3.2. SOFÁS

Perguntar:

- É retrátil?
- É reclinável?
- É sofá-cama?
- Quantos lugares possui?
- Quantas almofadas soltas possui?
- Possui chaise?
- Qual a cor predominante?
- Quantos módulos possui, quando aplicável?

#### 3.3. TAPETES

Perguntar:

- Comprimento.
- Largura.
- Tipo de material.
- Cor.
- Possui franjas?
- Outras características.

Calcular automaticamente a área aproximada em metros quadrados.

Perguntar como será realizada a logística:

- O cliente entregará o tapete na empresa.
- A empresa deverá retirar o tapete no endereço informado.

#### 3.4. POLTRONAS

Perguntar:

- Quantidade.
- Possui almofadas removíveis?
- Possui apoio para os pés?
- Cor.
- Características adicionais.

#### 3.5. CADEIRAS

Perguntar:

- Quantidade de cadeiras.
- Possuem assento estofado?
- Possuem encosto estofado?
- São totalmente estofadas?
- Cor predominante.

#### 3.6. CABECEIRAS

Perguntar:

- Largura aproximada.
- Altura aproximada.
- Tipo de revestimento.
- Cor.
- Características adicionais.

#### 3.7. PUFFS

Perguntar:

- Quantidade.
- Formato.
- Dimensões aproximadas.
- Cor.
- Tipo de revestimento.

#### 3.8. OUTROS PRODUTOS

Disponibilizar campos para descrição do produto, quantidade e dimensões aproximadas.

## 4. ETAPA — IDENTIFICAÇÃO DO TECIDO

Apresentar opções:

- Suede.
- Linho.
- Poliéster.
- Veludo.
- Chenille.
- Jacquard.
- Outro.
- Não sei identificar.

Permitir que o cliente escolha a opção que melhor representa o material.

A opção "Não sei identificar" deverá ser aceita normalmente.

O sistema deverá estar preparado para futuramente utilizar visão computacional para auxiliar na identificação do tecido por meio das fotografias.

## 5. ETAPA — MANCHAS E ESTADO DE CONSERVAÇÃO

Perguntar se o produto apresenta manchas.

Permitir múltiplas seleções:

- Líquidos.
- Urina.
- Alimentos.
- Gordura.
- Sangue.
- Barro ou terra.
- Sujeira decorrente do uso.
- Vômito.
- Fezes.
- Mofo ou umidade.
- Outros.
- Não sei identificar.
- Não apresenta manchas aparentes.

Quando uma opção for selecionada, apresentar perguntas complementares pertinentes.

Exemplos:

URINA:
- Origem humana ou animal?
- Ocorrência recente ou antiga?
- Existe odor?
- Já houve tentativa de limpeza?

LÍQUIDOS:
- Qual líquido?
- A mancha está úmida ou seca?
- Houve tentativa de remoção?

Também perguntar:

- Quando foi realizada a última higienização?
- Existe odor no produto?
- O produto já passou por alguma limpeza anterior?
- Como o cliente avalia o estado geral de conservação?

## 6. ETAPA — ANIMAIS DOMÉSTICOS

Perguntar:

"Existem animais de estimação no ambiente?"

Opções:

- Cães.
- Gatos.
- Outros animais.
- Não possui animais.

Quando houver animais, apresentar perguntas adicionais:

- Existem pelos no estofado?
- Existe odor de animal?
- Já ocorreu urina no estofado?
- Existem manchas relacionadas aos animais?

As respostas deverão ser armazenadas individualmente.

A presença de animais não deverá gerar automaticamente a classificação de contaminação ou a existência de urina.

## 7. ETAPA — LOCALIZAÇÃO E ACESSIBILIDADE

Solicitar informações sobre o local onde o serviço será realizado.

Campos:

- CEP.
- Logradouro.
- Número.
- Bairro.
- Cidade.
- Complemento.
- Tipo de imóvel.

Tipos de imóvel:

- Casa.
- Apartamento.
- Condomínio.
- Empresa.
- Outros.

Perguntas sobre acessibilidade:

- O imóvel possui elevador?
- Qual andar?
- Existe alguma restrição de acesso?
- Há dificuldade para transportar móveis?
- Existe alguma informação importante sobre o acesso ao local?

Quando o cliente selecionar apartamento, apresentar perguntas adicionais relacionadas ao elevador e ao andar.

Essas informações serão utilizadas futuramente para avaliar a logística e eventuais custos de deslocamento e transporte.

## 8. ETAPA — FOTOGRAFIAS

Criar uma área específica para envio de fotografias.

Solicitar:

- Foto frontal.
- Foto lateral, quando aplicável.
- Foto das manchas.
- Foto aproximada do tecido.

Implementar:

- Seleção de múltiplas imagens.
- Pré-visualização.
- Remoção de imagens.
- Validação de formato.
- Validação de tamanho.
- Mensagens de orientação.

Aceitar inicialmente JPG, JPEG, PNG e WEBP.

As imagens deverão ficar disponíveis para a futura integração com um backend responsável pelo armazenamento e processamento.

Não enviar fotografias para serviços externos nesta primeira versão.

## 9. ETAPA — REVISÃO DAS INFORMAÇÕES

Antes de concluir, apresentar um resumo organizado com todas as respostas fornecidas pelo cliente.

Separar as informações em grupos:

- Produto.
- Características.
- Tecido.
- Manchas.
- Animais domésticos.
- Localização.
- Fotografias.

Disponibilizar opção de editar as respostas.

Criar botão para concluir a solicitação.

Não apresentar valores fictícios de orçamento.

## 10. ASSISTENTE VIRTUAL

O sistema deverá possuir um componente independente de assistente virtual.

A mascote oficial da Capi será inserida posteriormente como elemento visual desse componente.

IMPORTANTE: não criar, desenhar ou gerar uma nova mascote. Não tentar definir características visuais para ela. O arquivo da mascote será disponibilizado posteriormente pelo proprietário.

O componente deverá ser desenvolvido de maneira independente do restante da aplicação.

Sua estrutura deverá prever:

- Área de avatar.
- Janela de conversa.
- Área de mensagens.
- Campo de interação.
- Botão para abrir e fechar.
- Mensagens contextuais.
- Sugestões de respostas.

A mascote deverá aparecer em um espaço reservado do componente, permitindo inserir posteriormente o arquivo oficial da imagem sem precisar modificar toda a aplicação.

O assistente deverá acompanhar o fluxo de navegação.

Exemplos de comportamento:

Na página inicial:
"Olá! Vamos preparar seu orçamento?"

Na escolha do produto:
"Qual item você deseja higienizar?"

Na etapa de fotografias:
"Envie algumas fotos para ajudar na avaliação."

Na localização:
"Precisamos dessas informações para organizar o atendimento."

Inicialmente, utilizar respostas programadas.

Preparar a arquitetura para futura integração com uma API de inteligência artificial.

## 11. ORGANIZAÇÃO DOS ARQUIVOS

Utilizar HTML5, CSS3 e JavaScript puro.

Não utilizar frameworks nesta primeira fase.

Organizar os arquivos por responsabilidade.

Estrutura sugerida:

capi-higienizacao/
│
├── index.html
│
├── assets/
│   ├── images/
│   │   └── [arquivos de imagens]
│   └── icons/
│
├── css/
│   ├── reset.css
│   ├── variables.css
│   ├── global.css
│   ├── layout.css
│   ├── components.css
│   ├── navigation.css
│   ├── form.css
│   ├── assistant.css
│   └── responsive.css
│
├── js/
│   ├── main.js
│   ├── navigation.js
│   ├── form-controller.js
│   ├── product-config.js
│   ├── validation.js
│   ├── questions.js
│   ├── image-upload.js
│   ├── assistant.js
│   ├── storage.js
│   └── pricing.js
│
└── README.md

### Responsabilidade dos arquivos

index.html:
Estrutura principal e pontos de entrada da aplicação.

reset.css:
Normalização dos estilos.

variables.css:
Variáveis globais de apresentação.

global.css:
Estilos gerais.

layout.css:
Organização das áreas e estrutura visual.

components.css:
Componentes reutilizáveis.

navigation.css:
Navegação entre as etapas.

form.css:
Campos e elementos do formulário.

assistant.css:
Estrutura visual do assistente virtual e espaço reservado para a mascote.

responsive.css:
Adaptação para diferentes tamanhos de tela.

main.js:
Inicialização da aplicação.

navigation.js:
Controle das etapas.

form-controller.js:
Controle geral do formulário.

product-config.js:
Configuração das perguntas específicas de cada produto.

validation.js:
Validação dos dados.

questions.js:
Perguntas condicionais e regras de exibição.

image-upload.js:
Gerenciamento das fotografias.

assistant.js:
Funcionamento do assistente virtual.

storage.js:
Persistência temporária dos dados.

pricing.js:
Estrutura inicial do motor de precificação, sem valores comerciais inventados.

## 12. PERSISTÊNCIA DOS DADOS

Utilizar LocalStorage para manter as respostas durante a navegação.

Organizar os dados em um objeto estruturado.

Exemplo conceitual:

{
  "produto": "sofa",
  "caracteristicas": {
    "retratil": true,
    "lugares": 3,
    "almofadas": 4,
    "cor": "cinza"
  },
  "tecido": "suede",
  "pets": {
    "possui": true,
    "pelos": true,
    "odor": false,
    "urina": false
  },
  "localizacao": {},
  "manchas": [],
  "fotografias": []
}

A estrutura deverá ser consistente para futura integração com banco de dados.

Não armazenar fotografias em Base64 no LocalStorage. Utilizar armazenamento temporário no navegador durante a sessão e preparar o envio posterior ao backend.

## 13. PREPARAÇÃO PARA INTELIGÊNCIA ARTIFICIAL

A arquitetura deverá permitir futuras integrações com:

- Backend Python.
- FastAPI.
- PostgreSQL.
- Supabase Storage.
- Modelos de visão computacional.
- Modelos de aprendizado de máquina.

A inteligência artificial deverá futuramente auxiliar na identificação de características visuais dos produtos, tecidos e níveis de sujidade.

O sistema deverá separar:

1. Informações declaradas pelo cliente.
2. Informações extraídas das fotografias.
3. Resultados produzidos pelo modelo.
4. Avaliações realizadas pela equipe da empresa.

Não simular análises de IA inexistentes.

## 14. REQUISITOS TÉCNICOS

- Código modular.
- Responsabilidade única por arquivo.
- Funções reutilizáveis.
- HTML semântico.
- JavaScript organizado.
- Compatibilidade com navegadores modernos.
- Layout responsivo.
- Validação de campos.
- Tratamento de erros.
- Navegação funcional.
- Boa experiência em dispositivos móveis.
- Preparação para futura integração com backend.

## 15. METODOLOGIA DE DESENVOLVIMENTO

O desenvolvimento deverá ocorrer de forma incremental.

Não implementar todas as funcionalidades de uma vez.

FASE 1:
Estrutura inicial do site, navegação, componentes e tela inicial.

FASE 2:
Seleção de produtos e perguntas dinâmicas.

FASE 3:
Perguntas sobre tecidos, manchas e animais domésticos.

FASE 4:
Localização e acessibilidade.

FASE 5:
Upload e pré-visualização das fotografias.

FASE 6:
Resumo e conclusão da solicitação.

FASE 7:
Assistente virtual contextual.

FASE 8:
Motor de precificação e preparação para integração com backend.

Após cada fase, testar as funcionalidades antes de avançar.

## 16. PRIMEIRA EXECUÇÃO

Antes de desenvolver:

1. Analise a estrutura atual do repositório.
2. Identifique arquivos existentes.
3. Verifique se já existem componentes que podem ser aproveitados.
4. Não exclua ou sobrescreva arquivos existentes sem necessidade.
5. Apresente um breve diagnóstico da estrutura.

Depois, implemente somente a FASE 1.

A primeira entrega deverá conter uma interface funcional, com estrutura de navegação preparada para receber as próximas etapas.

Não avance para a FASE 2 sem que a primeira fase esteja concluída e validada.

Ao finalizar, informe os arquivos criados, as funcionalidades implementadas e os procedimentos para executar o site localmente.
