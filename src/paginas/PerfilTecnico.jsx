import { useState } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { usarApp } from "../contexto/ContextoApp";
import Modal from "../componentes/Modal";
import { corDoAvatar, pegarIniciais, classeSelo } from "../utilidades";
import { contarChamados } from "./Equipe";

function PerfilTecnico() {
  const { id } = useParams();
  const { tecnicos, setTecnicos, chamados, setChamados, setAviso } = usarApp();
  const [removendo, setRemovendo] = useState(false);
  const navegar = useNavigate();
  const tecnico = tecnicos.find((item) => item.id === Number(id));

  if (!tecnico) return <Navigate to="/nao-encontrado" replace />;

  const atribuidos = chamados
    .filter((chamado) => chamado.responsavel === tecnico.nome)
    .slice(0, 6);
  const contagem = contarChamados(chamados, tecnico);

  function mudarDisponibilidade(evento) {
    const valor = evento.target.value;
    setTecnicos(
      tecnicos.map((item) =>
        item.id === tecnico.id ? { ...item, disponibilidade: valor } : item,
      ),
    );
    setAviso("Salvo.");
  }

  function remover() {
    setTecnicos(tecnicos.filter((item) => item.id !== tecnico.id));
    setChamados(
      chamados.map((chamado) =>
        chamado.responsavel === tecnico.nome
          ? { ...chamado, responsavel: "Sem responsável" }
          : chamado,
      ),
    );
    setRemovendo(false);
    setAviso("Técnico removido.");
    navegar("/equipe");
  }

  return (
    <>
      <p className="migalha">
        <Link to="/equipe">Equipe</Link> / {tecnico.nome}
      </p>
      <div className="cabecalho">
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <span className={`avatar avatarGrande ${corDoAvatar(tecnico.nome)}`}>
            {pegarIniciais(tecnico.nome)}
          </span>
          <div>
            <h1>{tecnico.nome}</h1>
            <p className="sub">{tecnico.email}</p>
          </div>
        </div>
        <button
          className="botao perigo"
          type="button"
          onClick={() => setRemovendo(true)}
        >
          Remover técnico
        </button>
      </div>
      <div className="perfil">
        <section className="cartao">
          <h2>Chamados atribuídos</h2>
          {atribuidos.length === 0 ? (
            <p className="suave" style={{ marginTop: 16 }}>
              Nenhum chamado atribuído no momento.
            </p>
          ) : (
            <ul className="listaSimples" style={{ marginTop: 16 }}>
              {atribuidos.map((chamado) => (
                <li key={chamado.id}>
                  <div>
                    <Link className="sublinhado" to={`/chamados/${chamado.id}`}>
                      #{chamado.id} {chamado.titulo}
                    </Link>
                    <small>{chamado.abertura}</small>
                  </div>
                  <b className="mini">{chamado.status}</b>
                </li>
              ))}
            </ul>
          )}
        </section>
        <section className="cartao lateral">
          <h2>Dados do técnico</h2>
          <dl className="chave">
            <dt>Especialidade</dt>
            <dd>{tecnico.especialidade}</dd>
            <dt>Em aberto</dt>
            <dd>{contagem.emAberto}</dd>
            <dt>Resolvidos</dt>
            <dd>{contagem.resolvidos}</dd>
            <dt>Situação</dt>
            <dd>
              <span className={`selo ${classeSelo(tecnico.disponibilidade)}`}>
                {tecnico.disponibilidade}
              </span>
            </dd>
          </dl>
          <label
            className="rotulo"
            htmlFor="campoDisponibilidade"
            style={{
              display: "block",
              marginTop: 20,
              marginBottom: 6,
              fontSize: 14,
            }}
          >
            Disponibilidade
          </label>
          <select
            className="selecao entrada"
            id="campoDisponibilidade"
            value={tecnico.disponibilidade}
            onChange={mudarDisponibilidade}
          >
            <option>Disponível</option>
            <option>Em atendimento</option>
            <option>Convite pendente</option>
          </select>
        </section>
      </div>
      {removendo && (
        <Modal
          titulo="Remover técnico?"
          texto={`${tecnico.nome} sairá da equipe e seus chamados ficarão sem responsável.`}
          textoConfirmar="Remover"
          perigo
          aoConfirmar={remover}
          aoCancelar={() => setRemovendo(false)}
        />
      )}
    </>
  );
}

export default PerfilTecnico;
