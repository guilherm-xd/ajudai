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

