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

