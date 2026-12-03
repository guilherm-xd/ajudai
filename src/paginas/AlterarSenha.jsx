import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { usarApp } from "../contexto/ContextoApp";

function AlterarSenha() {
  const { conta, setConta, setAviso } = usarApp();
  const [dados, setDados] = useState({ atual: "", nova: "", confirmacao: "" });
  const [erro, setErro] = useState("");
  const navegar = useNavigate();

  function mudar(evento) {
    setDados({ ...dados, [evento.target.name]: evento.target.value });
  }

  function enviar(evento) {
    evento.preventDefault();
    if (dados.atual !== conta.senha)
      return setErro("A senha atual está incorreta.");
    if (dados.nova.length < 6)
      return setErro("A nova senha deve ter pelo menos 6 caracteres.");
    if (dados.nova === dados.atual)
      return setErro("A nova senha deve ser diferente da atual.");
    if (dados.nova !== dados.confirmacao)
      return setErro("As senhas não coincidem.");
    setConta({ ...conta, senha: dados.nova });
    setAviso("Senha alterada.");
    navegar("/seguranca");
  }

  return (
    <>
      <p className="migalha">
        <Link to="/seguranca">Segurança</Link> / Alterar senha
      </p>
      <div className="cabecalho">
        <div>
          <h1>Alterar senha</h1>
          <p className="sub">Informe a senha atual e escolha uma nova.</p>
        </div>
      </div>
      <form
        className="cartao formulario cartaoUnico"
        style={{ padding: 32 }}
        onSubmit={enviar}
        noValidate
      >
        {erro && (
          <p className="alertaErro" role="alert" style={{ marginBottom: 20 }}>
            {erro}
          </p>
        )}
        <div className="blocoCampo">
          <label className="rotulo" htmlFor="campoAtual">
            Senha atual
          </label>
          <input
            className="entrada"
            id="campoAtual"
            name="atual"
            type="password"
            value={dados.atual}
            onChange={mudar}
          />
        </div>
        <div className="blocoCampo">
          <label className="rotulo" htmlFor="campoNova">
            Nova senha
          </label>
          <input
            className="entrada"
            id="campoNova"
            name="nova"
            type="password"
            value={dados.nova}
            onChange={mudar}
          />
        </div>
        <div className="blocoCampo">
          <label className="rotulo" htmlFor="campoConfirmacao">
            Confirmar nova senha
          </label>
          <input
            className="entrada"
            id="campoConfirmacao"
            name="confirmacao"
            type="password"
            value={dados.confirmacao}
            onChange={mudar}
          />
        </div>
        <div className="acoesForm">
          <Link className="botao" to="/seguranca">
            Cancelar
          </Link>
          <button className="botao escuro" type="submit">
            Salvar senha
          </button>
        </div>
      </form>
    </>
  );
}

export default AlterarSenha;
