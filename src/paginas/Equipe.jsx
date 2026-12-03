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
  const doTecnico = chamados.filter(
    (chamado) => chamado.responsavel === tecnico.nome,
  );
  const emAberto = doTecnico.filter((chamado) =>
    statusEmAberto.includes(chamado.status),
  ).length;
  const resolvidos =
    doTecnico.filter((chamado) =>
      ["Resolvido", "Fechado"].includes(chamado.status),
    ).length + tecnico.resolvidosAnteriores;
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
    if (
      termo &&
      !`${tecnico.nome} ${tecnico.email}`.toLowerCase().includes(termo)
    )
      return false;
    if (especialidade && tecnico.especialidade !== especialidade) return false;
    if (disponibilidade && tecnico.disponibilidade !== disponibilidade)
      return false;
    return true;
  });

  const totalPaginas = Math.max(1, Math.ceil(filtrados.length / tamanhoPagina));
  const paginaAtual = Math.min(pagina, totalPaginas);
  const visiveis = porPagina(filtrados, paginaAtual, tamanhoPagina);
  const disponiveis = tecnicos.filter(
    (tecnico) => tecnico.disponibilidade === "Disponível",
  ).length;
  const emAtendimento = tecnicos.filter(
    (tecnico) => tecnico.disponibilidade === "Em atendimento",
  ).length;
  const pendentes = solicitacoes.filter(
    (solicitacao) => solicitacao.status === "Pendente",
  ).length;

  function mudar(funcao) {
    return (evento) => {
      funcao(evento.target.value);
      setPagina(1);
    };
  }

  function limpar() {
    setBusca("");
    setEspecialidade("");
    setDisponibilidade("");
    setPagina(1);
  }

  return (
    <div className="equipe">
      <div className="cabecalho">
        <div>
          <h1>Equipe</h1>
          <p className="sub">
            Gerencie os técnicos e acompanhe a distribuição dos atendimentos
          </p>
        </div>
        <div className="linhaAcoes" style={{ marginTop: 0 }}>
          <Link className="botao branco" to="/equipe/solicitacoes">
            Solicitações ({pendentes})
          </Link>
          <Link className="botao escuro" to="/equipe/convidar">
            <span aria-hidden="true">+</span> Convidar técnico
          </Link>
        </div>
      </div>
      <div className="grade g3 blocoResumo">
        <section className="cartao numerico">
          <p>Técnicos na equipe</p>
          <p className="numero">{tecnicos.length}</p>
          <p>Equipe de suporte cadastrada</p>
        </section>
        <section className="cartao numerico">
          <p>Disponíveis agora</p>
          <p className="numero">{disponiveis}</p>
          <p>Prontos para novos atendimentos</p>
        </section>
        <section className="cartao numerico">
          <p>Em atendimento</p>
          <p className="numero">{emAtendimento}</p>
          <p>Técnicos com chamados atribuídos</p>
        </section>
      </div>
      <form
        className="filtros compacto"
        role="search"
        onSubmit={(evento) => evento.preventDefault()}
      >
        <div className="busca">
          <IconeBusca />
          <input
            type="search"
            placeholder="Buscar por nome ou e-mail"
            aria-label="Buscar técnicos"
            value={busca}
            onChange={mudar(setBusca)}
          />
        </div>
        <select
          className="selecao"
          aria-label="Especialidade"
          value={especialidade}
          onChange={mudar(setEspecialidade)}
        >
          <option value="">Todas as especialidades</option>
          {categorias.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
        <select
          className="selecao"
          aria-label="Disponibilidade"
          value={disponibilidade}
          onChange={mudar(setDisponibilidade)}
        >
          <option value="">Todas as disponibilidades</option>
          <option>Disponível</option>
          <option>Em atendimento</option>
          <option>Convite pendente</option>
        </select>
        <button className="limpar sublinhado" type="button" onClick={limpar}>
          Limpar filtros
        </button>
      </form>
      <section className="cartao tabelaCartao">
        {filtrados.length === 0 ? (
          <div className="estadoVazio">
            <h2>Nenhum técnico encontrado</h2>
            <p>Ajuste os filtros para ver outros resultados.</p>
            <button className="botao escuro" type="button" onClick={limpar}>
              Limpar filtros
            </button>
          </div>
        ) : (
          <>
            <div
              className="tabela equipeTab"
              role="table"
              style={{ "--cols": "401px 205px 245px 180px 126px 1fr" }}
            >
              <div className="cab" role="row">
                {[
                  "Técnico",
                  "Especialidade",
                  "Disponibilidade",
                  "Em aberto",
                  "Resolvidos",
                  "",
                ].map((titulo, indice) => (
                  <span key={indice} role="columnheader">
                    {titulo}
                  </span>
                ))}
              </div>
              {visiveis.map((tecnico) => {
                const contagem = contarChamados(chamados, tecnico);
                return (
                  <div role="row" key={tecnico.id}>
                    <span role="cell" className="pessoa">
                      <Avatar nome={tecnico.nome} />
                      <span>
                        <span className="nome">{tecnico.nome}</span>
                        <span className="email">{tecnico.email}</span>
                      </span>
                    </span>
                    <span role="cell">{tecnico.especialidade}</span>
                    <span role="cell">
                      <span
                        className={`selo ${classeSelo(tecnico.disponibilidade)}`}
                      >
                        {tecnico.disponibilidade}
                      </span>
                    </span>
                    <span role="cell" className="num">
                      {contagem.emAberto}
                    </span>
                    <span role="cell" className="num">
                      {contagem.resolvidos}
                    </span>
                    <Link
                      role="cell"
                      className="mini suave"
                      to={`/equipe/${tecnico.id}`}
                    >
                      Ver perfil
                    </Link>
                  </div>
                );
              })}
            </div>
            <div className="rodapeTabela">
              <span>
                Mostrando {visiveis.length} de {filtrados.length} técnicos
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
    </div>
  );
}

export default Equipe;
