import { useState } from "react";
import { Link } from "react-router-dom";
import { usarApp } from "../contexto/ContextoApp";
import { categorias } from "../dados/dadosIniciais";
import { emailValido } from "../utilidades";

function ConvidarTecnico() {
  const { tecnicos, setTecnicos, setAviso } = usarApp();
  const [dados, setDados] = useState({ nome: "", email: "", especialidade: "" });
  const [erros, setErros] = useState({});
  const [enviado, setEnviado] = useState(false);

  function mudar(evento) {
    setDados({ ...dados, [evento.target.name]: evento.target.value });
  }

  function enviar(evento) {
    evento.preventDefault();
    const novosErros = {};
    if (dados.nome.trim().length < 3) novosErros.nome = "Informe o nome do técnico.";
    if (!emailValido(dados.email.trim())) novosErros.email = "Digite um e-mail válido.";
    else if (tecnicos.some((tecnico) => tecnico.email === dados.email.trim().toLowerCase())) novosErros.email = "Este e-mail já está na equipe.";
    if (!dados.especialidade) novosErros.especialidade = "Selecione a especialidade.";
    setErros(novosErros);
    if (Object.keys(novosErros).length > 0) return;
    const proximoId = tecnicos.reduce((maior, tecnico) => Math.max(maior, tecnico.id), 0) + 1;
    setTecnicos([...tecnicos, { id: proximoId, nome: dados.nome.trim(), email: dados.email.trim().toLowerCase(), especialidade: dados.especialidade, disponibilidade: "Convite pendente", resolvidosAnteriores: 0 }]);
    setAviso("Convite enviado.");
    setEnviado(true);
  }

  function classe(campo) {
    return `entrada ${erros[campo] ? "invalida" : ""}`;
  }

  if (enviado) {
    return (
      <section className="cartao cartaoCentral">
        <h1>Convite enviado</h1>
        <p className="suave">{dados.nome} receberá um e-mail em {dados.email} para ativar o acesso.</p>
        <div className="linhaAcoes">
          <Link className="botao escuro" to="/equipe">Voltar para a equipe</Link>
          <button className="botao" type="button" onClick={() => { setDados({ nome: "", email: "", especialidade: "" }); setEnviado(false); }}>Convidar outro</button>
        </div>
      </section>
    );
  }

