import { useState } from "react";
import { Link } from "react-router-dom";
import Acesso from "../componentes/Acesso";
import { emailValido } from "../utilidades";

function EsqueciSenha() {
  const [email, setEmail] = useState("");
  const [enviado, setEnviado] = useState(false);
  const [erro, setErro] = useState("");

  function enviar(evento) {
    evento.preventDefault();
    if (!emailValido(email.trim())) {
      setErro("Digite um e-mail válido.");
      return;
    }
    setErro("");
    setEnviado(true);
  }

  return (
    <Acesso titulo="Recupere seu acesso." texto="Enviaremos um link para você criar uma nova senha.">
      {enviado ? (
        <div className="formularioLogin" style={{ margin: 0, padding: 0, width: "100%", minHeight: 0, flex: 1 }}>
          <h2>E-mail enviado</h2>
          <p className="suave">Se existir uma conta para {email}, você receberá um link para redefinir a senha.</p>
          <Link className="botao escuro bloco" to="/redefinir-senha?token=valido">Abrir link do e-mail (simulação)</Link>
          <Link className="botao bloco" to="/redefinir-senha?token=expirado">Simular link expirado</Link>
          <button className="botao vazio bloco" type="button" onClick={() => setEnviado(false)}>Reenviar</button>
        </div>
      ) : (
        <form className="formularioLogin" style={{ margin: 0, padding: 0, width: "100%", minHeight: 0, flex: 1 }} onSubmit={enviar} noValidate>
          <h2>Esqueci a senha</h2>
          {erro && <p className="alertaErro" role="alert">{erro}</p>}
          <div>
            <label className="rotulo" htmlFor="campoEmail">E-mail</label>
            <input className="entrada" id="campoEmail" type="email" placeholder="nome@empresa.com.br" value={email} onChange={(evento) => setEmail(evento.target.value)} />
          </div>
          <button className="botao escuro bloco" type="submit">Enviar link</button>
          <p className="rodapeLogin"><Link to="/login">Voltar para o login</Link></p>
        </form>
      )}
    </Acesso>
  );
}

export default EsqueciSenha;
