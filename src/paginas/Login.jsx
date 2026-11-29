import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import Acesso from "../componentes/Acesso";
import { usarApp } from "../contexto/ContextoApp";
import { emailValido } from "../utilidades";

function Login() {
  const { conta, logado, setLogado } = usarApp();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [lembrar, setLembrar] = useState(false);
  const [erro, setErro] = useState("");
  const navegar = useNavigate();

  if (logado) return <Navigate to="/" replace />;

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
    if (email.trim().toLowerCase() !== conta.email || senha !== conta.senha) {
      setErro("Dados inválidos. Confira seu e-mail e sua senha.");
      return;
    }
    setLogado(true);
    navegar("/");
  }

  return (
    <Acesso titulo="Resolva mais rápido, com menos esforço." texto="Abra chamados, acompanhe o andamento e fale com o suporte em um só lugar.">
      <form className="formularioLogin" style={{ margin: 0, padding: 0, width: "100%", minHeight: 0, flex: 1 }} onSubmit={enviar} noValidate>
        <h2>Entrar</h2>
        {erro && <p className="alertaErro" role="alert">{erro}</p>}
        <div>
          <label className="rotulo" htmlFor="campoEmail">E-mail</label>
          <input className={`entrada ${erro ? "invalida" : ""}`} id="campoEmail" type="email" placeholder="nome@empresa.com.br" value={email} onChange={(evento) => setEmail(evento.target.value)} />
        </div>
        <div>
          <label className="rotulo" htmlFor="campoSenha">Senha</label>
          <input className={`entrada ${erro ? "invalida" : ""}`} id="campoSenha" type="password" placeholder="Digite sua senha" value={senha} onChange={(evento) => setSenha(evento.target.value)} />
        </div>
        <div className="linhaLogin">
          <label className="marcar">
            <input type="checkbox" checked={lembrar} onChange={(evento) => setLembrar(evento.target.checked)} />
            Lembrar de mim
          </label>
          <Link className="sublinhado" to="/esqueci-senha">Esqueci a senha</Link>
        </div>
        <button className="botao escuro bloco" type="submit">Entrar</button>
        <p className="rodapeLogin">Não tem acesso? <Link to="/cadastro">Solicitar cadastro</Link></p>
      </form>
    </Acesso>
  );
}

export default Login;
