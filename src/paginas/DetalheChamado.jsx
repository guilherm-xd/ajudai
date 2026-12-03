import { useState } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { usarApp } from "../contexto/ContextoApp";
import Modal from "../componentes/Modal";
import {
  bolaAtribuicao as BolaAtribuicao,
  bolaPrioridade as BolaPrioridade,
} from "../componentes/icones";
import {
  usarFeriados,
  calcularPrazoFinal,
  formatarPrazo,
  horasDoPrazo,
} from "../prazos";
import { statusLista, prazosPorPrioridade } from "../dados/dadosIniciais";
import { agora } from "../utilidades";

function IconeAtividade({ tipo }) {
  if (tipo === "abertura") return <span className="bola amarelo">+</span>;
  if (tipo === "prioridade")
    return (
      <span className="bola roseClaro">
        <BolaPrioridade />
      </span>
    );
  if (tipo === "status")
    return (
      <span className="bola azul">
        <BolaAtribuicao />
      </span>
    );
  if (tipo === "comentario") return <span className="bola">“</span>;
  return (
    <span className="bola">
      <BolaAtribuicao />
    </span>
  );
}

function DetalheChamado() {
  const feriados = usarFeriados();
  const { id } = useParams();
  const { chamados, tecnicos, usuario, alterarChamado, setAviso } = usarApp();
  const [comentario, setComentario] = useState("");
  const [notaInterna, setNotaInterna] = useState(false);
  const [novoStatus, setNovoStatus] = useState("");
  const [novoResponsavel, setNovoResponsavel] = useState("");
  const [confirmandoCancelamento, setConfirmandoCancelamento] = useState(false);
  const navegar = useNavigate();
  const chamado = chamados.find((item) => item.id === Number(id));

  if (!chamado) return <Navigate to="/nao-encontrado" replace />;

  const encerrado = ["Resolvido", "Fechado", "Cancelado"].includes(
    chamado.status,
  );
  const autor = usuario.nome || "Equipe de suporte";

  function enviarComentario(evento) {
    evento.preventDefault();
    if (comentario.trim() === "") return;
    alterarChamado(
      chamado.id,
      {},
      {
        tipo: "comentario",
        texto: comentario.trim(),
        data: agora(),
        autor,
        interna: notaInterna,
      },
    );
    setComentario("");
    setNotaInterna(false);
    setAviso("Comentário enviado.");
  }

  function atualizar(evento) {
    evento.preventDefault();
    const statusFinal = novoStatus || chamado.status;
    const responsavelFinal = novoResponsavel || chamado.responsavel;
    if (
      statusFinal === chamado.status &&
      responsavelFinal === chamado.responsavel
    )
      return;
    const mudouStatus = statusFinal !== chamado.status;
    const atividade = mudouStatus
      ? {
          tipo: "status",
          texto: `Status alterado de ${chamado.status} para ${statusFinal}`,
          data: agora(),
        }
      : {
          tipo: "atribuicao",
          texto: `Atribuído a ${responsavelFinal}`,
          data: agora(),
        };
    alterarChamado(
      chamado.id,
      { status: statusFinal, responsavel: responsavelFinal },
      atividade,
    );
    setNovoStatus("");
    setNovoResponsavel("");
    setAviso("Salvo.");
  }

  function cancelarChamado() {
    alterarChamado(
      chamado.id,
      { status: "Cancelado" },
      {
        tipo: "status",
        texto: `Status alterado de ${chamado.status} para Cancelado`,
        data: agora(),
      },
    );
    setConfirmandoCancelamento(false);
    setAviso("Chamado cancelado.");
    navegar("/chamados");
  }

  return (
    <>
      <p className="migalha">
        <Link to="/chamados">Chamados</Link> / #{chamado.id}
      </p>
      <div className="cabecalho" style={{ display: "block", marginBottom: 0 }}>
        <h1 style={{ maxWidth: 640 }}>{chamado.titulo}</h1>
        <div className="meta">
          <b className="mini">{chamado.prioridade}</b>
          <b className="mini">{chamado.status}</b>
          <span className="suave">
            Chamado #{chamado.id} · aberto{" "}
            {chamado.abertura
              .toLowerCase()
              .replace("hoje, ", "hoje às ")
              .replace("ontem, ", "ontem às ")}
          </span>
        </div>
        <div className="acoesChamado">
          {encerrado ? (
            <span className="botao vazio suave">
              Chamado {chamado.status.toLowerCase()}
            </span>
          ) : (
            <Link
              className="botao vazio"
              to={`/chamados/${chamado.id}/resolver`}
            >
              Marcar como resolvido
            </Link>
          )}
          <Link className="botao branco" to={`/chamados/${chamado.id}/editar`}>
            Editar chamado
          </Link>
          {chamado.status !== "Cancelado" && (
            <button
              className="botao perigo"
              type="button"
              onClick={() => setConfirmandoCancelamento(true)}
            >
              Cancelar chamado
            </button>
          )}
        </div>
      </div>

      <div className="corpoDetalhe">
        <div className="coluna">
          <section className="cartao largo">
            <h2>Descrição</h2>
            <p className="textoCorpo">{chamado.descricao}</p>
          </section>
          <section className="cartao largo">
            <h2>Histórico de atividades</h2>
            <ol className="hist">
              {chamado.atividades.map((atividade, indice) => (
                <li key={indice}>
                  <IconeAtividade tipo={atividade.tipo} />
                  <div>
                    {atividade.tipo === "comentario" ? (
                      <>
                        <p>
                          <b>{atividade.autor}</b>{" "}
                          {atividade.interna
                            ? "adicionou uma nota interna"
                            : "comentou"}
                        </p>
                        <small>{atividade.data}</small>
                        <p className="balao">{atividade.texto}</p>
                      </>
                    ) : (
                      <>
                        <p>{atividade.texto}</p>
                        <small>{atividade.data}</small>
                      </>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </section>
          <form className="cartao largo" onSubmit={enviarComentario}>
            <h2>Adicionar comentário</h2>
            <textarea
              className="area"
              placeholder="Escreva uma atualização para o solicitante ou uma nota interna."
              aria-label="Comentário"
              value={comentario}
              onChange={(evento) => setComentario(evento.target.value)}
            />
            <div className="fimComentario">
              <label className="marcar">
                <input
                  type="checkbox"
                  checked={notaInterna}
                  onChange={(evento) => setNotaInterna(evento.target.checked)}
                />
                Nota interna
              </label>
              <button
                className="botao escuro"
                type="submit"
                disabled={comentario.trim() === ""}
              >
                Enviar comentário
              </button>
            </div>
          </form>
        </div>

        <div className="coluna">
          <section className="cartao largo detalhes">
            <h2>Detalhes</h2>
            <dl>
              <dt>Solicitante</dt>
              <dd>{chamado.solicitante}</dd>
              <dt>Setor</dt>
              <dd>{chamado.setor || "Não informado"}</dd>
              <dt>Categoria</dt>
              <dd>{chamado.categoria}</dd>
              <dt>Responsável</dt>
              <dd>{chamado.responsavel}</dd>
              {chamado.patrimonio && (
                <>
                  <dt>Patrimônio</dt>
                  <dd>{chamado.patrimonio}</dd>
                </>
              )}
            </dl>
            <div className="caixa">
              <small>Prazo de atendimento</small>
              <strong>{prazosPorPrioridade[chamado.prioridade]} úteis</strong>
              <small>
                Vence em{" "}
                {formatarPrazo(
                  calcularPrazoFinal(
                    new Date(),
                    horasDoPrazo(prazosPorPrioridade[chamado.prioridade]),
                    feriados,
                  ),
                )}
              </small>
            </div>
          </section>
          <form className="cartao largo" onSubmit={atualizar}>
            <h2>Atualizar status</h2>
            <div style={{ marginTop: 20, display: "grid", gap: 12 }}>
              <select
                className="selecao entrada"
                aria-label="Status"
                value={novoStatus || chamado.status}
                onChange={(evento) => setNovoStatus(evento.target.value)}
              >
                {statusLista.map((status) => (
                  <option key={status}>{status}</option>
                ))}
              </select>
              <select
                className="selecao entrada"
                aria-label="Responsável"
                value={novoResponsavel || chamado.responsavel}
                onChange={(evento) => setNovoResponsavel(evento.target.value)}
              >
                {!tecnicos.some(
                  (tecnico) => tecnico.nome === chamado.responsavel,
                ) && <option>{chamado.responsavel}</option>}
                {tecnicos.map((tecnico) => (
                  <option key={tecnico.id}>{tecnico.nome}</option>
                ))}
              </select>
              <button className="botao escuro bloco" type="submit">
                Salvar
              </button>
            </div>
          </form>
        </div>
      </div>

      {confirmandoCancelamento && (
        <Modal
          titulo="Cancelar chamado?"
          texto={`O chamado #${chamado.id} será marcado como cancelado. Você ainda poderá consultá-lo na lista.`}
          textoConfirmar="Cancelar chamado"
          perigo
          aoConfirmar={cancelarChamado}
          aoCancelar={() => setConfirmandoCancelamento(false)}
        />
      )}
    </>
  );
}

export default DetalheChamado;
