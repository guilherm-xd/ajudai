import { useState } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { usarApp } from "../contexto/ContextoApp";
import Modal from "../componentes/Modal";
import { bolaAtribuicao as BolaAtribuicao, bolaPrioridade as BolaPrioridade } from "../componentes/icones";
import { statusLista, prazosPorPrioridade } from "../dados/dadosIniciais";
import { agora } from "../utilidades";

function IconeAtividade({ tipo }) {
  if (tipo === "abertura") return <span className="bola amarelo">+</span>;
  if (tipo === "prioridade") return <span className="bola roseClaro"><BolaPrioridade /></span>;
  if (tipo === "status") return <span className="bola azul"><BolaAtribuicao /></span>;
  if (tipo === "comentario") return <span className="bola">“</span>;
  return <span className="bola"><BolaAtribuicao /></span>;
}

function DetalheChamado() {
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

  const encerrado = ["Resolvido", "Fechado", "Cancelado"].includes(chamado.status);
  const autor = usuario.nome || "Equipe de suporte";

  function enviarComentario(evento) {
    evento.preventDefault();
    if (comentario.trim() === "") return;
    alterarChamado(chamado.id, {}, { tipo: "comentario", texto: comentario.trim(), data: agora(), autor, interna: notaInterna });
    setComentario("");
    setNotaInterna(false);
    setAviso("Comentário enviado.");
  }

  function atualizar(evento) {
    evento.preventDefault();
    const statusFinal = novoStatus || chamado.status;
    const responsavelFinal = novoResponsavel || chamado.responsavel;
    if (statusFinal === chamado.status && responsavelFinal === chamado.responsavel) return;
    const mudouStatus = statusFinal !== chamado.status;
    const atividade = mudouStatus
      ? { tipo: "status", texto: `Status alterado de ${chamado.status} para ${statusFinal}`, data: agora() }
      : { tipo: "atribuicao", texto: `Atribuído a ${responsavelFinal}`, data: agora() };
    alterarChamado(chamado.id, { status: statusFinal, responsavel: responsavelFinal }, atividade);
    setNovoStatus("");
    setNovoResponsavel("");
    setAviso("Salvo.");
  }

