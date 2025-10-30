# API Agregador de Links (Link-Aggregator API)

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)

## 📖 Sobre o Projeto

Esta é uma API RESTful simples, construída com Node.js e Express, que replica a funcionalidade de backend de um serviço de "agregador de links" (como o Linktree).

O objetivo deste projeto foi demonstrar a criação de um servidor backend do zero, implementando um CRUD (Create, Read, Update, Delete) completo, manipulação de rotas dinâmicas e middleware para JSON.

**Status do Projeto:** 100% Concluído ✅

---

## 🛠️ Tecnologias Utilizadas

* **Node.js:** Ambiente de execução do JavaScript no lado do servidor.
* **Express.js:** Framework para criação do servidor e gerenciamento das rotas da API.
* **Nodemon:** Utilitário para reiniciar o servidor automaticamente durante o desenvolvimento.

---

## 🚀 Como Executar o Projeto

1.  **Clone o repositório:**
    ```bash
    git clone [https://github.com/allissonchervenski/agregador-links-api.git](https://github.com/allissonchervenski/agregador-links-api.git)
    ```

2.  **Entre na pasta do projeto:**
    ```bash
    cd agregador-links-api
    ```

3.  **Instale as dependências:**
    ```bash
    npm install
    ```

4.  **Execute o servidor em modo de desenvolvimento:**
    (O servidor irá reiniciar automaticamente a cada alteração)
    ```bash
    npm run dev
    ```

5.  O servidor estará rodando em `http://localhost:3000`.

---

## 📚 Documentação da API

A API implementa operações CRUD completas para perfis de usuários e seus links.

### Usuários

| Método | Endpoint | Descrição | Exemplo de Body (JSON) |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/user` | Cria um novo perfil de usuário. | `{"username":"meu-user", "links": [...]}` |
| `GET` | `/api/:username` | Busca um perfil de usuário específico. | N/A |
| `PUT` | `/api/:username` | Substitui a lista de links de um usuário. | `{"links": [...]}` |
| `DELETE` | `/api/:username` | Deleta um perfil de usuário completo. | N/A |

### Links (dentro de um Usuário)

| Método | Endpoint | Descrição | Exemplo de Body (JSON) |
| :--- | :--- | :--- | :--- |
| `DELETE` | `/api/:username/link` | Deleta um link específico da lista do usuário. | `{"title": "Título do Link a Deletar"}` |
