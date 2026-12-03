import { Link, useParams } from "react-router-dom";

function ChamadoAberto() {
  const { id } = useParams();
  return (
    <section className="cartao cartaoCentral">
      <p className="numeroGrande">#{id}</p>
      <h1>Chamado aberto com sucesso</h1>
      <p className="suave">
        A equipe de suporte já foi avisada e o prazo de atendimento começou a
        contar.
      </p>
      <div className="linhaAcoes">
        <Link className="botao escuro" to={`/chamados/${id}`}>
          Ver chamado
        </Link>
        <Link className="botao" to="/chamados">
          Voltar à lista
        </Link>
        <Link className="botao" to="/chamados/novo">
          Abrir outro
        </Link>
      </div>
    </section>
  );
}

export default ChamadoAberto;
