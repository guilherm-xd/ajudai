import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Acesso from "../componentes/Acesso";
import { usarApp } from "../contexto/ContextoApp";
import { buscarToken, removerToken } from "../recuperacao";

function RedefinirSenha() {
  const [parametros] = useSearchParams();
  const { redefinirSenhaDaConta } = usarApp();
  const [novaSenha, setNovaSenha] = useState("");
  const [confirmacao, setConfirmacao] = useState("");
  const [erro, setErro] = useState("");
  const [concluido, setConcluido] = useState(false);
  const token = parametros.get("token");
  const registro = buscarToken(token);
  const linkValido = Boolean(registro) || concluido;

  function enviar(evento) {
    evento.preventDefault();
    if (novaSenha.length < 6) {
      setErro("A nova senha deve ter pelo menos 6 caracteres.");
      return;
    }
    if (novaSenha !== confirmacao) {
      setErro("As senhas não coincidem.");
      return;
    }
    redefinirSenhaDaConta(registro.email, novaSenha);
    removerToken(token);
    setConcluido(true);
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
      titulo="Crie uma nova senha."
      texto="Use uma senha forte e exclusiva para proteger sua conta."
    >
      {!linkValido ? (
        <div className="formularioLogin" style={estilo}>
          <h2>Link expirado</h2>
          <p className="suave">
            Este link de recuperação não é mais válido. Solicite um novo.
          </p>
          <Link className="botao escuro bloco" to="/esqueci-senha">
            Solicitar novo link
          </Link>
        </div>
      ) : concluido ? (
        <div className="formularioLogin" style={estilo}>
          <h2>Senha redefinida</h2>
          <p className="suave">
            Sua senha foi atualizada. Já pode entrar com a nova senha.
          </p>
          <Link className="botao escuro bloco" to="/login">
            Ir para o login
          </Link>
        </div>
      ) : (
        <form
          className="formularioLogin"
          style={estilo}
          onSubmit={enviar}
          noValidate
        >
          <h2>Redefinir senha</h2>
          {erro && (
            <p className="alertaErro" role="alert">
              {erro}
            </p>
          )}
          <div>
            <label className="rotulo" htmlFor="campoNovaSenha">
              Nova senha
            </label>
            <input
              className="entrada"
              id="campoNovaSenha"
              type="password"
              placeholder="Mínimo de 6 caracteres"
              value={novaSenha}
              onChange={(evento) => setNovaSenha(evento.target.value)}
            />
          </div>
          <div>
            <label className="rotulo" htmlFor="campoConfirmacao">
              Confirmar nova senha
            </label>
            <input
              className="entrada"
              id="campoConfirmacao"
              type="password"
              placeholder="Repita a nova senha"
              value={confirmacao}
              onChange={(evento) => setConfirmacao(evento.target.value)}
            />
          </div>
          <button className="botao escuro bloco" type="submit">
            Redefinir senha
          </button>
        </form>
      )}
    </Acesso>
  );
}

export default RedefinirSenha;
