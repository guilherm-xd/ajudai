import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { usarApp } from "../contexto/ContextoApp";

function AlterarSenha() {
  const { conta, setConta, setAviso } = usarApp();
  const [dados, setDados] = useState({ atual: "", nova: "", confirmacao: "" });
  const [erro, setErro] = useState("");
  const navegar = useNavigate();

  function mudar(evento) {
    setDados({ ...dados, [evento.target.name]: evento.target.value });
  }

