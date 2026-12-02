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

  function irPara(id) {
    document.getElementById(id).scrollIntoView({ behavior: "smooth" });
  }

  function salvar(evento) {
    evento.preventDefault();
    setConfiguracoes(rascunho);
    setAviso("Alterações salvas.");
  }

  return (
    <>
      <div className="cabecalho"><div><h1>Configurações</h1><p className="sub">Personalize o ambiente de trabalho e as regras de atendimento</p></div></div>
      <form className="gradeConfiguracoes" onSubmit={salvar}>
        <aside className="cartao menuConfiguracoes">
          <p className="etiquetaMenu">AMBIENTE DE TRABALHO</p>
          <button type="button" onClick={() => irPara("geral")}>Geral</button>
          <button type="button" onClick={() => irPara("sla")}>Atendimento e SLA</button>
          <button type="button" onClick={() => irPara("preferencias")}>Preferências</button>
          <Link to="/seguranca">Segurança</Link>
          <div className="resumoAmbiente">
            <strong>ajuda<i>i</i></strong>
            <p className="sub">Central de suporte técnico</p>
            <p className="sub">18 técnicos cadastrados</p>
          </div>
        </aside>

