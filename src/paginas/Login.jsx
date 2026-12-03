import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import Acesso from "../componentes/Acesso";
import { usarApp } from "../contexto/ContextoApp";
import { emailValido } from "../utilidades";
import { emailConfigurado, gerarCodigo, enviarCodigo } from "../emailjs";

const validadeCodigoMs = 5 * 60 * 1000;

function Login() {
  const { contas, entrarNaConta, logado, setLogado, configuracoes } = usarApp();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [lembrar, setLembrar] = useState(false);
  const [erro, setErro] = useState("");
  const [etapaCodigo, setEtapaCodigo] = useState(false);
  const [codigoEnviado, setCodigoEnviado] = useState({
    valor: "",
    expiraEm: 0,
  });
  const [codigoDigitado, setCodigoDigitado] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [contaPendente, setContaPendente] = useState(null);
  const navegar = useNavigate();

  if (logado) return <Navigate to="/" replace />;

  function concluirLogin(contaEscolhida) {
    entrarNaConta(contaEscolhida);
    localStorage.setItem("ajudaiLembrar", lembrar ? "1" : "0");
    sessionStorage.setItem("ajudaiSessao", "1");
    setLogado(true);
    navegar("/");
  }

  async function enviarNovoCodigo(contaEscolhida) {
    if (!emailConfigurado()) {
      setErro("O envio de e-mail ainda não foi configurado.");
      return;
    }
    setEnviando(true);
    setErro("");
    const valor = gerarCodigo();
    try {
      await enviarCodigo(contaEscolhida.email, valor);
      setCodigoEnviado({ valor, expiraEm: Date.now() + validadeCodigoMs });
      setCodigoDigitado("");
      setEtapaCodigo(true);
    } catch {
      setErro("Não foi possível enviar o código. Tente novamente.");
    }
    setEnviando(false);
  }

  function confirmarCodigo(evento) {
    evento.preventDefault();
    if (Date.now() > codigoEnviado.expiraEm) {
      setErro("O código expirou. Envie um novo código.");
      return;
    }
    if (codigoDigitado.trim() !== codigoEnviado.valor) {
      setErro("Código incorreto.");
      return;
    }
    concluirLogin(contaPendente);
  }

  function enviar(evento) {
    evento.preventDefault();
    if (!emailValido(email.trim())) {
      setErro("Digite um e-mail válido.");
      return;
    }
    if (senha.length < 6) {
      setErro("A senha deve ter pelo menos 6 caracteres.");
      return;
    }
    const contaEncontrada = contas.find(
      (item) =>
        item.email === email.trim().toLowerCase() && item.senha === senha,
    );
    if (!contaEncontrada) {
      setErro("Dados inválidos. Confira seu e-mail e sua senha.");
      return;
    }
    setContaPendente(contaEncontrada);
    if (configuracoes.duasEtapas) {
      enviarNovoCodigo(contaEncontrada);
      return;
    }
    concluirLogin(contaEncontrada);
  }

  if (etapaCodigo) {
    return (
      <Acesso
        titulo="Resolva mais rápido, com menos esforço."
        texto="Abra chamados, acompanhe o andamento e fale com o suporte em um só lugar."
      >
        <form
          className="formularioLogin"
          style={{
            margin: 0,
            padding: 0,
            width: "100%",
            minHeight: 0,
            flex: 1,
          }}
          onSubmit={confirmarCodigo}
          noValidate
        >
          <h2>Verificação em duas etapas</h2>
          <p className="suave">
            Enviamos um código de 6 dígitos para {contaPendente.email}. Ele vale
            por 5 minutos.
          </p>
          {erro && (
            <p className="alertaErro" role="alert">
              {erro}
            </p>
          )}
          <div>
            <label className="rotulo" htmlFor="campoCodigo">
              Código
            </label>
            <input
              className={`entrada ${erro ? "invalida" : ""}`}
              id="campoCodigo"
              inputMode="numeric"
              maxLength={6}
              placeholder="000000"
              value={codigoDigitado}
              onChange={(evento) =>
                setCodigoDigitado(evento.target.value.replace(/\D/g, ""))
              }
            />
          </div>
          <button
            className="botao escuro bloco"
            type="submit"
            disabled={codigoDigitado.length !== 6}
          >
            Confirmar
          </button>
          <button
            className="botao bloco"
            type="button"
            disabled={enviando}
            onClick={() => enviarNovoCodigo(contaPendente)}
          >
            {enviando ? "Enviando..." : "Reenviar código"}
          </button>
        </form>
      </Acesso>
    );
  }

  return (
    <Acesso
      titulo="Resolva mais rápido, com menos esforço."
      texto="Abra chamados, acompanhe o andamento e fale com o suporte em um só lugar."
    >
      <form
        className="formularioLogin"
        style={{ margin: 0, padding: 0, width: "100%", minHeight: 0, flex: 1 }}
        onSubmit={enviar}
        noValidate
      >
        <h2>Entrar</h2>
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
            className={`entrada ${erro ? "invalida" : ""}`}
            id="campoEmail"
            type="email"
            placeholder="nome@empresa.com.br"
            value={email}
            onChange={(evento) => setEmail(evento.target.value)}
          />
        </div>
        <div>
          <label className="rotulo" htmlFor="campoSenha">
            Senha
          </label>
          <input
            className={`entrada ${erro ? "invalida" : ""}`}
            id="campoSenha"
            type="password"
            placeholder="Digite sua senha"
            value={senha}
            onChange={(evento) => setSenha(evento.target.value)}
          />
        </div>
        <div className="linhaLogin">
          <label className="marcar">
            <input
              type="checkbox"
              checked={lembrar}
              onChange={(evento) => setLembrar(evento.target.checked)}
            />
            Lembrar de mim
          </label>
          <Link className="sublinhado" to="/esqueci-senha">
            Esqueci a senha
          </Link>
        </div>
        <button
          className="botao escuro bloco"
          type="submit"
          disabled={enviando}
        >
          {enviando ? "Enviando código..." : "Entrar"}
        </button>
        <p className="rodapeLogin">
          Não tem acesso? <Link to="/cadastro">Solicitar cadastro</Link>
        </p>
      </form>
    </Acesso>
  );
}

export default Login;
