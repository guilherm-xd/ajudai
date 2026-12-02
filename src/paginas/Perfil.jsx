import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { usarApp } from "../contexto/ContextoApp";

function Perfil() {
  const { usuario, setUsuario, setLogado, setAviso } = usarApp();
  const [nome, setNome] = useState(usuario.nome);
  const [telefone, setTelefone] = useState(usuario.telefone);
  const [erro, setErro] = useState("");
  const navegar = useNavigate();

  function salvar(evento) {
    evento.preventDefault();
    if (nome.trim().length < 3) {
      setErro("Informe seu nome completo.");
      return;
    }
    if (telefone && telefone.replace(/\D/g, "").length < 10) {
      setErro("Digite um telefone com DDD.");
      return;
    }
    setUsuario({ ...usuario, nome: nome.trim(), telefone });
    setErro("");
    setAviso("Salvo.");
  }

