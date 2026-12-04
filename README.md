# Ajudaí - Gerencie chamados de suporte de forma simples e organizada.

**Ajudaí** é um painel web para abrir, acompanhar e resolver chamados de suporte de TI de uma empresa. Tudo roda direto no navegador, sem servidor: os dados ficam salvos no seu próprio dispositivo.

Feito para equipes de suporte que precisam controlar prioridades, prazos e responsáveis, com indicadores em tempo real, relatórios exportáveis e tema claro e escuro.

<img width="1910" height="1078" alt="image" src="https://github.com/user-attachments/assets/387b0b70-3a5a-4d6c-b181-c5f4de0011bf" />

---

## Sobre o Projeto

Este projeto nasceu da vontade de criar um sistema de chamados simples, bonito e realmente útil no dia a dia de um setor de suporte, sem depender de back-end.

A proposta foi desenvolver uma aplicação completa com React e JavaScript, praticando componentes, props, estados com `useState`, navegação entre telas, formulários com validação e persistência de dados no navegador.

O objetivo principal foi praticar lógica de programação e desenvolvimento front-end em um projeto com regras de negócio reais: prioridades com prazo, status, responsáveis, equipe técnica, solicitações de cadastro e relatórios.

---

## Funcionalidades

- **Login com validação** - acesso à plataforma, com recuperação e redefinição de senha.
- **Solicitação de cadastro** - novos usuários pedem acesso e a solicitação é revisada pela equipe.
- **Início com indicadores** - totais e gráficos calculados em tempo real a partir dos chamados.
- **Lista de chamados** - busca, filtros e paginação.
- **Novo chamado** - formulário com validação, categoria, prioridade e setor.
- **Acompanhamento do chamado** - editar, resolver, cancelar, comentar e atualizar status e responsável, com histórico de atividades.
- **Prioridades com prazo** - Crítica (2 h), Alta (4 h), Média (8 h) e Baixa (24 h).
- **Equipe técnica** - lista com filtros, perfil de cada técnico, disponibilidade, convite e remoção.
- **Solicitações de cadastro** - revisão, aprovação e recusa dos pedidos de acesso.
- **Relatórios** - filtros, gráfico, tabela e exportação em `.csv` ou `.json`.
- **Notificações** - avisos de ações importantes, com marcação de lidas.
- **Perfil, segurança e configurações** - dados da conta, alteração de senha e preferências.
- **Tema claro e escuro** - alternância com um clique, salva no navegador.
- **Layout responsivo** - menu lateral adaptado para o celular.
- **Dados salvos localmente** - tudo é guardado no `localStorage`, então nada se perde ao atualizar a página.

---

## Tecnologias

- HTML
- CSS
- JavaScript 
- [React](https://react.dev/)
- [React Router](https://reactrouter.com/)
- [Vite](https://vitejs.dev/)
- Figma

---

## APIs e bibliotecas

- BrasilAPI (feriados): cálculo do prazo dos chamados em dias úteis.
- EmailJS: envio do código de verificação, do e-mail de boas-vindas e do link de recuperação de senha.
- RandomUser: fotos dos avatares.
- Chart.js: gráfico de chamados no painel inicial.
- jsPDF: exportação de relatórios em PDF.

---

## Como Usar

1. Abra o link do projeto no navegador: https://ajudai-senai.vercel.app/
2. Entre com a conta de teste: `suporte@ajudai.com` / `ajudai123`.
3. Veja os indicadores na tela **Início**.
4. Crie um chamado em **Novo chamado** e acompanhe pela lista.
5. Use a busca e os filtros para encontrar o que precisa.
6. Abra um chamado para comentar, mudar o status ou o responsável e resolvê-lo.
7. Consulte a **Equipe** e as **Solicitações** de cadastro.
8. Gere e exporte dados em **Relatórios**.
9. Alterne entre o tema claro e o escuro pelo menu.

---

## Projeto Online

Acesse o projeto diretamente pelo navegador:  
 https://ajudai-senai.vercel.app/

---

## Protótipo

Veja o protótipo das telas no Figma:  
https://www.figma.com/proto/Z4Ygmfm5TqVd71TgajVuG4/ajudai?node-id=0-1&t=i3MRhgm8QHzkns0w-1

---

## Aprendizados

Durante o desenvolvimento deste projeto foi possível aprender:

- Organização de uma aplicação em componentes React reutilizáveis
- Comunicação entre componentes com props
- Gerenciamento de estado com `useState` e estado global com Context
- Criação de um hook próprio para persistir dados no `localStorage`
- Navegação entre telas com rotas e parâmetros de URL
- Manipulação de listas com `map()`, `filter()` e `find()`
- Formulários com validação e feedback para o usuário
- Exportação de dados em CSV e JSON no navegador
- Tema claro e escuro com variáveis CSS
- Trabalho em equipe com Git, branches `feature/*`, `develop`, Pull Requests e Kanban

---

## Equipe de Desenvolvimento

- <img src="https://github.com/guilherm-xd.png?size=24" width="24" align="absmiddle"> [Guilherme Miranda Murillo](https://github.com/guilherm-xd)
- <img src="https://github.com/Gustavo-0093.png?size=24" width="24" align="absmiddle"> [Gustavo Oliveira Almeida](https://github.com/Gustavo-0093)
- <img src="https://github.com/devMiraPy.png?size=24" width="24" align="absmiddle"> [Nicolas da Silva Mira](https://github.com/devMiraPy)
