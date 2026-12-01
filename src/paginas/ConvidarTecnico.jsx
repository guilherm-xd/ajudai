import { useState } from "react";
import { Link } from "react-router-dom";
import { usarApp } from "../contexto/ContextoApp";
import { categorias } from "../dados/dadosIniciais";
import { emailValido } from "../utilidades";

function ConvidarTecnico() {
  const { tecnicos, setTecnicos, setAviso } = usarApp();
  const [dados, setDados] = useState({ nome: "", email: "", especialidade: "" });
  const [erros, setErros] = useState({});
  const [enviado, setEnviado] = useState(false);

  function mudar(evento) {
    setDados({ ...dados, [evento.target.name]: evento.target.value });
  }

