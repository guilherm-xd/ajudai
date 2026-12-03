import { Link, useNavigate } from "react-router-dom";
import FormularioChamado from "./FormularioChamado";
import { usarApp } from "../contexto/ContextoApp";
import { agora } from "../utilidades";

function NovoChamado() {
  const { chamados, setChamados, tecnicos, adicionarNotificacao } = usarApp();
  const navegar = useNavigate();

  function salvar(dados) {
    const proximoId =
      chamados.reduce((maior, chamado) => Math.max(maior, chamado.id), 0) + 1;
    const tecnico = tecnicos.find(
      (item) => item.especialidade === dados.categoria,
    );
    const responsavel = tecnico ? tecnico.nome : "Sem responsável";
    const novo = {
      ...dados,
      titulo: dados.titulo.trim(),
      solicitante: dados.solicitante.trim(),
      descricao: dados.descricao.trim(),
      id: proximoId,
      status: "Aberto",
      abertura: agora(),
      responsavel,
      atividades: [
        {
          tipo: "abertura",
          texto: `${dados.solicitante.trim()} abriu o chamado`,
          data: agora(),
        },
        {
          tipo: "atribuicao",
          texto: `Atribuído a ${responsavel}`,
          data: agora(),
        },
      ],
    };
    setChamados([novo, ...chamados]);
    adicionarNotificacao(
      `Chamado #${proximoId} aberto`,
      novo.titulo,
      `/chamados/${proximoId}`,
    );
    navegar(`/chamados/aberto/${proximoId}`);
  }

  return (
    <>
      <p className="migalha">
        <Link to="/chamados">Chamados</Link> / Novo chamado
      </p>
      <div className="cabecalho">
        <div>
          <h1>Abrir novo chamado</h1>
          <p className="sub">
            Preencha os dados abaixo. Campos com * são obrigatórios.
          </p>
        </div>
      </div>
      <FormularioChamado
        textoBotao="Abrir chamado"
        destinoCancelar="/chamados"
        aoSalvar={salvar}
      />
    </>
  );
}

export default NovoChamado;
