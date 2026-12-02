export const categorias = ["Hardware", "Software", "Rede", "Acesso", "Impressão"];
export const prioridades = ["Crítica", "Alta", "Média", "Baixa"];
export const statusLista = ["Aberto", "Em andamento", "Aguardando", "Resolvido", "Fechado", "Cancelado"];
export const prazosPorPrioridade = { Crítica: "2 h", Alta: "4 h", Média: "8 h", Baixa: "24 h" };
export const setores = ["Financeiro", "Comercial", "Recursos Humanos", "Operações", "Marketing", "Diretoria"];
export const coresAvatar = ["avAzul", "avVerde", "avRosa", "avPreto", "avRoxo"];

const responsavelPorCategoria = {
  Impressão: "Mariana Costa",
  Hardware: "Rafael Souza",
  Rede: "Juliana Alves",
  Software: "Pedro Rocha",
  Acesso: "Lucas Martins",
};

const listaChamados = [
  [1048, "Impressora do financeiro não imprime", "Impressão", "Gustavo Almeida", "Alta", "Em andamento", "Hoje, 09:12", "Financeiro"],
  [1047, "Sem acesso ao sistema de ponto", "Acesso", "Fernanda Lima", "Crítica", "Aberto", "Hoje, 08:40", "Recursos Humanos"],
  [1046, "Solicitação de mouse e teclado novos", "Hardware", "Rafael Souza", "Baixa", "Aguardando", "Ontem, 17:55", "Operações"],
  [1045, "Lentidão na rede do 2º andar", "Rede", "Juliana Alves", "Média", "Em andamento", "Ontem, 15:20", "Comercial"],
  [1044, "Instalação do pacote Office", "Software", "Pedro Rocha", "Baixa", "Resolvido", "Ontem, 11:03", "Marketing"],
  [1043, "Notebook não liga após atualização", "Hardware", "Camila Ferreira", "Crítica", "Aberto", "09/11, 16:47", "Diretoria"],
  [1042, "Redefinição de senha do e-mail", "Acesso", "Lucas Martins", "Média", "Resolvido", "09/11, 14:10", "Operações"],
  [1041, "Wi-Fi da sala de reuniões instável", "Rede", "Beatriz Nogueira", "Alta", "Fechado", "09/11, 10:32", "Comercial"],
  [1040, "Monitor com falha de imagem", "Hardware", "Aline Prado", "Média", "Em andamento", "08/11, 15:05", "Marketing"],
  [1039, "Erro ao abrir planilha de custos", "Software", "Diego Santos", "Alta", "Aberto", "08/11, 11:30", "Financeiro"],
  [1038, "Troca de toner da impressora do RH", "Impressão", "Fernanda Lima", "Baixa", "Resolvido", "07/11, 16:12", "Recursos Humanos"],
  [1037, "VPN não conecta em casa", "Rede", "Gustavo Almeida", "Alta", "Aguardando", "07/11, 09:48", "Financeiro"],
  [1036, "Liberar acesso à pasta compartilhada", "Acesso", "Camila Ferreira", "Média", "Resolvido", "06/11, 17:20", "Diretoria"],
  [1035, "Licença do editor de imagens expirou", "Software", "Beatriz Nogueira", "Média", "Em andamento", "06/11, 13:44", "Marketing"],
  [1034, "Teclado com teclas travando", "Hardware", "Pedro Rocha", "Baixa", "Fechado", "06/11, 10:02", "Operações"],
  [1033, "Impressora offline na recepção", "Impressão", "Lucas Martins", "Alta", "Resolvido", "05/11, 15:36", "Operações"],
  [1032, "Câmera da sala de reunião sem imagem", "Hardware", "Juliana Alves", "Média", "Aguardando", "05/11, 11:15", "Comercial"],
  [1031, "Conta bloqueada após troca de senha", "Acesso", "Rafael Souza", "Crítica", "Resolvido", "04/11, 08:58", "Operações"],
  [1030, "Atualização do antivírus pendente", "Software", "Sofia Alvarez", "Baixa", "Aberto", "04/11, 08:20", "Diretoria"],
  [1029, "Queda de internet no depósito", "Rede", "Diego Santos", "Crítica", "Resolvido", "03/11, 14:41", "Operações"],
  [1028, "Scanner não digitaliza em PDF", "Impressão", "Aline Prado", "Média", "Cancelado", "03/11, 10:09", "Financeiro"],
  [1027, "Instalar sistema de emissão de notas", "Software", "Mariana Costa", "Alta", "Resolvido", "02/11, 16:30", "Financeiro"],
  [1026, "Cabo de rede danificado na sala 4", "Rede", "Camila Ferreira", "Média", "Fechado", "02/11, 09:25", "Comercial"],
  [1025, "Novo colaborador precisa de acessos", "Acesso", "Beatriz Nogueira", "Alta", "Resolvido", "01/11, 11:50", "Recursos Humanos"],
];

export const chamadosIniciais = listaChamados.map(([id, titulo, categoria, solicitante, prioridade, status, abertura, setor]) => ({
  id,
  titulo,
  categoria,
  solicitante,
  prioridade,
  status,
  abertura,
  setor,
  patrimonio: "",
  responsavel: responsavelPorCategoria[categoria],
  descricao: `${solicitante} relatou o seguinte problema: ${titulo.toLowerCase()}. O atendimento está sendo acompanhado pela equipe de ${categoria.toLowerCase()}.`,
  atividades: [
    { tipo: "abertura", texto: `${solicitante} abriu o chamado`, data: abertura },
    { tipo: "atribuicao", texto: `Atribuído a ${responsavelPorCategoria[categoria]}`, data: abertura },
    ...(status === "Resolvido" || status === "Fechado"
      ? [{ tipo: "status", texto: `Status alterado de Em andamento para ${status}`, data: abertura }]
      : []),
  ],
}));

export const tecnicosIniciais = [
  [1, "Sofia Alvarez", "Impressão", "Disponível", 24],
  [2, "Rafael Souza", "Hardware", "Em atendimento", 20],
  [3, "Juliana Alves", "Rede", "Disponível", 18],
  [4, "Pedro Rocha", "Software", "Em atendimento", 15],
  [5, "Lucas Martins", "Acesso", "Disponível", 14],
  [6, "Beatriz Nogueira", "Rede", "Disponível", 12],
  [7, "Mariana Costa", "Impressão", "Em atendimento", 22],
  [8, "Camila Ferreira", "Hardware", "Disponível", 9],
  [9, "Diego Santos", "Software", "Disponível", 11],
  [10, "Aline Prado", "Acesso", "Em atendimento", 8],
].map(([id, nome, especialidade, disponibilidade, resolvidosAnteriores]) => ({
  id,
  nome,
  especialidade,
  disponibilidade,
  resolvidosAnteriores,
  email: `${nome.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(" ", ".")}@empresa.com.br`,
}));

export const solicitacoesIniciais = [
  { id: 1, nome: "Thiago Mendes", email: "thiago.mendes@empresa.com.br", setor: "Operações", especialidade: "Rede", data: "Hoje, 08:15", status: "Pendente" },
  { id: 2, nome: "Larissa Duarte", email: "larissa.duarte@empresa.com.br", setor: "Comercial", especialidade: "Software", data: "Ontem, 16:40", status: "Pendente" },
  { id: 3, nome: "Bruno Teixeira", email: "bruno.teixeira@empresa.com.br", setor: "Financeiro", especialidade: "Hardware", data: "08/11, 10:05", status: "Aprovada" },
  { id: 4, nome: "Paula Ribeiro", email: "paula.ribeiro@empresa.com.br", setor: "Marketing", especialidade: "Acesso", data: "07/11, 14:22", status: "Recusada" },
];

export const notificacoesIniciais = [
  { id: 1, chamado: 1047, cor: "vermelho", titulo: "Novo chamado de prioridade crítica", texto: "Chamado #1047 · Sem acesso ao sistema de ponto.", data: "Hoje, 08:40", lida: false, link: "/chamados/1047" },
  { id: 2, chamado: 1046, cor: "azulPetroleo", titulo: "Novo chamado de hardware", texto: "Chamado #1046 · Solicitação de mouse e teclado novos.", data: "Ontem, 17:55", lida: false, link: "/chamados/1046" },
  { id: 3, chamado: 1044, cor: "verde", titulo: "Chamado #1044 resolvido", texto: "A instalação do pacote Office foi concluída.", data: "Ontem, 11:03", lida: true, link: "/chamados/1044" },
  { id: 4, chamado: 1042, cor: "verde", titulo: "Chamado #1042 resolvido", texto: "Redefinição de senha do e-mail concluída.", data: "09/11, 14:10", lida: true, link: "/chamados/1042" },
];

export const contaInicial = { email: "suporte@ajudai.com", senha: "ajudai123" };
export const usuarioInicial = { nome: "", telefone: "", email: "suporte@ajudai.com", setor: "Suporte de TI" };
export const configuracoesIniciais = { emailNovos: true, emailAtualizacoes: true, resumoDiario: false, duasEtapas: false, idioma: "Português (Brasil)" };
