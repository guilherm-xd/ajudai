import { Link } from "react-router-dom";
import { usarApp } from "../contexto/ContextoApp";

function Seguranca() {
  const { configuracoes, setConfiguracoes, setAviso } = usarApp();

  function alternarDuasEtapas(evento) {
    setConfiguracoes({ ...configuracoes, duasEtapas: evento.target.checked });
    setAviso("Salvo.");
  }

  return (
    <>
      <p className="migalha">
        <Link to="/perfil">Meu perfil</Link> / Segurança
      </p>
      <div className="cabecalho">
        <div>
          <h1>Segurança</h1>
          <p className="sub">Proteja o acesso à sua conta.</p>
        </div>
      </div>
      <section className="cartao cartaoUnico" style={{ padding: 32 }}>
        <h2>Senha</h2>
        <p className="suave" style={{ marginTop: 8 }}>
          Troque a senha periodicamente para manter a conta segura.
        </p>
        <Link
          className="botao escuro"
          style={{ marginTop: 16 }}
          to="/seguranca/senha"
        >
          Alterar senha
        </Link>
        <label className="interruptor" style={{ marginTop: 24 }}>
          <span>
            Verificação em duas etapas
            <small>Peça um código extra ao entrar em um novo aparelho.</small>
          </span>
          <input
            type="checkbox"
            checked={configuracoes.duasEtapas}
            onChange={alternarDuasEtapas}
          />
        </label>
      </section>
    </>
  );
}

export default Seguranca;
