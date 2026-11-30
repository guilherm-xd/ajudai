import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { usarApp } from "../contexto/ContextoApp";
import Avatar from "../componentes/Avatar";
import Paginacao from "../componentes/Paginacao";
import { iconeBusca as IconeBusca } from "../componentes/icones";
import { statusLista, prioridades, categorias } from "../dados/dadosIniciais";
import { porPagina } from "../utilidades";

const tamanhoPagina = 8;
const gruposStatus = {
  abertos: ["Aberto", "Em andamento", "Aguardando"],
  resolvidos: ["Resolvido", "Fechado"],
};

function ListaChamados() {
  const { chamados } = usarApp();
  const [parametros, setParametros] = useSearchParams();
  const [busca, setBusca] = useState("");
  const [status, setStatus] = useState("");
  const [prioridade, setPrioridade] = useState("");
  const [categoria, setCategoria] = useState("");
  const [pagina, setPagina] = useState(1);
  const grupo = parametros.get("grupo");

  const filtrados = chamados.filter((chamado) => {
    const termo = busca.trim().toLowerCase();
    const textoChamado = `${chamado.titulo} #${chamado.id} ${chamado.solicitante}`.toLowerCase();
    if (termo && !textoChamado.includes(termo)) return false;
    if (status && chamado.status !== status) return false;
    if (prioridade && chamado.prioridade !== prioridade) return false;
    if (categoria && chamado.categoria !== categoria) return false;
    if (grupo && gruposStatus[grupo] && !gruposStatus[grupo].includes(chamado.status)) return false;
    return true;
  });

  const totalPaginas = Math.max(1, Math.ceil(filtrados.length / tamanhoPagina));
  const paginaAtual = Math.min(pagina, totalPaginas);
  const visiveis = porPagina(filtrados, paginaAtual, tamanhoPagina);
  const inicio = filtrados.length === 0 ? 0 : (paginaAtual - 1) * tamanhoPagina + 1;
  const fim = inicio + visiveis.length - (visiveis.length > 0 ? 1 : 0);

  function mudar(funcao) {
    return (evento) => {
      funcao(evento.target.value);
      setPagina(1);
    };
  }

  function limparFiltros() {
    setBusca("");
    setStatus("");
    setPrioridade("");
    setCategoria("");
    setPagina(1);
    setParametros({});
  }

