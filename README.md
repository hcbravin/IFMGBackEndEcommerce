# Sistema de Vendas — Avaliação Prática de Banco de Dados

Projeto desenvolvido como **avaliação prática** da disciplina de **Banco de Dados**, utilizando **Node.js**, **Express**, **MySQL**, **MongoDB** e **Handlebars (HBS)**.

O sistema implementa um **e-commerce simplificado**, demonstrando o uso integrado de **banco relacional** e **não relacional**, conforme o conteúdo visto em aula.

---

## 📌 Objetivo do Projeto

Demonstrar, de forma prática:

* CRUD em banco **relacional (MySQL)**
* CRUD e consultas em banco **não relacional (MongoDB)**
* Integração entre os dois modelos
* Separação de responsabilidades (MVC)
* Implementação de rotas, controllers e views

---

## 🧱 Tecnologias Utilizadas

* **Node.js**
* **Express.js**
* **MySQL** (via Sequelize)
* **MongoDB** (via Mongoose)
* **Handlebars (HBS)**
* **Bootstrap 5 (offline)**

---

## 🗂️ Estrutura do Projeto

```
├── app.js
├── config
│   ├── db_sequelize.js
│   └── db_mongodb.js
├── controllers
│   ├── controllerIndex.js
│   └── controllerVendas.js
├── models
│   ├── relacional
│   │   └── modelo_relacional.js
│   └── nao_relacional
│       └── Produto.js
├── routes
│   ├── rotasIndex.js
│   └── rotasVendas.js
├── views
│   ├── layout.hbs
│   └── *.hbs
├── public
│   └── bootstrap
│       ├── css
│       └── js
└── README.md
```

---

## 🧠 Modelagem de Dados

### MongoDB (Não Relacional)

Utilizado para **Produtos**, devido à flexibilidade estrutural:

* Nome
* Preço
* Estoque
* Detalhes dinâmicos (`Mixed`)

### MySQL (Relacional)

Utilizado para **Pedidos**, garantindo integridade:

* Usuário
* Pedido
* Itens do Pedido
* Status do pedido

---

## 🛒 Funcionalidades Implementadas

### Produtos (MongoDB)

* Cadastro e listagem
* Visualização de detalhes
* Atualização automática de estoque

### Pedidos (MySQL)

* Criação de pedido
* Associação de itens
* Cálculo de valor total
* Gerenciamento de status:

  * Concluído
  * Cancelado
  * Suspenso

### Dashboard (MongoDB)

* Total de produtos
* Produtos com estoque baixo
* Produtos acima de determinado valor
* Pesquisa por nome (regex)

### Gerenciamento de Pedidos

* Tabela administrativa contendo:

  * Data do pedido
  * Usuário
  * Última atualização
  * Valor total
  * Produtos distintos
  * Status
  * Ações

---

## 🌱 Povoamento de Dados

O sistema possui uma rota específica para povoamento automático:

```
/vendas/povoamento
```

Essa rota cria:

* Usuários (MySQL)
* Produtos (MongoDB)
* Pedidos e itens (MySQL)

Facilitando testes e correção da avaliação.

---

## 🎨 Interface

* Interface construída com **Bootstrap 5**
* Bootstrap servido **offline** (sem CDN)
* Layout simples, funcional e compatível com ambiente de prova

---

## ▶️ Como Executar o Projeto

### Pré-requisitos

* Node.js
* MySQL em execução
* MongoDB em execução

### Passos

```bash
npm install
npm start
```

Acesse:

```
http://localhost:3000
```

---

## 🧪 Observações Acadêmicas

* MongoDB foi utilizado para dados flexíveis (produtos)
* MySQL foi utilizado para dados transacionais (pedidos)
* O valor total do pedido é calculado a partir dos itens
* O dashboard utiliza exclusivamente consultas NoSQL

---

## 👨‍🏫 Autor

Projeto desenvolvido para fins acadêmicos, seguindo o material apresentado em aula.

---

## ✅ Status do Projeto

✔ Concluído
