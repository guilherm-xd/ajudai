import { Link } from "react-router-dom";
import { usarApp } from "../contexto/ContextoApp";
import { iconeTema as IconeTema } from "./icones";

function Acesso({ titulo, texto, children }) {
  const { alternarTema } = usarApp();
  return (
    <div className="acesso">
      <div className="acessoPainel">
        <button
          className="icone"
          type="button"
          aria-label="Alternar tema claro e escuro"
          onClick={alternarTema}
        >
          <IconeTema />
        </button>
        <section className="destaque">
          <Link className="logoTexto" to="/login">
            ajuda<i>i</i>
          </Link>
          <h1>{titulo}</h1>
          <p>{texto}</p>
          <div className="blocos" aria-hidden="true">
            <div className="blRosa"></div>
            <div className="blAzul"></div>
            <div className="blVerde"></div>
          </div>
        </section>
        <main className="formularioLogin">{children}</main>
      </div>
    </div>
  );
}

export default Acesso;
