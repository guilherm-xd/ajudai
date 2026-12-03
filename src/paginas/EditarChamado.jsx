import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import FormularioChamado from "./FormularioChamado";
import { usarApp } from "../contexto/ContextoApp";
import { agora } from "../utilidades";

function EditarChamado() {
  const { id } = useParams();
  const { chamados, alterarChamado, setAviso } = usarApp();
  const navegar = useNavigate();
  const chamado = chamados.find((item) => item.id === Number(id));

  if (!chamado) return <Navigate to="/nao-encontrado" replace />;

  function salvar(dados) {
    const mudouPrioridade = dados.prioridade !== chamado.prioridade;
    const atividade = mudouPrioridade
      ? {
          tipo: "prioridade",
          texto: `Prioridade alterada de ${chamado.prioridade} para ${dados.prioridade}`,
          data: agora(),
        }
      : {
          tipo: "status",
          texto: "Dados do chamado atualizados",
          data: agora(),
        };
    alterarChamado(
      chamado.id,
      {
        ...dados,
        titulo: dados.titulo.trim(),
        descricao: dados.descricao.trim(),
      },
      atividade,
    );
    setAviso("Salvo.");
    navegar(`/chamados/${chamado.id}`);
  }

  return (
    <>
      <p className="migalha">
        <Link to="/chamados">Chamados</Link> /{" "}
        <Link to={`/chamados/${chamado.id}`}>#{chamado.id}</Link> / Editar
      </p>
      <div className="cabecalho">
        <div>
          <h1>Editar chamado</h1>
          <p className="sub">
            Atualize as informações do chamado #{chamado.id}.
          </p>
        </div>
      </div>
      <FormularioChamado
        chamadoInicial={chamado}
        textoBotao="Salvar alterações"
        destinoCancelar={`/chamados/${chamado.id}`}
        aoSalvar={salvar}
      />
    </>
  );
}

export default EditarChamado;
