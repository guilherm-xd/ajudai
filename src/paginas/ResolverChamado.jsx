import { useState } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { usarApp } from "../contexto/ContextoApp";
import { agora } from "../utilidades";

function ResolverChamado() {
  const { id } = useParams();
  const { chamados, alterarChamado, setAviso, adicionarNotificacao } =
    usarApp();
  const [solucao, setSolucao] = useState("");
  const [avisarSolicitante, setAvisarSolicitante] = useState(true);
  const [erro, setErro] = useState("");
  const navegar = useNavigate();
  const chamado = chamados.find((item) => item.id === Number(id));

  if (!chamado) return <Navigate to="/nao-encontrado" replace />;

  function enviar(evento) {
    evento.preventDefault();
    if (solucao.trim().length < 10) {
      setErro("Descreva a solução com pelo menos 10 caracteres.");
      return;
    }
    alterarChamado(
      chamado.id,
      { status: "Resolvido" },
      {
        tipo: "comentario",
        texto: solucao.trim(),
        data: agora(),
        autor: "Equipe de suporte",
      },
    );
    if (avisarSolicitante)
      adicionarNotificacao(
        `Chamado #${chamado.id} resolvido`,
        `${chamado.solicitante} foi avisado(a).`,
        `/chamados/${chamado.id}`,
      );
    setAviso("Chamado resolvido.");
    navegar(`/chamados/${chamado.id}`);
  }

  return (
    <>
      <p className="migalha">
        <Link to="/chamados">Chamados</Link> /{" "}
        <Link to={`/chamados/${chamado.id}`}>#{chamado.id}</Link> / Resolver
      </p>
      <div className="cabecalho">
        <div>
          <h1>Resolver chamado</h1>
          <p className="sub">{chamado.titulo}</p>
        </div>
      </div>
      <form
        className="cartao formulario cartaoUnico"
        style={{ padding: 32 }}
        onSubmit={enviar}
        noValidate
      >
        <label
          className="rotulo"
          htmlFor="campoSolucao"
          style={{ display: "block", marginBottom: 12 }}
        >
          Solução aplicada *
        </label>
        <textarea
          className={`area ${erro ? "invalida" : ""}`}
          id="campoSolucao"
          style={{ marginTop: 0 }}
          placeholder="Explique o que foi feito para resolver o problema."
          value={solucao}
          onChange={(evento) => setSolucao(evento.target.value)}
        />
        {erro && (
          <p className="erro visivel" role="alert">
            {erro}
          </p>
        )}
        <label className="marcar" style={{ marginTop: 16 }}>
          <input
            type="checkbox"
            checked={avisarSolicitante}
            onChange={(evento) => setAvisarSolicitante(evento.target.checked)}
          />
          Avisar o solicitante
        </label>
        <div className="acoesForm">
          <Link className="botao" to={`/chamados/${chamado.id}`}>
            Cancelar
          </Link>
          <button className="botao escuro" type="submit">
            Marcar como resolvido
          </button>
        </div>
      </form>
    </>
  );
}

export default ResolverChamado;
