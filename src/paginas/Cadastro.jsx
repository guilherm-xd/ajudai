import { useState } from "react";
import { Link } from "react-router-dom";
import Acesso from "../componentes/Acesso";
import { usarApp } from "../contexto/ContextoApp";
import { categorias, setores } from "../dados/dadosIniciais";
import { emailValido } from "../utilidades";

function Cadastro() {
  const {
    solicitacoes,
    setSolicitacoes,
    adicionarNotificacao,
    contas,
    aprovarCadastroAutomatico,
  } = usarApp();
  const [dados, setDados] = useState({
    nome: "",
    email: "",
    senha: "",
    setor: "",
    especialidade: "",
  });
  const [erro, setErro] = useState("");
  const [enviado, setEnviado] = useState(false);

  function mudar(evento) {
    setDados({ ...dados, [evento.target.name]: evento.target.value });
  }

  function enviar(evento) {
    evento.preventDefault();
    if (dados.nome.trim().length < 3)
      return setErro("Informe seu nome completo.");
    if (!emailValido(dados.email.trim()))
      return setErro("Digite um e-mail corporativo válido.");
    if (dados.senha.length < 6)
      return setErro("A senha deve ter pelo menos 6 caracteres.");
    if (
      contas.some((conta) => conta.email === dados.email.trim().toLowerCase())
    )
      return setErro("Já existe uma conta com este e-mail.");
    if (!dados.setor || !dados.especialidade)
      return setErro("Selecione o setor e a especialidade.");
    const { senha, ...dadosSolicitacao } = dados;
    const nova = {
      id: Date.now(),
      ...dadosSolicitacao,
      nome: dados.nome.trim(),
      email: dados.email.trim(),
      data: "Agora",
      status: "Pendente",
    };
    setSolicitacoes([nova, ...solicitacoes]);
    adicionarNotificacao(
      "Nova solicitação de cadastro",
      `${nova.nome} pediu acesso como técnico.`,
      "/equipe/solicitacoes",
    );
    aprovarCadastroAutomatico(nova, senha);
    setErro("");
    setEnviado(true);
  }

  const estilo = {
    margin: 0,
    padding: 0,
    width: "100%",
    minHeight: 0,
    flex: 1,
  };

  return (
    <Acesso
      titulo="Faça parte da equipe."
      texto="Envie sua solicitação e aguarde a aprovação de um administrador."
    >
      {enviado ? (
        <div className="formularioLogin" style={estilo}>
          <h2>Cadastro solicitado</h2>
          <p className="suave">
            Recebemos seu pedido. Você será avisado quando ele for analisado.
          </p>
          <Link className="botao escuro bloco" to="/login">
            Voltar para o login
          </Link>
        </div>
      ) : (
        <form
          className="formularioLogin"
          style={estilo}
          onSubmit={enviar}
          noValidate
        >
          <h2>Solicitar cadastro</h2>
          {erro && (
            <p className="alertaErro" role="alert">
              {erro}
            </p>
          )}
          <div>
            <label className="rotulo" htmlFor="campoNome">
              Nome completo
            </label>
            <input
              className="entrada"
              id="campoNome"
              name="nome"
              value={dados.nome}
              onChange={mudar}
              placeholder="Seu nome"
            />
          </div>
          <div>
            <label className="rotulo" htmlFor="campoEmail">
              E-mail corporativo
            </label>
            <input
              className="entrada"
              id="campoEmail"
              name="email"
              type="email"
              value={dados.email}
              onChange={mudar}
              placeholder="nome@empresa.com.br"
            />
          </div>
          <div>
            <label className="rotulo" htmlFor="campoSenha">
              Senha
            </label>
            <input
              className="entrada"
              id="campoSenha"
              name="senha"
              type="password"
              value={dados.senha}
              onChange={mudar}
              placeholder="Mínimo de 6 caracteres"
            />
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
          <div>
            <label className="rotulo" htmlFor="campoEspecialidade">
              Especialidade
            </label>
            <select
              className="selecao entrada"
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
          </div>
          <button className="botao escuro bloco" type="submit">
            Solicitar
          </button>
          <p className="rodapeLogin">
            Já tem conta? <Link to="/login">Entrar</Link>
          </p>
        </form>
      )}
    </Acesso>
  );
}

export default Cadastro;
