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

