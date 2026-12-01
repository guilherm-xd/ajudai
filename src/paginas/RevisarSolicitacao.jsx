import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { usarApp } from "../contexto/ContextoApp";

function RevisarSolicitacao() {
  const { id } = useParams();
  const { solicitacoes, setSolicitacoes, tecnicos, setTecnicos, setAviso } = usarApp();
  const navegar = useNavigate();
  const solicitacao = solicitacoes.find((item) => item.id === Number(id));

  if (!solicitacao) return <Navigate to="/nao-encontrado" replace />;

  function decidir(novoStatus) {
    setSolicitacoes(solicitacoes.map((item) => (item.id === solicitacao.id ? { ...item, status: novoStatus } : item)));
    if (novoStatus === "Aprovada") {
      const proximoId = tecnicos.reduce((maior, tecnico) => Math.max(maior, tecnico.id), 0) + 1;
      setTecnicos([...tecnicos, { id: proximoId, nome: solicitacao.nome, email: solicitacao.email, especialidade: solicitacao.especialidade, disponibilidade: "Disponível", resolvidosAnteriores: 0 }]);
    }
    setAviso(novoStatus === "Aprovada" ? "Solicitação aprovada." : "Solicitação recusada.");
    navegar("/equipe/solicitacoes");
  }

