# App Mobile - Lista de Livros Favoritos

## Nome completo do aluno
Gustavo Maioli Rossetti Pereira

## Descrição do projeto
Aplicativo mobile desenvolvido com Ionic Framework e Vue.js 3 que permite ao usuário visualizar uma lista de livros favoritos com informações detalhadas. O projeto tem foco exclusivo na construção das interfaces (UI), sem integração com banco de dados ou APIs.

## Telas desenvolvidas

1. **Tela de Login**
   - Campos: e-mail e senha
   - Botão Entrar
   - Link para Recuperar Senha
   - Link para Criar Conta

2. **Tela de Cadastro**
   - Campos: nome, e-mail, senha e confirmar senha
   - Botão Cadastrar
   - Botão Voltar

3. **Tela de Recuperação de Senha**
   - Campo de e-mail
   - Botão Recuperar Senha
   - Botão Voltar

4. **Página Home**
   - Lista de livros favoritos em grid
   - Cada item exibe: imagem, título, autor, ano e gênero do livro
   - Ao clicar em um livro, usuário é direcionado para a tela de detalhes
   - Botão Sair

5. **Página de Detalhes do Livro**
   - Exibe: imagem, título, autor, descrição, ano, gênero, número de páginas e editora
   - Dados mockados utilizando arrays
   - Botão Voltar para Home

## Tecnologias utilizadas
- Ionic Framework 7
- Vue.js 3
- TypeScript
- Vue Router
- Ionicons

## Como rodar o projeto

### Pré-requisitos
- Node.js instalado
- npm ou yarn

### Passos para executar

1. Clone o repositório
```bash
git clone https://github.com/seu-usuario/avaliacao-gabriel.git
Acesse a pasta do projeto

bash
cd avaliacao-gabriel
Instale as dependências

bash
npm install
Execute o projeto

bash
ionic serve
O aplicativo estará disponível em http://localhost:8100