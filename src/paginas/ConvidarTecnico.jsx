import { useState } from "react";
import { Link } from "react-router-dom";
import { usarApp } from "../contexto/ContextoApp";
import { categorias } from "../dados/dadosIniciais";
import { emailValido } from "../utilidades";

function ConvidarTecnico() {
  const { tecnicos, setTecnicos, setAviso } = usarApp();
  const [dados, setDados] = useState({
    nome: "",
    email: "",
    especialidade: "",
  });
  const [erros, setErros] = useState({});
  const [enviado, setEnviado] = useState(false);

  function mudar(evento) {
    setDados({ ...dados, [evento.target.name]: evento.target.value });
  }

  function enviar(evento) {
    evento.preventDefault();
    const novosErros = {};
    if (dados.nome.trim().length < 3)
      novosErros.nome = "Informe o nome do técnico.";
    if (!emailValido(dados.email.trim()))
      novosErros.email = "Digite um e-mail válido.";
    else if (
      tecnicos.some(
        (tecnico) => tecnico.email === dados.email.trim().toLowerCase(),
      )
    )
      novosErros.email = "Este e-mail já está na equipe.";
    if (!dados.especialidade)
      novosErros.especialidade = "Selecione a especialidade.";
    setErros(novosErros);
    if (Object.keys(novosErros).length > 0) return;
    const proximoId =
      tecnicos.reduce((maior, tecnico) => Math.max(maior, tecnico.id), 0) + 1;
    setTecnicos([
      ...tecnicos,
      {
        id: proximoId,
        nome: dados.nome.trim(),
        email: dados.email.trim().toLowerCase(),
        especialidade: dados.especialidade,
        disponibilidade: "Convite pendente",
        resolvidosAnteriores: 0,
      },
    ]);
    setAviso("Convite enviado.");
    setEnviado(true);
  }

  function classe(campo) {
    return `entrada ${erros[campo] ? "invalida" : ""}`;
  }

  if (enviado) {
    return (
      <section className="cartao cartaoCentral">
        <h1>Convite enviado</h1>
        <p className="suave">
          {dados.nome} receberá um e-mail em {dados.email} para ativar o acesso.
        </p>
        <div className="linhaAcoes">
          <Link className="botao escuro" to="/equipe">
            Voltar para a equipe
          </Link>
          <button
            className="botao"
            type="button"
            onClick={() => {
              setDados({ nome: "", email: "", especialidade: "" });
              setEnviado(false);
            }}
          >
            Convidar outro
          </button>
        </div>
      </section>
    );
  }

  return (
    <>
      <p className="migalha">
        <Link to="/equipe">Equipe</Link> / Convidar técnico
      </p>
      <div className="cabecalho">
        <div>
          <h1>Convidar técnico</h1>
          <p className="sub">O técnico receberá um convite por e-mail.</p>
        </div>
      </div>
      <form
        className="cartao formulario cartaoUnico"
        style={{ padding: 32 }}
        onSubmit={enviar}
        noValidate
      >
        <div className="blocoCampo">
          <label className="rotulo" htmlFor="campoNome">
            Nome completo *
          </label>
          <input
            className={classe("nome")}
            id="campoNome"
            name="nome"
            value={dados.nome}
            onChange={mudar}
            placeholder="Nome do técnico"
          />
          {erros.nome && (
            <p className="erro visivel" role="alert">
              {erros.nome}
            </p>
          )}
        </div>
        <div className="blocoCampo">
          <label className="rotulo" htmlFor="campoEmail">
            E-mail corporativo *
          </label>
          <input
            className={classe("email")}
            id="campoEmail"
            name="email"
            type="email"
            value={dados.email}
            onChange={mudar}
            placeholder="nome@empresa.com.br"
          />
          {erros.email && (
            <p className="erro visivel" role="alert">
              {erros.email}
            </p>
          )}
        </div>
        <div className="blocoCampo">
          <label className="rotulo" htmlFor="campoEspecialidade">
            Especialidade *
          </label>
          <select
            className={`selecao ${classe("especialidade")}`}
            id="campoEspecialidade"
            name="especialidade"
            value={dados.especialidade}
            onChange={mudar}
          >
            <option value="">Selecione a especialidade</option>
            {categorias.map((categoria) => (
              <option key={categoria}>{categoria}</option>
            ))}
          </select>
          {erros.especialidade && (
            <p className="erro visivel" role="alert">
              {erros.especialidade}
            </p>
          )}
        </div>
        <div className="acoesForm">
          <Link className="botao" to="/equipe">
            Cancelar
          </Link>
          <button className="botao escuro" type="submit">
            Enviar convite
          </button>
        </div>
      </form>
    </>
  );
}

export default ConvidarTecnico;
