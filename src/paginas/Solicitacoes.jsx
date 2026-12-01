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
  const lista = solicitacoes.filter((solicitacao) => (aba === "pendentes" ? solicitacao.status === "Pendente" : solicitacao.status !== "Pendente"));

