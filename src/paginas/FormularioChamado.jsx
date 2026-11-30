import { useState } from "react";
import { Link } from "react-router-dom";
import { categorias, prioridades, setores, prazosPorPrioridade } from "../dados/dadosIniciais";

const camposVazios = { titulo: "", solicitante: "", setor: "", categoria: "", patrimonio: "", prioridade: "Média", descricao: "" };

function FormularioChamado({ chamadoInicial, textoBotao, destinoCancelar, aoSalvar }) {
  const [dados, setDados] = useState(chamadoInicial ? { ...camposVazios, ...chamadoInicial } : camposVazios);
  const [erros, setErros] = useState({});

  function mudar(evento) {
    setDados({ ...dados, [evento.target.name]: evento.target.value });
  }

