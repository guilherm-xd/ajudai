import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Acesso from "../componentes/Acesso";
import { usarApp } from "../contexto/ContextoApp";

function RedefinirSenha() {
  const [parametros] = useSearchParams();
  const { conta, setConta } = usarApp();
  const [novaSenha, setNovaSenha] = useState("");
  const [confirmacao, setConfirmacao] = useState("");
  const [erro, setErro] = useState("");
  const [concluido, setConcluido] = useState(false);
  const linkValido = parametros.get("token") === "valido";

  function enviar(evento) {
    evento.preventDefault();
    if (novaSenha.length < 6) {
      setErro("A nova senha deve ter pelo menos 6 caracteres.");
      return;
    }
    if (novaSenha !== confirmacao) {
      setErro("As senhas não coincidem.");
      return;
    }
    setConta({ ...conta, senha: novaSenha });
    setConcluido(true);
  }

