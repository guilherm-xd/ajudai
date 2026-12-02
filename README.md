# ajudai

Sistema de chamados de suporte feito com React, JavaScript e localStorage.

## Como rodar

```
npm install
npm run dev
```

Conta de teste: suporte@ajudai.com / ajudai123

## Funcionalidades

- Login com validação, recuperação e redefinição de senha, solicitação de cadastro
- Início com indicadores e gráficos calculados a partir dos chamados
- Lista de chamados com busca, filtros e paginação
- Novo chamado, editar, resolver, cancelar, comentar e atualizar status e responsável
- Equipe com filtros, perfil do técnico, convite, solicitações e remoção
- Relatórios com filtros, gráfico, tabela e exportação em CSV ou JSON
- Perfil, segurança, alterar senha, configurações, notificações e página 404
- Tema claro e escuro, layout responsivo e menu lateral no celular
- Dados salvos no localStorage

## Pastas

- src/paginas: uma tela por arquivo
- src/componentes: Layout, Modal, Paginacao, Avatar, Aviso e ícones
- src/contexto: estado global
- src/hooks: useArmazenamento
- src/dados: dados iniciais

## Publicação

npm run build gera a pasta dist. O redirecionamento para o index.html já está configurado para Vercel e Netlify.
