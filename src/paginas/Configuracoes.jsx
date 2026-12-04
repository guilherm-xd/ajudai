import { useState } from "react";
import { Link } from "react-router-dom";
import { usarApp } from "../contexto/ContextoApp";
import { prazosPorPrioridade } from "../dados/dadosIniciais";

function Configuracoes() {
  const { configuracoes, setConfiguracoes, setAviso } = usarApp();
  const padrao = {
    nomeAmbiente: "ajudai",
    emailAtendimento: "suporte@empresa.com.br",
    distribuicaoAutomatica: true,
    ...configuracoes,
  };
  const [rascunho, setRascunho] = useState(padrao);

  function mudar(chave, valor) {
    setRascunho({ ...rascunho, [chave]: valor });
  }

  function irPara(id) {
    document.getElementById(id).scrollIntoView({ behavior: "smooth" });
  }

  function salvar(evento) {
    evento.preventDefault();
    setConfiguracoes(rascunho);
    setAviso("Alterações salvas.");
  }

  return (
    <>
      <div className="cabecalho">
        <div>
          <h1>Configurações</h1>
          <p className="sub">
            Personalize o ambiente de trabalho e as regras de atendimento
          </p>
        </div>
      </div>
      <form className="gradeConfiguracoes" onSubmit={salvar}>
        <aside className="cartao menuConfiguracoes">
          <p className="etiquetaMenu">AMBIENTE DE TRABALHO</p>
          <button type="button" onClick={() => irPara("geral")}>
            Geral
          </button>
          <button type="button" onClick={() => irPara("sla")}>
            Atendimento e SLA
          </button>
          <button type="button" onClick={() => irPara("preferencias")}>
            Preferências
          </button>
          <Link to="/seguranca">Segurança</Link>
          <div className="resumoAmbiente">
            <strong>
              ajuda<i>i</i>
            </strong>
            <p className="sub">Central de suporte técnico</p>
            <p className="sub">18 técnicos cadastrados</p>
          </div>
        </aside>

        <div className="colunaConfiguracoes">
          <section className="cartao" id="geral">
            <h2>Geral</h2>
            <p className="sub">
              Informações utilizadas pela sua central de suporte
            </p>
            <div className="duasColunas">
              <div>
                <label className="rotulo" htmlFor="nomeAmbiente">
                  Nome do ambiente
                </label>
                <input
                  className="entrada"
                  id="nomeAmbiente"
                  value={rascunho.nomeAmbiente}
                  onChange={(evento) =>
                    mudar("nomeAmbiente", evento.target.value)
                  }
                />
              </div>
              <div>
                <label className="rotulo" htmlFor="emailAtendimento">
                  E-mail de atendimento
                </label>
                <input
                  className="entrada"
                  id="emailAtendimento"
                  type="email"
                  value={rascunho.emailAtendimento}
                  onChange={(evento) =>
                    mudar("emailAtendimento", evento.target.value)
                  }
                />
              </div>
            </div>
            <p className="sub">
              Fuso horário: Brasília (UTC−03:00) · Idioma: Português (Brasil)
            </p>
          </section>

          <section className="cartao" id="sla">
            <h2>Atendimento e SLA</h2>
            <p className="sub">
              Defina o prazo de atendimento para cada prioridade
            </p>
            <table className="tabelaSla">
              <thead>
                <tr>
                  <th>Prioridade</th>
                  <th>Prazo de atendimento</th>
                </tr>
              </thead>
              <tbody>
                {Object.keys(prazosPorPrioridade).map((prioridade) => (
                  <tr key={prioridade}>
                    <td>
                      <b>{prioridade}</b>
                    </td>
                    <td>
                      <span className="campoPrazo">
                        {prazosPorPrioridade[prioridade]}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="sub">
              Os prazos são exibidos ao abrir um novo chamado.
            </p>
          </section>

          <section className="cartao" id="preferencias">
            <h2>Preferências</h2>
            <label className="interruptor">
              <span>
                Notificações por e-mail
                <small>
                  Avisar sobre atribuições, comentários e mudanças de status
                </small>
              </span>
              <input
                type="checkbox"
                checked={rascunho.emailAtualizacoes}
                onChange={(evento) =>
                  mudar("emailAtualizacoes", evento.target.checked)
                }
              />
            </label>
            <label className="interruptor">
              <span>
                Distribuição automática
                <small>
                  Distribuir novos chamados entre os técnicos disponíveis
                </small>
              </span>
              <input
                type="checkbox"
                checked={rascunho.distribuicaoAutomatica}
                onChange={(evento) =>
                  mudar("distribuicaoAutomatica", evento.target.checked)
                }
              />
            </label>
          </section>

          <div className="rodapeConfiguracoes">
            <p className="sub">
              As alterações serão aplicadas aos novos atendimentos.
            </p>
            <div className="linhaAcoes">
              <button
                className="botao"
                type="button"
                onClick={() => setRascunho(padrao)}
              >
                Cancelar
              </button>
              <button className="botao escuro" type="submit">
                Salvar alterações
              </button>
            </div>
          </div>
        </div>
      </form>
    </>
  );
}

export default Configuracoes;
