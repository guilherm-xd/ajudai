import { useState } from "react";
import { Link } from "react-router-dom";
import { usarApp } from "../contexto/ContextoApp";
import Avatar from "../componentes/Avatar";

function classeStatus(status) {
  if (status === "Pendente") return "pendente";
  if (status === "Aprovada") return "ok";
  return "recusado";
}

function Solicitacoes() {
  const { solicitacoes } = usarApp();
  const [aba, setAba] = useState("pendentes");
  const lista = solicitacoes.filter((solicitacao) =>
    aba === "pendentes"
      ? solicitacao.status === "Pendente"
      : solicitacao.status !== "Pendente",
  );

  return (
    <>
      <p className="migalha">
        <Link to="/equipe">Equipe</Link> / Solicitações de cadastro
      </p>
      <div className="cabecalho">
        <div>
          <h1>Solicitações de cadastro</h1>
          <p className="sub">
            Analise os pedidos de acesso à equipe de suporte
          </p>
        </div>
        <div
          className="seg escuroAtivo"
          role="radiogroup"
          aria-label="Filtrar solicitações"
          style={{ width: 320 }}
        >
          <label>
            <input
              type="radio"
              name="aba"
              checked={aba === "pendentes"}
              onChange={() => setAba("pendentes")}
            />
            Pendentes
          </label>
          <label>
            <input
              type="radio"
              name="aba"
              checked={aba === "analisadas"}
              onChange={() => setAba("analisadas")}
            />
            Analisadas
          </label>
        </div>
      </div>
      <section className="cartao tabelaCartao">
        {lista.length === 0 ? (
          <div className="estadoVazio">
            <h2>Nada por aqui</h2>
            <p>Nenhuma solicitação nesta lista.</p>
          </div>
        ) : (
          <div
            className="tabela equipeTab"
            role="table"
            style={{ "--cols": "360px 160px 160px 160px 160px 1fr" }}
          >
            <div className="cab" role="row">
              {[
                "Solicitante",
                "Setor",
                "Especialidade",
                "Recebida",
                "Situação",
                "",
              ].map((titulo, indice) => (
                <span key={indice} role="columnheader">
                  {titulo}
                </span>
              ))}
            </div>
            {lista.map((solicitacao) => (
              <div role="row" key={solicitacao.id}>
                <span role="cell" className="pessoa">
                  <Avatar nome={solicitacao.nome} />
                  <span>
                    <span className="nome">{solicitacao.nome}</span>
                    <span className="email">{solicitacao.email}</span>
                  </span>
                </span>
                <span role="cell">{solicitacao.setor}</span>
                <span role="cell">{solicitacao.especialidade}</span>
                <span role="cell" className="data">
                  {solicitacao.data}
                </span>
                <span role="cell">
                  <span className={`selo ${classeStatus(solicitacao.status)}`}>
                    {solicitacao.status}
                  </span>
                </span>
                <Link
                  role="cell"
                  className="mini suave"
                  to={`/equipe/solicitacoes/${solicitacao.id}`}
                >
                  {solicitacao.status === "Pendente" ? "Revisar" : "Ver"}
                </Link>
              </div>
            ))}
          </div>
        )}
      </section>
    </>
  );
}

export default Solicitacoes;
