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

