import { useState } from "react";
import { Link } from "react-router-dom";
import Acesso from "../componentes/Acesso";
import { emailValido } from "../utilidades";

function EsqueciSenha() {
  const [email, setEmail] = useState("");
  const [enviado, setEnviado] = useState(false);
  const [erro, setErro] = useState("");

  function enviar(evento) {
    evento.preventDefault();
    if (!emailValido(email.trim())) {
      setErro("Digite um e-mail válido.");
      return;
    }
    setErro("");
    setEnviado(true);
  }

