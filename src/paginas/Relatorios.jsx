import { useState } from "react";
import { usarApp } from "../contexto/ContextoApp";
import { categorias } from "../dados/dadosIniciais";
import { baixarArquivo } from "../utilidades";

const temposMedios = { Hardware: "2h 10m", Software: "1h 35m", Rede: "1h 12m", Acesso: "42 min", Impressão: "1h 48m" };
const periodos = { "Últimos 7 dias": 7, "Últimos 30 dias": 30, "Últimos 90 dias": 90 };

function diasAtras(abertura) {
  if (abertura.startsWith("Hoje")) return 0;
  if (abertura.startsWith("Ontem")) return 1;
  const dia = Number(abertura.slice(0, 2));
  return Math.max(0, 11 - dia);
}

function foiResolvido(chamado) {
  return ["Resolvido", "Fechado"].includes(chamado.status);
}

function Relatorios() {
  const { chamados, tecnicos, setAviso } = usarApp();
  const [periodo, setPeriodo] = useState("Últimos 7 dias");
  const [categoria, setCategoria] = useState("");
  const [tecnico, setTecnico] = useState("");
  const [exportando, setExportando] = useState(false);
  const [tipo, setTipo] = useState("Resumo");
  const [formato, setFormato] = useState("CSV");

  const filtrados = chamados.filter((chamado) => {
    if (chamado.status === "Cancelado") return false;
    if (diasAtras(chamado.abertura) > periodos[periodo]) return false;
    if (categoria && chamado.categoria !== categoria) return false;
    if (tecnico && chamado.responsavel !== tecnico) return false;
    return true;
  });

  const total = filtrados.length;
  const resolvidos = filtrados.filter(foiResolvido).length;
  const emAndamento = filtrados.filter((chamado) => chamado.status === "Em andamento").length;
  const aguardando = filtrados.filter((chamado) => chamado.status === "Aguardando").length;
  const emRisco = filtrados.filter((chamado) => !foiResolvido(chamado) && ["Crítica", "Alta"].includes(chamado.prioridade)).length;
  const percentual = (parte, todo) => (todo === 0 ? 0 : Math.round((parte / todo) * 100));
  const dentroSla = total === 0 ? 100 : 100 - percentual(emRisco, total);

  const dias = [6, 5, 4, 3, 2, 1, 0];
  const recebidosPorDia = dias.map((dia) => filtrados.filter((chamado) => diasAtras(chamado.abertura) === dia).length);
  const resolvidosPorDia = dias.map((dia) => filtrados.filter((chamado) => diasAtras(chamado.abertura) === dia && foiResolvido(chamado)).length);
  const maximo = Math.max(1, ...recebidosPorDia, ...resolvidosPorDia) * 1.2;
  const pontos = (serie) => serie.map((valor, indice) => `${40 + indice * 100},${170 - (valor / maximo) * 150}`).join(" ");

  const linhasStatus = [
    { nome: "Resolvidos", valor: resolvidos, classe: "" },
    { nome: "Em andamento", valor: emAndamento, classe: "rosa" },
    { nome: "Aguardando", valor: aguardando, classe: "azul" },
  ];

  const desempenho = categorias.map((nome) => {
    const daCategoria = filtrados.filter((chamado) => chamado.categoria === nome);
    const feitos = daCategoria.filter(foiResolvido).length;
    return { nome, recebidos: daCategoria.length, resolvidos: feitos, taxa: percentual(feitos, daCategoria.length), tempo: temposMedios[nome] };
  });

  function exportar(evento) {
    evento.preventDefault();
    const base = tipo === "Resumo"
      ? desempenho.map((linha) => ({ categoria: linha.nome, recebidos: linha.recebidos, resolvidos: linha.resolvidos, taxaResolucao: `${linha.taxa}%`, tempoMedio: linha.tempo }))
      : filtrados.map((chamado) => ({ numero: chamado.id, titulo: chamado.titulo, categoria: chamado.categoria, solicitante: chamado.solicitante, prioridade: chamado.prioridade, status: chamado.status, responsavel: chamado.responsavel, abertura: chamado.abertura }));
    if (formato === "JSON") {
      baixarArquivo("relatorio-ajudai.json", JSON.stringify(base, null, 2), "application/json");
    } else {
      const colunas = Object.keys(base[0] || { vazio: "" });
      const linhas = base.map((linha) => colunas.map((coluna) => `"${String(linha[coluna]).replace(/"/g, '""')}"`).join(";"));
      baixarArquivo("relatorio-ajudai.csv", "\ufeff" + [colunas.join(";"), ...linhas].join("\n"), "text/csv;charset=utf-8");
    }
    setExportando(false);
    setAviso("Relatório baixado.");
  }

