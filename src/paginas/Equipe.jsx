import { useState } from "react";
import { Link } from "react-router-dom";
import { usarApp } from "../contexto/ContextoApp";
import Avatar from "../componentes/Avatar";
import Paginacao from "../componentes/Paginacao";
import { iconeBusca as IconeBusca } from "../componentes/icones";
import { categorias } from "../dados/dadosIniciais";
import { classeSelo, porPagina } from "../utilidades";

const tamanhoPagina = 6;
const statusEmAberto = ["Aberto", "Em andamento", "Aguardando"];

export function contarChamados(chamados, tecnico) {
  const doTecnico = chamados.filter((chamado) => chamado.responsavel === tecnico.nome);
  const emAberto = doTecnico.filter((chamado) => statusEmAberto.includes(chamado.status)).length;
  const resolvidos = doTecnico.filter((chamado) => ["Resolvido", "Fechado"].includes(chamado.status)).length + tecnico.resolvidosAnteriores;
  return { emAberto, resolvidos };
}

function Equipe() {
  const { tecnicos, chamados, solicitacoes } = usarApp();
  const [busca, setBusca] = useState("");
  const [especialidade, setEspecialidade] = useState("");
  const [disponibilidade, setDisponibilidade] = useState("");
  const [pagina, setPagina] = useState(1);

  const filtrados = tecnicos.filter((tecnico) => {
    const termo = busca.trim().toLowerCase();
    if (termo && !`${tecnico.nome} ${tecnico.email}`.toLowerCase().includes(termo)) return false;
    if (especialidade && tecnico.especialidade !== especialidade) return false;
    if (disponibilidade && tecnico.disponibilidade !== disponibilidade) return false;
    return true;
  });

  const totalPaginas = Math.max(1, Math.ceil(filtrados.length / tamanhoPagina));
  const paginaAtual = Math.min(pagina, totalPaginas);
  const visiveis = porPagina(filtrados, paginaAtual, tamanhoPagina);
  const disponiveis = tecnicos.filter((tecnico) => tecnico.disponibilidade === "Disponível").length;
  const emAtendimento = tecnicos.filter((tecnico) => tecnico.disponibilidade === "Em atendimento").length;
  const pendentes = solicitacoes.filter((solicitacao) => solicitacao.status === "Pendente").length;

  function mudar(funcao) {
    return (evento) => {
      funcao(evento.target.value);
      setPagina(1);
    };
  }

