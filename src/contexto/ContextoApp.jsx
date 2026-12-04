import { enviarBoasVindas } from "../emailjs";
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
  const [chamados, setChamados] = useArmazenamento(
    "ajudaiChamados",
    chamadosIniciais,
  );
  const [tecnicos, setTecnicos] = useArmazenamento(
    "ajudaiTecnicos",
    tecnicosIniciais,
  );
  const [solicitacoes, setSolicitacoes] = useArmazenamento(
    "ajudaiSolicitacoes",
    solicitacoesIniciais,
  );
  const [notificacoes, setNotificacoes] = useArmazenamento(
    "ajudaiNotificacoes",
    notificacoesIniciais,
  );
  const [conta, setContaAtual] = useArmazenamento("ajudaiConta", contaInicial);
  const [contas, setContas] = useArmazenamento("ajudaiContas", [contaInicial]);
  const [usuario, setUsuario] = useArmazenamento(
    "ajudaiUsuario",
    usuarioInicial,
  );
  const [configuracoes, setConfiguracoes] = useArmazenamento(
    "ajudaiConfiguracoes",
    configuracoesIniciais,
  );
  const [logado, setLogado] = useArmazenamento("ajudaiLogado", false);
  const [tema, setTema] = useArmazenamento("ajudaiTema", "claro");
  const [aviso, setAviso] = useState("");

  useEffect(() => {
    const lembrou = localStorage.getItem("ajudaiLembrar") === "1";
    const sessaoAtiva = sessionStorage.getItem("ajudaiSessao") === "1";
    if (logado && !lembrou && !sessaoAtiva) setLogado(false);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.tema = tema;
  }, [tema]);

  useEffect(() => {
    if (!aviso) return;
    const temporizador = setTimeout(() => setAviso(""), 3000);
    return () => clearTimeout(temporizador);
  }, [aviso]);

  function setConta(nova) {
    setContaAtual(nova);
    setContas((lista) =>
      lista.map((item) => (item.email === conta.email ? nova : item)),
    );
  }

  function redefinirSenhaDaConta(email, novaSenha) {
    setContas((lista) =>
      lista.map((item) =>
        item.email === email ? { ...item, senha: novaSenha } : item,
      ),
    );
    setContaAtual((atual) =>
      atual.email === email ? { ...atual, senha: novaSenha } : atual,
    );
  }

  function entrarNaConta(contaEscolhida) {
    setContaAtual(contaEscolhida);
    if (contaEscolhida.nome) {
      setUsuario({
        nome: contaEscolhida.nome,
        telefone: "",
        email: contaEscolhida.email,
        setor: contaEscolhida.setor,
      });
    }
  }

  function aprovarCadastroAutomatico(solicitacao, senha) {
    setTimeout(() => {
      const novaConta = {
        email: solicitacao.email.toLowerCase(),
        senha,
        nome: solicitacao.nome,
        setor: solicitacao.setor,
      };
      setContas((lista) =>
        lista.some((item) => item.email === novaConta.email)
          ? lista
          : [...lista, novaConta],
      );
      setSolicitacoes((lista) =>
        lista.map((item) =>
          item.id === solicitacao.id ? { ...item, status: "Aprovada" } : item,
        ),
      );
      setAviso("Seu cadastro foi aceito! Você já pode entrar.");
      enviarBoasVindas(novaConta.email, novaConta.nome);
    }, 4000);
  }

  function alternarTema() {
    setTema(tema === "claro" ? "escuro" : "claro");
  }

  function adicionarNotificacao(titulo, texto, link) {
    const nova = {
      id: Date.now(),
      titulo,
      texto,
      data: "Agora",
      lida: false,
      link,
    };
    setNotificacoes((anteriores) => [nova, ...anteriores]);
  }

  function alterarChamado(id, alteracoes, atividade) {
    setChamados((anteriores) =>
      anteriores.map((chamado) =>
        chamado.id === id
          ? {
              ...chamado,
              ...alteracoes,
              atividades: atividade
                ? [...chamado.atividades, atividade]
                : chamado.atividades,
            }
          : chamado,
      ),
    );
  }

  const valores = {
    alterarChamado,
    chamados,
    setChamados,
    tecnicos,
    setTecnicos,
    solicitacoes,
    setSolicitacoes,
    notificacoes,
    setNotificacoes,
    conta,
    setConta,
    contas,
    redefinirSenhaDaConta,
    entrarNaConta,
    aprovarCadastroAutomatico,
    usuario,
    setUsuario,
    configuracoes,
    setConfiguracoes,
    logado,
    setLogado,
    tema,
    alternarTema,
    aviso,
    setAviso,
    adicionarNotificacao,
  };

  return (
    <ContextoApp.Provider value={valores}>{children}</ContextoApp.Provider>
  );
}
