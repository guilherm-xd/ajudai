import { useState } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { usarApp } from "../contexto/ContextoApp";
import { agora } from "../utilidades";

function ResolverChamado() {
  const { id } = useParams();
  const { chamados, alterarChamado, setAviso, adicionarNotificacao } = usarApp();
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
    alterarChamado(chamado.id, { status: "Resolvido" }, { tipo: "comentario", texto: solucao.trim(), data: agora(), autor: "Equipe de suporte" });
    if (avisarSolicitante) adicionarNotificacao(`Chamado #${chamado.id} resolvido`, `${chamado.solicitante} foi avisado(a).`, `/chamados/${chamado.id}`);
    setAviso("Chamado resolvido.");
    navegar(`/chamados/${chamado.id}`);
  }

