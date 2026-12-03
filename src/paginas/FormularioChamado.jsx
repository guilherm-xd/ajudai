import { useState } from "react";
import { Link } from "react-router-dom";
import {
  usarFeriados,
  calcularPrazoFinal,
  formatarPrazo,
  horasDoPrazo,
} from "../prazos";
import {
  categorias,
  prioridades,
  setores,
  prazosPorPrioridade,
} from "../dados/dadosIniciais";

const camposVazios = {
  titulo: "",
  solicitante: "",
  setor: "",
  categoria: "",
  patrimonio: "",
  prioridade: "Média",
  descricao: "",
};

function FormularioChamado({
  chamadoInicial,
  textoBotao,
  destinoCancelar,
  aoSalvar,
}) {
  const [dados, setDados] = useState(
    chamadoInicial ? { ...camposVazios, ...chamadoInicial } : camposVazios,
  );
  const [erros, setErros] = useState({});
  const feriados = usarFeriados();
  const vencimento = formatarPrazo(
    calcularPrazoFinal(
      new Date(),
      horasDoPrazo(prazosPorPrioridade[dados.prioridade]),
      feriados,
    ),
  );

  function mudar(evento) {
    setDados({ ...dados, [evento.target.name]: evento.target.value });
  }

  function validar() {
    const novosErros = {};
    if (dados.titulo.trim().length < 5)
      novosErros.titulo = "O título deve ter pelo menos 5 caracteres.";
    if (dados.solicitante.trim().length < 3)
      novosErros.solicitante = "Informe o nome do solicitante.";
    if (!dados.categoria) novosErros.categoria = "Selecione uma categoria.";
    if (dados.descricao.trim().length < 10)
      novosErros.descricao =
        "Descreva o problema com pelo menos 10 caracteres.";
    return novosErros;
  }

  function enviar(evento) {
    evento.preventDefault();
    const novosErros = validar();
    setErros(novosErros);
    if (Object.keys(novosErros).length === 0) aoSalvar(dados);
  }

  function classe(campo) {
    return `entrada ${erros[campo] ? "invalida" : ""}`;
  }

  function mensagem(campo) {
    return erros[campo] ? (
      <p className="erro visivel" role="alert">
        {erros[campo]}
      </p>
    ) : null;
  }

  return (
    <div className="novo">
      <form className="cartao formulario" onSubmit={enviar} noValidate>
        <div className="blocoCampo">
          <label className="rotulo" htmlFor="campoTitulo">
            Título do chamado *
          </label>
          <input
            className={classe("titulo")}
            id="campoTitulo"
            name="titulo"
            value={dados.titulo}
            onChange={mudar}
            placeholder="Resuma o problema em uma frase"
          />
          {mensagem("titulo")}
        </div>
        <div className="par blocoCampo">
          <div>
            <label className="rotulo" htmlFor="campoSolicitante">
              Solicitante *
            </label>
            <input
              className={classe("solicitante")}
              id="campoSolicitante"
              name="solicitante"
              value={dados.solicitante}
              onChange={mudar}
              placeholder="Nome de quem pediu ajuda"
            />
            {mensagem("solicitante")}
          </div>
          <div>
            <label className="rotulo" htmlFor="campoSetor">
              Setor
            </label>
            <select
              className="selecao entrada"
              id="campoSetor"
              name="setor"
              value={dados.setor}
              onChange={mudar}
            >
              <option value="">Selecione o setor</option>
              {setores.map((setor) => (
                <option key={setor}>{setor}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="par blocoCampo">
          <div>
            <label className="rotulo" htmlFor="campoCategoria">
              Categoria *
            </label>
            <select
              className={`selecao ${classe("categoria")}`}
              id="campoCategoria"
              name="categoria"
              value={dados.categoria}
              onChange={mudar}
            >
              <option value="">Selecione uma categoria</option>
              {categorias.map((categoria) => (
                <option key={categoria}>{categoria}</option>
              ))}
            </select>
            {mensagem("categoria")}
          </div>
          <div>
            <label className="rotulo" htmlFor="campoPatrimonio">
              Nº do patrimônio (opcional)
            </label>
            <input
              className="entrada"
              id="campoPatrimonio"
              name="patrimonio"
              value={dados.patrimonio}
              onChange={mudar}
              placeholder="Ex.: 004512"
            />
          </div>
        </div>
        <fieldset className="blocoCampo" style={{ border: 0 }}>
          <legend className="rotulo" style={{ marginBottom: 12, fontSize: 14 }}>
            Prioridade *
          </legend>
          <div className="seg escuroAtivo mat">
            {prioridades
              .slice()
              .reverse()
              .map((prioridade) => (
                <label key={prioridade}>
                  <input
                    type="radio"
                    name="prioridade"
                    value={prioridade}
                    checked={dados.prioridade === prioridade}
                    onChange={mudar}
                  />
                  {prioridade}
                </label>
              ))}
          </div>
        </fieldset>
        <div className="blocoCampo">
          <label className="rotulo" htmlFor="campoDescricao">
            Descrição do problema *
          </label>
          <textarea
            className={classe("descricao")}
            id="campoDescricao"
            name="descricao"
            value={dados.descricao}
            onChange={mudar}
            placeholder="Quanto mais detalhes, mais rápido o atendimento."
          />
          {mensagem("descricao")}
        </div>
        <div className="acoesForm">
          <Link className="botao" to={destinoCancelar}>
            Cancelar
          </Link>
          <button className="botao escuro" type="submit">
            {textoBotao}
          </button>
        </div>
      </form>
      <aside className="cartao lateral">
        <h2>Prazos de atendimento</h2>
        <p className="suave" style={{ marginTop: 8 }}>
          O prazo conta apenas horas úteis (8h às 18h), sem fins de semana e
          feriados.
        </p>
        <ul className="prazos">
          {prioridades.map((prioridade) => (
            <li
              key={prioridade}
              style={
                dados.prioridade === prioridade
                  ? { background: "var(--painel)", borderRadius: 19 }
                  : undefined
              }
            >
              <b>{prioridade}</b>
              <span>{prazosPorPrioridade[prioridade]}</span>
            </li>
          ))}
        </ul>
        <p className="nota">
          Abrindo agora, vence em <b>{vencimento}</b>.
        </p>
        <p className="nota">
          Use <b>Crítica</b> apenas quando o trabalho estiver totalmente parado.
        </p>
      </aside>
    </div>
  );
}

export default FormularioChamado;
