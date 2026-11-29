import { useState } from "react";
import { Link } from "react-router-dom";
import Acesso from "../componentes/Acesso";
import { usarApp } from "../contexto/ContextoApp";
import { categorias, setores } from "../dados/dadosIniciais";
import { emailValido } from "../utilidades";

function Cadastro() {
  const { solicitacoes, setSolicitacoes, adicionarNotificacao } = usarApp();
  const [dados, setDados] = useState({ nome: "", email: "", setor: "", especialidade: "" });
  const [erro, setErro] = useState("");
  const [enviado, setEnviado] = useState(false);

  function mudar(evento) {
    setDados({ ...dados, [evento.target.name]: evento.target.value });
  }

