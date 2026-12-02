import { useState } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { usarApp } from "../contexto/ContextoApp";
import Modal from "../componentes/Modal";
import { corDoAvatar, pegarIniciais, classeSelo } from "../utilidades";
import { contarChamados } from "./Equipe";

function PerfilTecnico() {
  const { id } = useParams();
  const { tecnicos, setTecnicos, chamados, setChamados, setAviso } = usarApp();
  const [removendo, setRemovendo] = useState(false);
  const navegar = useNavigate();
  const tecnico = tecnicos.find((item) => item.id === Number(id));

  if (!tecnico) return <Navigate to="/nao-encontrado" replace />;

  const atribuidos = chamados.filter((chamado) => chamado.responsavel === tecnico.nome).slice(0, 6);
  const contagem = contarChamados(chamados, tecnico);

  function mudarDisponibilidade(evento) {
    const valor = evento.target.value;
    setTecnicos(tecnicos.map((item) => (item.id === tecnico.id ? { ...item, disponibilidade: valor } : item)));
    setAviso("Salvo.");
  }

  function remover() {
    setTecnicos(tecnicos.filter((item) => item.id !== tecnico.id));
    setChamados(chamados.map((chamado) => (chamado.responsavel === tecnico.nome ? { ...chamado, responsavel: "Sem responsável" } : chamado)));
    setRemovendo(false);
    setAviso("Técnico removido.");
    navegar("/equipe");
  }

