import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import Acesso from "../componentes/Acesso";
import { usarApp } from "../contexto/ContextoApp";
import { emailValido } from "../utilidades";

function Login() {
  const { conta, logado, setLogado } = usarApp();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [lembrar, setLembrar] = useState(false);
  const [erro, setErro] = useState("");
  const navegar = useNavigate();

  if (logado) return <Navigate to="/" replace />;

  function enviar(evento) {
    evento.preventDefault();
    if (!emailValido(email.trim())) {
      setErro("Digite um e-mail válido.");
      return;
    }
    if (senha.length < 6) {
      setErro("A senha deve ter pelo menos 6 caracteres.");
      return;
    }
    if (email.trim().toLowerCase() !== conta.email || senha !== conta.senha) {
      setErro("Dados inválidos. Confira seu e-mail e sua senha.");
      return;
    }
    setLogado(true);
    navegar("/");
  }

