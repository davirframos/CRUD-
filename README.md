# Sistema de Armazenamento de Dados Pessoais

## Visão Geral
Este projeto é uma aplicação simples em JavaScript para gerenciar dados pessoais (nome, data de nascimento, telefone e email). Utiliza o padrão Factory para criar objetos `Person`, armazena os dados no `localStorage` e suporta operações básicas de CRUD (criar, ler, atualizar, deletar).

## Como Usar
1. Faça o download do repositorio ou clone o repositorio.
2. Abra o arquivo `index.html` em um navegador web.
3. Use o formulário para adicionar uma nova pessoa, inserindo nome, data de nascimento (usando o seletor de data), telefone e email.
4. Veja a lista de pessoas registradas abaixo do formulário.
5. Use o campo de busca para filtrar pessoas por nome ou email.
6. Clique no botão "Editar" para atualizar os dados de uma pessoa ou no botão "Deletar" para removê-la da lista.
7. Ao editar, modifique os dados no formulário e clique em "Salvar Alterações" ou "Cancelar" para voltar ao modo de adição.

## Estrutura do Projeto
- `src/`  
  - `controllers/RegistrationController.js`: Gerencia as interações do usuário e conecta os componentes.
  - `css/style.css`: Estilização básica para a página HTML.
  - `factories/PersonFactory.js`: Implementa o padrão Factory para criar objetos `Person`.
  - `models/Person.js`: Define a classe `Person`.
  - `services/StorageManager.js`: Gerencia as operações no `localStorage`.
- `index.html`: Arquivo HTML principal da aplicação.

## Processo de Desenvolvimento
- O projeto foi desenvolvido seguindo os passos especificados: clonagem do repositório, criação de uma branch (`davi-ramos`) e implementação da solução.
- O padrão Factory foi utilizado para criar objetos `Person`, garantindo um design limpo e modular.
- O `localStorage` foi usado para persistir os dados, com métodos para criar, ler, atualizar e deletar registros.

## Código Fonte
O código está organizado na estrutura acima, com cada arquivo lidando com uma responsabilidade específica. O `RegistrationController` orquestra o fluxo da aplicação, enquanto o `StorageManager` gerencia a persistência.

## Dificuldades Conhecidas
- Gerenciar o botão "Deletar" exigiu tornar a instância `controller` acessível globalmente.
- Tive dúvidas sobre como usar o padrão Factory e por que usá-lo neste projeto.   

## Autor
- Nome: Davi Ramos
- GitHub: https://github.com/davirframos
