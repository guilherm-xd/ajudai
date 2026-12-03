import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { usarApp } from "../contexto/ContextoApp";

function Perfil() {
  const { usuario, setUsuario, setLogado, setAviso } = usarApp();
  const [nome, setNome] = useState(usuario.nome);
  const [telefone, setTelefone] = useState(usuario.telefone);
  const [erro, setErro] = useState("");
  const navegar = useNavigate();

  function salvar(evento) {
    evento.preventDefault();
    if (nome.trim().length < 3) {
      setErro("Informe seu nome completo.");
      return;
    }
    if (telefone && telefone.replace(/\D/g, "").length < 10) {
      setErro("Digite um telefone com DDD.");
      return;
    }
    setUsuario({ ...usuario, nome: nome.trim(), telefone });
    setErro("");
    setAviso("Salvo.");
  }

  function cancelar() {
    setNome(usuario.nome);
    setTelefone(usuario.telefone);
    setErro("");
  }

  function sair() {
    setLogado(false);
    navegar("/login");
  }

  return (
    <>
      <p className="migalha">Minha conta / Meu perfil</p>
      <div className="cabecalho">
        <div>
          <h1>Meu perfil</h1>
          <p className="sub">Mantenha seus dados de contato atualizados.</p>
        </div>
      </div>
      <div className="perfil">
        <form
          className="cartao"
          style={{ padding: 28 }}
          onSubmit={salvar}
          noValidate
        >
          <h2>Dados pessoais</h2>
          {erro && (
            <p className="alertaErro" role="alert" style={{ marginTop: 12 }}>
              {erro}
            </p>
          )}
          <div className="par">
            <div>
              <label className="rotulo" htmlFor="campoNome">
                Nome completo
              </label>
              <input
                className="entrada"
                id="campoNome"
                value={nome}
                onChange={(evento) => setNome(evento.target.value)}
                placeholder="Seu nome"
              />
            </div>
            <div>
              <label className="rotulo" htmlFor="campoEmail">
                E-mail corporativo · somente leitura
              </label>
              <input
                className="entrada"
                id="campoEmail"
                value={usuario.email}
                readOnly
              />
            </div>
          </div>
          <div className="par">
            <div>
              <label className="rotulo" htmlFor="campoSetor">
                Setor · somente leitura
              </label>
              <input
                className="entrada"
                id="campoSetor"
                value={usuario.setor}
                readOnly
              />
            </div>
            <div>
              <label className="rotulo" htmlFor="campoTelefone">
                Telefone (opcional)
              </label>
              <input
                className="entrada"
                id="campoTelefone"
                type="tel"
                value={telefone}
                onChange={(evento) => setTelefone(evento.target.value)}
                placeholder="(00) 00000-0000"
              />
            </div>
          </div>
          <p className="nota">
            Para alterar seu e-mail corporativo ou seu setor, entre em contato
            com um administrador.
          </p>
          <div className="botoes">
            <button className="botao" type="button" onClick={cancelar}>
              Cancelar
            </button>
            <button className="botao escuro" type="submit">
              Salvar alterações
            </button>
          </div>
        </form>
        <section className="cartao lateral">
          <h2>Acesso à conta</h2>
          <dl className="chave">
            <dt>Perfil</dt>
            <dd>Solicitante</dd>
            <dt>Ambiente</dt>
            <dd>ajudai</dd>
          </dl>
          <p className="nota">
            Use uma senha exclusiva e não compartilhe seu acesso.
          </p>
          <Link className="botao" to="/seguranca/senha">
            Alterar senha
          </Link>
          <Link className="botao" to="/seguranca">
            Segurança
          </Link>
          <button className="botao perigo" type="button" onClick={sair}>
            Sair da conta
          </button>
        </section>
      </div>
    </>
  );
}

export default Perfil;
