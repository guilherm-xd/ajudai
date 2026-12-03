import { useState } from "react";
import { Link } from "react-router-dom";
import Acesso from "../componentes/Acesso";
import { usarApp } from "../contexto/ContextoApp";
import { emailValido } from "../utilidades";
import { enviarRecuperacao } from "../emailjs";
import { criarToken } from "../recuperacao";

function EsqueciSenha() {
  const [email, setEmail] = useState("");
  const [enviado, setEnviado] = useState(false);
  const [erro, setErro] = useState("");
  const [enviando, setEnviando] = useState(false);
  const { contas } = usarApp();

  async function enviar(evento) {
    evento.preventDefault();
    if (!emailValido(email.trim())) {
      setErro("Digite um e-mail válido.");
      return;
    }
    setErro("");
    const emailNormalizado = email.trim().toLowerCase();
    if (contas.some((item) => item.email === emailNormalizado)) {
      setEnviando(true);
      try {
        const token = criarToken(emailNormalizado);
        await enviarRecuperacao(
          emailNormalizado,
          `${window.location.origin}/redefinir-senha?token=${token}`,
        );
      } catch {
        setErro("Não foi possível enviar o e-mail. Tente novamente.");
        setEnviando(false);
        return;
      }
      setEnviando(false);
    }
    setEnviado(true);
  }

  return (
    <Acesso
      titulo="Recupere seu acesso."
      texto="Enviaremos um link para você criar uma nova senha."
    >
      {enviado ? (
        <div
          className="formularioLogin"
          style={{
            margin: 0,
            padding: 0,
            width: "100%",
            minHeight: 0,
            flex: 1,
          }}
        >
          <h2>E-mail enviado</h2>
          <p className="suave">
            Se existir uma conta para {email}, você receberá um link para
            redefinir a senha.
          </p>
          <p className="suave">O link vale por 1 hora.</p>
          <button
            className="botao vazio bloco"
            type="button"
            onClick={() => setEnviado(false)}
          >
            Reenviar
          </button>
          <Link className="botao escuro bloco" to="/login">
            Voltar para o login
          </Link>
        </div>
      ) : (
        <form
          className="formularioLogin"
          style={{
            margin: 0,
            padding: 0,
            width: "100%",
            minHeight: 0,
            flex: 1,
          }}
          onSubmit={enviar}
          noValidate
        >
          <h2>Esqueci a senha</h2>
          {erro && (
            <p className="alertaErro" role="alert">
              {erro}
            </p>
          )}
          <div>
            <label className="rotulo" htmlFor="campoEmail">
              E-mail
            </label>
            <input
              className="entrada"
              id="campoEmail"
              type="email"
              placeholder="nome@empresa.com.br"
              value={email}
              onChange={(evento) => setEmail(evento.target.value)}
            />
          </div>
          <button
            className="botao escuro bloco"
            type="submit"
            disabled={enviando}
          >
            {enviando ? "Enviando..." : "Enviar link"}
          </button>
          <p className="rodapeLogin">
            <Link to="/login">Voltar para o login</Link>
          </p>
        </form>
      )}
    </Acesso>
  );
}

export default EsqueciSenha;
