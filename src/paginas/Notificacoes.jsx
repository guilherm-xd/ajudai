import { useState } from "react";
import { Link } from "react-router-dom";
import { usarApp } from "../contexto/ContextoApp";

function Notificacoes() {
  const { notificacoes, setNotificacoes, configuracoes } = usarApp();
  const [aba, setAba] = useState("todas");
  const naoLidas = notificacoes.filter(
    (notificacao) => !notificacao.lida,
  ).length;
  const lista =
    aba === "todas"
      ? notificacoes
      : notificacoes.filter((notificacao) => !notificacao.lida);

  function marcarComoLida(id) {
    setNotificacoes(
      notificacoes.map((notificacao) =>
        notificacao.id === id ? { ...notificacao, lida: true } : notificacao,
      ),
    );
  }

  function marcarTodas() {
    setNotificacoes(
      notificacoes.map((notificacao) => ({ ...notificacao, lida: true })),
    );
  }

  return (
    <>
      <div className="cabecalho">
        <div>
          <h1>Notificações</h1>
          <p className="sub">Acompanhe as atualizações dos seus chamados</p>
        </div>
        <button
          className="botao escuro"
          type="button"
          onClick={marcarTodas}
          disabled={naoLidas === 0}
        >
          Marcar todas como lidas
        </button>
      </div>

      <section className="cartao barraAbas">
        <div
          className="seg escuroAtivo"
          role="radiogroup"
          aria-label="Filtrar notificações"
        >
          <label>
            <input
              type="radio"
              name="aba"
              checked={aba === "todas"}
              onChange={() => setAba("todas")}
            />
            Todas · {notificacoes.length}
          </label>
          <label>
            <input
              type="radio"
              name="aba"
              checked={aba === "naoLidas"}
              onChange={() => setAba("naoLidas")}
            />
            Não lidas · {naoLidas}
          </label>
        </div>
      </section>

      <div className="gradeNotificacoes">
        <section className="cartao">
          <h2>Atualizações recentes</h2>
          <p className="sub">
            {naoLidas === 1
              ? "1 notificação não lida"
              : naoLidas + " notificações não lidas"}
          </p>
          {lista.length === 0 ? (
            <div className="estadoVazio">
              <h2>Tudo em dia</h2>
              <p>Nenhuma notificação para mostrar.</p>
            </div>
          ) : (
            <ul className="listaNotificacoes">
              {lista.map((notificacao) => (
                <li
                  key={notificacao.id}
                  className={notificacao.lida ? "" : "naoLida"}
                >
                  <span className={"bolaChamado " + notificacao.cor}>
                    {notificacao.chamado}
                  </span>
                  <div className="textoNotificacao">
                    <strong>{notificacao.titulo}</strong>
                    <p>{notificacao.texto}</p>
                    <small>{notificacao.data}</small>
                  </div>
                  {!notificacao.lida && <span className="bolinha"></span>}
                  <Link
                    className="verChamado"
                    to={notificacao.link}
                    onClick={() => marcarComoLida(notificacao.id)}
                  >
                    Ver chamado
                  </Link>
                </li>
              ))}
            </ul>
          )}
          <p className="rodapeLista">
            Você está em dia com as atualizações anteriores.
          </p>
        </section>

        <aside>
          <section className="cartao">
            <h2>Sua caixa de entrada</h2>
            <p className="numeroGrande">{notificacoes.length}</p>
            <p>notificações</p>
            <p className="sub">
              Acompanhe atribuições, comentários e mudanças de status em um só
              lugar.
            </p>
            <button
              className="botao branco bloco"
              type="button"
              onClick={() => setAba("naoLidas")}
            >
              Ver apenas não lidas
            </button>
          </section>
          <section className="cartao">
            <h2>Como você recebe avisos</h2>
            <div className="linhaAviso">
              <div>
                <strong>No aplicativo</strong>
                <p className="sub">Novidades aparecem nesta central.</p>
              </div>
              <span className="estadoAviso">Ativado</span>
            </div>
            <div className="linhaAviso">
              <div>
                <strong>Por e-mail</strong>
                <p className="sub">
                  Receba as atualizações importantes no seu e-mail corporativo.
                </p>
              </div>
              <span className="estadoAviso">
                {configuracoes.emailAtualizacoes ? "Ativado" : "Desativado"}
              </span>
            </div>
          </section>
          <p className="sub">
            As notificações lidas continuam disponíveis no histórico.
          </p>
        </aside>
      </div>
    </>
  );
}

export default Notificacoes;
