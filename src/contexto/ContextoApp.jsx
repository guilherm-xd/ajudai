import { createContext, useContext, useState, useEffect } from "react";
import useArmazenamento from "../hooks/useArmazenamento";
import {
  chamadosIniciais,
  tecnicosIniciais,
  solicitacoesIniciais,
  notificacoesIniciais,
  contaInicial,
  usuarioInicial,
  configuracoesIniciais,
} from "../dados/dadosIniciais";

const ContextoApp = createContext(null);

export function usarApp() {
  return useContext(ContextoApp);
}

export function ProvedorApp({ children }) {
  const [chamados, setChamados] = useArmazenamento("ajudaiChamados", chamadosIniciais);
  const [tecnicos, setTecnicos] = useArmazenamento("ajudaiTecnicos", tecnicosIniciais);
  const [solicitacoes, setSolicitacoes] = useArmazenamento("ajudaiSolicitacoes", solicitacoesIniciais);
  const [notificacoes, setNotificacoes] = useArmazenamento("ajudaiNotificacoes", notificacoesIniciais);
  const [conta, setConta] = useArmazenamento("ajudaiConta", contaInicial);
  const [usuario, setUsuario] = useArmazenamento("ajudaiUsuario", usuarioInicial);
  const [configuracoes, setConfiguracoes] = useArmazenamento("ajudaiConfiguracoes", configuracoesIniciais);
  const [logado, setLogado] = useArmazenamento("ajudaiLogado", false);
  const [tema, setTema] = useArmazenamento("ajudaiTema", "claro");
  const [aviso, setAviso] = useState("");

  useEffect(() => {
    document.documentElement.dataset.tema = tema;
  }, [tema]);

  useEffect(() => {
    if (!aviso) return;
    const temporizador = setTimeout(() => setAviso(""), 3000);
    return () => clearTimeout(temporizador);
  }, [aviso]);

  function alternarTema() {
    setTema(tema === "claro" ? "escuro" : "claro");
  }

  function adicionarNotificacao(titulo, texto, link) {
    const nova = { id: Date.now(), titulo, texto, data: "Agora", lida: false, link };
    setNotificacoes((anteriores) => [nova, ...anteriores]);
  }

  function alterarChamado(id, alteracoes, atividade) {
    setChamados((anteriores) =>
      anteriores.map((chamado) =>
        chamado.id === id
          ? { ...chamado, ...alteracoes, atividades: atividade ? [...chamado.atividades, atividade] : chamado.atividades }
          : chamado
      )
    );
  }

  const valores = {
    alterarChamado,
    chamados, setChamados,
    tecnicos, setTecnicos,
    solicitacoes, setSolicitacoes,
    notificacoes, setNotificacoes,
    conta, setConta,
    usuario, setUsuario,
    configuracoes, setConfiguracoes,
    logado, setLogado,
    tema, alternarTema,
    aviso, setAviso,
    adicionarNotificacao,
  };

  return <ContextoApp.Provider value={valores}>{children}</ContextoApp.Provider>;
}
