import { Link, useNavigate } from "react-router-dom";
import FormularioChamado from "./FormularioChamado";
import { usarApp } from "../contexto/ContextoApp";
import { agora } from "../utilidades";

function NovoChamado() {
  const { chamados, setChamados, tecnicos, adicionarNotificacao } = usarApp();
  const navegar = useNavigate();

  function salvar(dados) {
    const proximoId = chamados.reduce((maior, chamado) => Math.max(maior, chamado.id), 0) + 1;
    const tecnico = tecnicos.find((item) => item.especialidade === dados.categoria);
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
        { tipo: "abertura", texto: `${dados.solicitante.trim()} abriu o chamado`, data: agora() },
        { tipo: "atribuicao", texto: `Atribuído a ${responsavel}`, data: agora() },
      ],
    };
    setChamados([novo, ...chamados]);
    adicionarNotificacao(`Chamado #${proximoId} aberto`, novo.titulo, `/chamados/${proximoId}`);
    navegar(`/chamados/aberto/${proximoId}`);
  }

