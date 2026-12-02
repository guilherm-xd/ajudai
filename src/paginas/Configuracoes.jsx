import { useState } from "react";
import { Link } from "react-router-dom";
import { usarApp } from "../contexto/ContextoApp";
import { prazosPorPrioridade } from "../dados/dadosIniciais";

function Configuracoes() {
  const { configuracoes, setConfiguracoes, setAviso } = usarApp();
  const padrao = { nomeAmbiente: "ajudai", emailAtendimento: "suporte@empresa.com.br", distribuicaoAutomatica: true, ...configuracoes };
  const [rascunho, setRascunho] = useState(padrao);

  function mudar(chave, valor) {
    setRascunho({ ...rascunho, [chave]: valor });
  }

