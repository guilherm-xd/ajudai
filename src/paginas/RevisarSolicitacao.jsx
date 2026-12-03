import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { usarApp } from "../contexto/ContextoApp";

function RevisarSolicitacao() {
  const { id } = useParams();
  const { solicitacoes, setSolicitacoes, tecnicos, setTecnicos, setAviso } =
    usarApp();
  const navegar = useNavigate();
  const solicitacao = solicitacoes.find((item) => item.id === Number(id));

  if (!solicitacao) return <Navigate to="/nao-encontrado" replace />;

  function decidir(novoStatus) {
    setSolicitacoes(
      solicitacoes.map((item) =>
        item.id === solicitacao.id ? { ...item, status: novoStatus } : item,
      ),
    );
    if (novoStatus === "Aprovada") {
      const proximoId =
        tecnicos.reduce((maior, tecnico) => Math.max(maior, tecnico.id), 0) + 1;
      setTecnicos([
        ...tecnicos,
        {
          id: proximoId,
          nome: solicitacao.nome,
          email: solicitacao.email,
          especialidade: solicitacao.especialidade,
          disponibilidade: "Disponível",
          resolvidosAnteriores: 0,
        },
      ]);
    }
    setAviso(
      novoStatus === "Aprovada"
        ? "Solicitação aprovada."
        : "Solicitação recusada.",
    );
    navegar("/equipe/solicitacoes");
  }

  const pendente = solicitacao.status === "Pendente";

  return (
    <>
      <p className="migalha">
        <Link to="/equipe">Equipe</Link> /{" "}
        <Link to="/equipe/solicitacoes">Solicitações</Link> / {solicitacao.nome}
      </p>
      <div className="cabecalho">
        <div>
          <h1>Revisar solicitação</h1>
          <p className="sub">Confira os dados antes de decidir.</p>
        </div>
      </div>
      <section className="cartao cartaoUnico" style={{ padding: 32 }}>
        <dl className="chave">
          <dt>Nome</dt>
          <dd>{solicitacao.nome}</dd>
          <dt>E-mail</dt>
          <dd>{solicitacao.email}</dd>
          <dt>Setor</dt>
          <dd>{solicitacao.setor}</dd>
          <dt>Especialidade</dt>
          <dd>{solicitacao.especialidade}</dd>
          <dt>Recebida</dt>
          <dd>{solicitacao.data}</dd>
          <dt>Situação</dt>
          <dd>{solicitacao.status}</dd>
        </dl>
        <div className="acoesForm">
          <Link className="botao" to="/equipe/solicitacoes">
            Voltar
          </Link>
          {pendente && (
            <>
              <button
                className="botao perigo"
                type="button"
                onClick={() => decidir("Recusada")}
              >
                Recusar
              </button>
              <button
                className="botao escuro"
                type="button"
                onClick={() => decidir("Aprovada")}
              >
                Aprovar
              </button>
            </>
          )}
        </div>
      </section>
    </>
  );
}

export default RevisarSolicitacao;
