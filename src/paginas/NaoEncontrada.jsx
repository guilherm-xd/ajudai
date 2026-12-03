import { Link } from "react-router-dom";

function NaoEncontrada() {
  return (
    <div className="acesso">
      <section className="cartao cartaoCentral">
        <p className="numeroGrande">404</p>
        <h1>Página não encontrada</h1>
        <p className="suave">
          O endereço que você tentou abrir não existe ou foi movido.
        </p>
        <Link className="botao escuro" to="/">
          Voltar ao início
        </Link>
      </section>
    </div>
  );
}

export default NaoEncontrada;
