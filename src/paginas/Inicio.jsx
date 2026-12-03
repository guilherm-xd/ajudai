import { useState } from "react";
import { Link } from "react-router-dom";
import GraficoChamados from "../componentes/GraficoChamados";
import { usarApp } from "../contexto/ContextoApp";
import {
  discoVerde as DiscoVerde,
  discoAzul as DiscoAzul,
  discoRosa as DiscoRosa,
} from "../componentes/icones";

const variacoes = { Mensal: "+8%", Semanal: "+3%", Diário: "-1%" };

const agrupamentos = {
  Categoria: "categoria",
  Prioridade: "prioridade",
  Setor: "setor",
};

function Rosca({ fatias, total }) {
  const raio = 80;
  const circunferencia = 2 * Math.PI * raio;
  let acumulado = 0;
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true">
      <circle
        className="fundoRosca"
        cx="100"
        cy="100"
        r={raio}
        fill="none"
        stroke="#e8ebf0"
        strokeWidth="28"
      />
      {fatias.map((fatia) => {
        const tamanho =
          total === 0 ? 0 : (fatia.valor / total) * circunferencia;
        const deslocamento = -acumulado;
        acumulado += tamanho;
        return (
          <circle
            key={fatia.nome}
            cx="100"
            cy="100"
            r={raio}
            fill="none"
            stroke={fatia.cor}
            strokeWidth="28"
            strokeDasharray={`${tamanho} ${circunferencia - tamanho}`}
            strokeDashoffset={deslocamento}
            transform="rotate(-90 100 100)"
          />
        );
      })}
    </svg>
  );
}

function Inicio() {
  const { chamados, tecnicos } = usarApp();
  const [modo, setModo] = useState("soma");
  const [periodoAbertos, setPeriodoAbertos] = useState("Mensal");
  const [periodoResolvidos, setPeriodoResolvidos] = useState("Mensal");
  const [agrupamento, setAgrupamento] = useState("Categoria");

  const validos = chamados.filter((chamado) => chamado.status !== "Cancelado");
  const abertos = validos.filter((chamado) =>
    ["Aberto", "Em andamento", "Aguardando"].includes(chamado.status),
  );
  const resolvidos = validos.filter((chamado) =>
    ["Resolvido", "Fechado"].includes(chamado.status),
  );
  const emAndamento = validos.filter(
    (chamado) => chamado.status === "Em andamento",
  ).length;
  const aguardando = validos.filter(
    (chamado) => chamado.status === "Aguardando",
  ).length;
  const novos = validos.filter((chamado) => chamado.status === "Aberto").length;
  const total = validos.length;

  const fatias = [
    { nome: "Resolvidos", valor: resolvidos.length, cor: "#12a94d" },
    { nome: "Em andamento", valor: emAndamento, cor: "#e11d74" },
    { nome: "Aguardando", valor: aguardando, cor: "#2f6bff" },
    { nome: "Abertos", valor: novos, cor: "#f5b301" },
  ];
  const classesBarra = ["", "rosa", "azul", ""];

  const categoriasResumo = [
    {
      nome: "Hardware",
      cor: "var(--rosa)",
      fundo: "#ff4da6",
      claro: "#ffd0ea",
    },
    {
      nome: "Software",
      cor: "var(--azul)",
      fundo: "#5b86ff",
      claro: "#d3dfff",
    },
    { nome: "Rede", cor: "var(--verde)", fundo: "#2cc060", claro: "#c8eed8" },
  ].map((categoria) => {
    const daCategoria = validos.filter(
      (chamado) => chamado.categoria === categoria.nome,
    );
    const feitos = daCategoria.filter((chamado) =>
      ["Resolvido", "Fechado"].includes(chamado.status),
    ).length;
    const percentual =
      daCategoria.length === 0
        ? 0
        : Math.round((feitos / daCategoria.length) * 100);
    return { ...categoria, percentual };
  });
  const mediaResolucao =
    total === 0 ? 0 : Math.round((resolvidos.length / total) * 100);

  const slaEmRisco = abertos.filter((chamado) =>
    ["Crítica", "Alta"].includes(chamado.prioridade),
  ).length;
  const campo = agrupamentos[agrupamento];
  const rotulosGrafico = [
    ...new Set(validos.map((chamado) => chamado[campo])),
  ].sort();
  const abertosGrafico = rotulosGrafico.map(
    (rotulo) => abertos.filter((chamado) => chamado[campo] === rotulo).length,
  );
  const resolvidosGrafico = rotulosGrafico.map(
    (rotulo) =>
      resolvidos.filter((chamado) => chamado[campo] === rotulo).length,
  );

  function mostrar(valor) {
    return modo === "soma"
      ? valor
      : `${total === 0 ? 0 : Math.round((valor / total) * 100)}%`;
  }

  return (
    <>
      <div className="cabecalho">
        <div>
          <h1>Visão geral do suporte</h1>
        </div>
        <Link className="botao escuro" to="/chamados/novo">
          <span aria-hidden="true">+</span> Novo chamado
        </Link>
      </div>
      <div className="grade g3">
        <section className="cartao indicador">
          <div className="topoCartao">
            <span className="disco verde">
              <DiscoVerde />
            </span>
            <h2>Chamados abertos</h2>
            <Link
              className="disco"
              to="/chamados?grupo=abertos"
              aria-label="Ver chamados abertos"
            >
              ↗
            </Link>
          </div>
          <p className="numero">{abertos.length}</p>
          <div className="rodape">
            <span>Variação {variacoes[periodoAbertos]}</span>
            <select
              className="selecao pilula"
              aria-label="Período"
              value={periodoAbertos}
              onChange={(evento) => setPeriodoAbertos(evento.target.value)}
            >
              {Object.keys(variacoes).map((periodo) => (
                <option key={periodo}>{periodo}</option>
              ))}
            </select>
          </div>
        </section>
        <section className="cartao indicador">
          <div className="topoCartao">
            <span className="disco azul">
              <DiscoAzul />
            </span>
            <h2>Chamados resolvidos</h2>
            <Link
              className="disco"
              to="/chamados?grupo=resolvidos"
              aria-label="Ver chamados resolvidos"
            >
              ↗
            </Link>
          </div>
          <p className="numero">{resolvidos.length}</p>
          <div className="rodape">
            <span>Variação {variacoes[periodoResolvidos]}</span>
            <select
              className="selecao pilula"
              aria-label="Período"
              value={periodoResolvidos}
              onChange={(evento) => setPeriodoResolvidos(evento.target.value)}
            >
              {Object.keys(variacoes).map((periodo) => (
                <option key={periodo}>{periodo}</option>
              ))}
            </select>
          </div>
        </section>
        <section className="cartao indicador">
          <div className="topoCartao">
            <span className="disco rosa">
              <DiscoRosa />
            </span>
            <h2>Equipe de suporte</h2>
            <Link className="disco" to="/equipe" aria-label="Ver equipe">
              ↗
            </Link>
          </div>
          <p className="numero">{tecnicos.length}</p>
          <div className="rodape">
            <span>Gerenciar técnicos</span>
            <Link
              className="disco"
              to="/equipe/convidar"
              aria-label="Convidar técnico"
            >
              +
            </Link>
          </div>
        </section>
      </div>

      <div className="painelInicio">
        <section className="cartao fluxo">
          <div className="catTopo">
            <div>
              <h2>Resolução por categoria</h2>
              <p className="grande">{mediaResolucao}%</p>
              <p className="mini" style={{ marginTop: 12, fontSize: 14 }}>
                Média de chamados resolvidos
              </p>
            </div>
            <ul className="legenda">
              {categoriasResumo.map((categoria) => (
                <li key={categoria.nome}>
                  <i style={{ background: categoria.cor }}></i>
                  <div>
                    <small>{categoria.nome}</small>
                    {categoria.percentual}%
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div
            className="colunas"
            role="img"
            aria-label="Resolução por categoria"
          >
            {categoriasResumo.map((categoria) => (
              <div
                key={categoria.nome}
                style={{
                  background: categoria.fundo,
                  height: 100 + categoria.percentual,
                }}
              >
                <span>{categoria.percentual}%</span>
                <b style={{ height: 78, background: categoria.claro }}></b>
              </div>
            ))}
          </div>
        </section>

        <section className="cartao fluxo">
          <div className="tituloLinha">
            <h2 style={{ marginTop: 12 }}>Status dos chamados</h2>
            <div
              className="alternar"
              role="radiogroup"
              aria-label="Exibir como"
            >
              <label>
                <input
                  type="radio"
                  name="modo"
                  value="soma"
                  checked={modo === "soma"}
                  onChange={() => setModo("soma")}
                />
                Σ
              </label>
              <label>
                <input
                  type="radio"
                  name="modo"
                  value="percentual"
                  checked={modo === "percentual"}
                  onChange={() => setModo("percentual")}
                />
                %
              </label>
            </div>
          </div>
          <div className="rosca" role="img" aria-label={`${total} chamados`}>
            <Rosca fatias={fatias} total={total} />
            <div className="roscaCentro">
              <b>{total}</b>
              <span>chamados</span>
            </div>
          </div>
          <div className="linhas">
            {fatias.map((fatia, indice) => (
              <div className="linhaBarra" key={fatia.nome}>
                <span>{fatia.nome}</span>
                <span>{mostrar(fatia.valor)}</span>
                <div className="trilha">
                  <i
                    className={classesBarra[indice]}
                    style={{
                      width: `${total === 0 ? 0 : (fatia.valor / total) * 100}%`,
                      background: fatia.cor,
                    }}
                  ></i>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="cartao fluxo">
          <div className="tituloLinha">
            <h2>
              Chamados por
              <br />
              {agrupamento.toLowerCase()}
            </h2>
            <select
              className="selecao pilula grande"
              aria-label="Agrupar por"
              value={agrupamento}
              onChange={(evento) => setAgrupamento(evento.target.value)}
            >
              {Object.keys(agrupamentos).map((opcao) => (
                <option key={opcao}>{opcao}</option>
              ))}
            </select>
          </div>
          <div className="graficoCorpo">
            <GraficoChamados
              rotulos={rotulosGrafico}
              abertos={abertosGrafico}
              resolvidos={resolvidosGrafico}
            />
          </div>
          <div className="duplo">
            <p>
              Tempo médio de
              <br />
              resposta<strong>1h 24m</strong>
            </p>
            <p>
              SLA em risco<strong>{slaEmRisco} chamados</strong>
            </p>
          </div>
        </section>
      </div>
    </>
  );
}

export default Inicio;
