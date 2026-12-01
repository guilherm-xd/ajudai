import { useState } from "react";
import { Link } from "react-router-dom";
import { usarApp } from "../contexto/ContextoApp";

function Notificacoes() {
  const { notificacoes, setNotificacoes, configuracoes } = usarApp();
  const [aba, setAba] = useState("todas");
  const naoLidas = notificacoes.filter((notificacao) => !notificacao.lida).length;
  const lista = aba === "todas" ? notificacoes : notificacoes.filter((notificacao) => !notificacao.lida);

  function marcarComoLida(id) {
    setNotificacoes(notificacoes.map((notificacao) => (notificacao.id === id ? { ...notificacao, lida: true } : notificacao)));
  }

  function marcarTodas() {
    setNotificacoes(notificacoes.map((notificacao) => ({ ...notificacao, lida: true })));
  }

  return (
    <>
      <div className="cabecalho">
        <div><h1>Notificações</h1><p className="sub">Acompanhe as atualizações dos seus chamados</p></div>
        <button className="botao escuro" type="button" onClick={marcarTodas} disabled={naoLidas === 0}>Marcar todas como lidas</button>
      </div>

      <section className="cartao barraAbas">
        <div className="seg escuroAtivo" role="radiogroup" aria-label="Filtrar notificações">
          <label><input type="radio" name="aba" checked={aba === "todas"} onChange={() => setAba("todas")} />Todas · {notificacoes.length}</label>
          <label><input type="radio" name="aba" checked={aba === "naoLidas"} onChange={() => setAba("naoLidas")} />Não lidas · {naoLidas}</label>
        </div>
      </section>

