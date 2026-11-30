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

  function validar() {
    const novosErros = {};
    if (dados.titulo.trim().length < 5) novosErros.titulo = "O título deve ter pelo menos 5 caracteres.";
    if (dados.solicitante.trim().length < 3) novosErros.solicitante = "Informe o nome do solicitante.";
    if (!dados.categoria) novosErros.categoria = "Selecione uma categoria.";
    if (dados.descricao.trim().length < 10) novosErros.descricao = "Descreva o problema com pelo menos 10 caracteres.";
    return novosErros;
  }

  function enviar(evento) {
    evento.preventDefault();
    const novosErros = validar();
    setErros(novosErros);
    if (Object.keys(novosErros).length === 0) aoSalvar(dados);
  }

