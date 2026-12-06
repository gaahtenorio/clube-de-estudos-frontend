
# Clube de Estudos — Frontend

Aplicação desenvolvida para o projeto Clube de Estudos, com o objetivo de facilitar a organização e o acompanhamento de atividades acadêmicas.

O aplicativo permite que os estudantes cadastrem tarefas, acompanhem seus prazos, definam prioridades e controlem suas atividades pendentes e concluídas.

## Tecnologias utilizadas

- React Native
- Expo
- JavaScript
- Axios
- React Native Web

## Funcionalidades

- Visualizar atividades cadastradas.
- Cadastrar novas atividades.
- Editar atividades existentes.
- Excluir atividades.
- Marcar atividades como concluídas.
- Reabrir atividades concluídas.
- Definir prioridade das atividades.
- Informar disciplina e data de entrega.
- Visualizar o resumo de atividades pendentes e concluídas.

## Estrutura do projeto

```text
clube-de-estudos-frontend/
├── src/
│   ├── components/
│   ├── screens/
│   │   ├── HomeScreen.js
│   │   └── CadastroAtividadeScreen.js
│   └── services/
│       └── api.js
├── App.js
├── package.json
└── README.md
```

## Instalação

Clone o repositório:

```bash
git clone https://github.com/gaahtenorio/clube-de-estudos-frontend.git
```

Entre na pasta:

```bash
cd clube-de-estudos-frontend
```

Instale as dependências:

```bash
npm install
```

## Configuração da API

O frontend utiliza Axios para se comunicar com o backend.

No arquivo `src/services/api.js`, configure o endereço da API:

```javascript
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3000/api'
});

export default api;
```

Certifique-se de que o backend esteja em execução antes de utilizar o aplicativo.

## Executando o projeto

Inicie o Expo:

```bash
npx expo start
```

Para executar diretamente no navegador:

```bash
npm run web
```

Para Android:

```bash
npm run android
```

Para iOS:

```bash
npm run ios
```

## Integração com o backend

A aplicação frontend consome a API REST desenvolvida com Node.js e Express.

Os dados das atividades são armazenados no MongoDB por meio do backend, permitindo que as informações permaneçam salvas mesmo após fechar o aplicativo.

## Projeto acadêmico

**Clube de Estudos**

Aplicação desenvolvida com o objetivo de auxiliar estudantes na organização de suas tarefas e no acompanhamento de suas atividades acadêmicas.
