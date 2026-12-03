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
    const textoChamado =
      `${chamado.titulo} #${chamado.id} ${chamado.solicitante}`.toLowerCase();
    if (termo && !textoChamado.includes(termo)) return false;
    if (status && chamado.status !== status) return false;
    if (prioridade && chamado.prioridade !== prioridade) return false;
    if (categoria && chamado.categoria !== categoria) return false;
    if (
      grupo &&
      gruposStatus[grupo] &&
      !gruposStatus[grupo].includes(chamado.status)
    )
      return false;
    return true;
  });

  const totalPaginas = Math.max(1, Math.ceil(filtrados.length / tamanhoPagina));
  const paginaAtual = Math.min(pagina, totalPaginas);
  const visiveis = porPagina(filtrados, paginaAtual, tamanhoPagina);
  const inicio =
    filtrados.length === 0 ? 0 : (paginaAtual - 1) * tamanhoPagina + 1;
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

  return (
    <>
      <div className="cabecalho">
        <div>
          <h1>Chamados</h1>
          <p className="sub">
            Pesquise, filtre e acompanhe todas as solicitações
          </p>
        </div>
        <Link className="botao escuro" to="/chamados/novo">
          <span aria-hidden="true">+</span> Novo chamado
        </Link>
      </div>
      <form
        className="filtros"
        role="search"
        onSubmit={(evento) => evento.preventDefault()}
      >
        <div className="busca">
          <IconeBusca />
          <input
            type="search"
            placeholder="Buscar por título, nº ou solicitante"
            aria-label="Buscar chamados"
            value={busca}
            onChange={mudar(setBusca)}
          />
        </div>
        <select
          className="selecao"
          aria-label="Status"
          value={status}
          onChange={mudar(setStatus)}
        >
          <option value="">Todos os status</option>
          {statusLista.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
        <select
          className="selecao"
          aria-label="Prioridade"
          value={prioridade}
          onChange={mudar(setPrioridade)}
        >
          <option value="">Todas as prioridades</option>
          {prioridades.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
        <select
          className="selecao"
          aria-label="Categoria"
          value={categoria}
          onChange={mudar(setCategoria)}
        >
          <option value="">Todas as categorias</option>
          {categorias.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
        <button
          className="limpar sublinhado"
          type="button"
          onClick={limparFiltros}
        >
          Limpar filtros
        </button>
      </form>
      <section className="cartao tabelaCartao" aria-label="Lista de chamados">
        {filtrados.length === 0 ? (
          <div className="estadoVazio">
            <h2>Nenhum resultado</h2>
            <p>Nenhum chamado corresponde aos filtros escolhidos.</p>
            <button
              className="botao escuro"
              type="button"
              onClick={limparFiltros}
            >
              Limpar filtros
            </button>
          </div>
        ) : (
          <>
            <div
              className="tabela"
              role="table"
              style={{ "--cols": "84px 440px 132px 162px 122px 162px 1fr" }}
            >
              <div className="cab" role="row">
                {[
                  "Nº",
                  "Título",
                  "Categoria",
                  "Solicitante",
                  "Prioridade",
                  "Status",
                  "Abertura",
                ].map((titulo) => (
                  <span key={titulo} role="columnheader">
                    {titulo}
                  </span>
                ))}
              </div>
              {visiveis.map((chamado) => (
                <div role="row" key={chamado.id}>
                  <span role="cell" className="suave">
                    #{chamado.id}
                  </span>
                  <Link role="cell" to={`/chamados/${chamado.id}`}>
                    {chamado.titulo}
                  </Link>
                  <span role="cell">{chamado.categoria}</span>
                  <span role="cell" className="pessoa">
                    <Avatar nome={chamado.solicitante} />
                    {chamado.solicitante}
                  </span>
                  <span role="cell">
                    <b>{chamado.prioridade}</b>
                  </span>
                  <span role="cell">
                    <b>{chamado.status}</b>
                  </span>
                  <span role="cell" className="data">
                    {chamado.abertura}
                  </span>
                </div>
              ))}
            </div>
            <div className="rodapeTabela">
              <span>
                Mostrando {inicio} a {fim} de {filtrados.length} chamados
              </span>
              <Paginacao
                pagina={paginaAtual}
                totalPaginas={totalPaginas}
                aoMudar={setPagina}
              />
            </div>
          </>
        )}
      </section>
    </>
  );
}

export default ListaChamados;
