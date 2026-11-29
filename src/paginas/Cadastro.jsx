import { useState } from "react";
import { Link } from "react-router-dom";
import Acesso from "../componentes/Acesso";
import { usarApp } from "../contexto/ContextoApp";
import { categorias, setores } from "../dados/dadosIniciais";
import { emailValido } from "../utilidades";

function Cadastro() {
  const { solicitacoes, setSolicitacoes, adicionarNotificacao } = usarApp();
  const [dados, setDados] = useState({ nome: "", email: "", setor: "", especialidade: "" });
  const [erro, setErro] = useState("");
  const [enviado, setEnviado] = useState(false);

  function mudar(evento) {
    setDados({ ...dados, [evento.target.name]: evento.target.value });
  }

  function enviar(evento) {
    evento.preventDefault();
    if (dados.nome.trim().length < 3) return setErro("Informe seu nome completo.");
    if (!emailValido(dados.email.trim())) return setErro("Digite um e-mail corporativo válido.");
    if (!dados.setor || !dados.especialidade) return setErro("Selecione o setor e a especialidade.");
    const nova = { id: Date.now(), ...dados, nome: dados.nome.trim(), email: dados.email.trim(), data: "Agora", status: "Pendente" };
    setSolicitacoes([nova, ...solicitacoes]);
    adicionarNotificacao("Nova solicitação de cadastro", `${nova.nome} pediu acesso como técnico.`, "/equipe/solicitacoes");
    setErro("");
    setEnviado(true);
  }

  const estilo = { margin: 0, padding: 0, width: "100%", minHeight: 0, flex: 1 };

