import { useState } from "react";
import { usarApp } from "../contexto/ContextoApp";
import { categorias } from "../dados/dadosIniciais";
import { baixarArquivo } from "../utilidades";
import { gerarRelatorioPdf } from "../exportarPdf";

const temposMedios = {
  Hardware: "2h 10m",
  Software: "1h 35m",
  Rede: "1h 12m",
  Acesso: "42 min",
  Impressão: "1h 48m",
};
const periodos = {
  "Últimos 7 dias": 7,
  "Últimos 30 dias": 30,
  "Últimos 90 dias": 90,
};

function diasAtras(abertura) {
  if (abertura.startsWith("Hoje")) return 0;
  if (abertura.startsWith("Ontem")) return 1;
  const dia = Number(abertura.slice(0, 2));
  return Math.max(0, 11 - dia);
}

function foiResolvido(chamado) {
  return ["Resolvido", "Fechado"].includes(chamado.status);
}

function Relatorios() {
  const { chamados, tecnicos, setAviso } = usarApp();
  const [periodo, setPeriodo] = useState("Últimos 7 dias");
  const [categoria, setCategoria] = useState("");
  const [tecnico, setTecnico] = useState("");
  const [exportando, setExportando] = useState(false);
  const [tipo, setTipo] = useState("Resumo");
  const [formato, setFormato] = useState("CSV");

  const filtrados = chamados.filter((chamado) => {
    if (chamado.status === "Cancelado") return false;
    if (diasAtras(chamado.abertura) > periodos[periodo]) return false;
    if (categoria && chamado.categoria !== categoria) return false;
    if (tecnico && chamado.responsavel !== tecnico) return false;
    return true;
  });

  const total = filtrados.length;
  const resolvidos = filtrados.filter(foiResolvido).length;
  const emAndamento = filtrados.filter(
    (chamado) => chamado.status === "Em andamento",
  ).length;
  const aguardando = filtrados.filter(
    (chamado) => chamado.status === "Aguardando",
  ).length;
  const emRisco = filtrados.filter(
    (chamado) =>
      !foiResolvido(chamado) &&
      ["Crítica", "Alta"].includes(chamado.prioridade),
  ).length;
  const percentual = (parte, todo) =>
    todo === 0 ? 0 : Math.round((parte / todo) * 100);
  const dentroSla = total === 0 ? 100 : 100 - percentual(emRisco, total);

  const dias = [6, 5, 4, 3, 2, 1, 0];
  const recebidosPorDia = dias.map(
    (dia) =>
      filtrados.filter((chamado) => diasAtras(chamado.abertura) === dia).length,
  );
  const resolvidosPorDia = dias.map(
    (dia) =>
      filtrados.filter(
        (chamado) =>
          diasAtras(chamado.abertura) === dia && foiResolvido(chamado),
      ).length,
  );
  const maximo = Math.max(1, ...recebidosPorDia, ...resolvidosPorDia) * 1.2;
  const pontos = (serie) =>
    serie
      .map(
        (valor, indice) =>
          `${40 + indice * 100},${170 - (valor / maximo) * 150}`,
      )
      .join(" ");

  const linhasStatus = [
    { nome: "Resolvidos", valor: resolvidos, classe: "" },
    { nome: "Em andamento", valor: emAndamento, classe: "rosa" },
    { nome: "Aguardando", valor: aguardando, classe: "azul" },
  ];

  const desempenho = categorias.map((nome) => {
    const daCategoria = filtrados.filter(
      (chamado) => chamado.categoria === nome,
    );
    const feitos = daCategoria.filter(foiResolvido).length;
    return {
      nome,
      recebidos: daCategoria.length,
      resolvidos: feitos,
      taxa: percentual(feitos, daCategoria.length),
      tempo: temposMedios[nome],
    };
  });

  function exportar(evento) {
    evento.preventDefault();
    const base =
      tipo === "Resumo"
        ? desempenho.map((linha) => ({
            categoria: linha.nome,
            recebidos: linha.recebidos,
            resolvidos: linha.resolvidos,
            taxaResolucao: `${linha.taxa}%`,
            tempoMedio: linha.tempo,
          }))
        : filtrados.map((chamado) => ({
            numero: chamado.id,
            titulo: chamado.titulo,
            categoria: chamado.categoria,
            solicitante: chamado.solicitante,
            prioridade: chamado.prioridade,
            status: chamado.status,
            responsavel: chamado.responsavel,
            abertura: chamado.abertura,
          }));
    if (formato === "PDF") {
      const resumoTipo = tipo === "Resumo";
      const cabecalhos = resumoTipo
        ? [
            "Categoria",
            "Recebidos",
            "Resolvidos",
            "Taxa de resolução",
            "Tempo médio",
          ]
        : [
            "Nº",
            "Título",
            "Categoria",
            "Solicitante",
            "Prioridade",
            "Status",
            "Responsável",
            "Abertura",
          ];
      gerarRelatorioPdf({
        nomeArquivo: "relatorio-ajudai.pdf",
        titulo: resumoTipo
          ? "Relatório resumido de chamados"
          : "Relatório detalhado de chamados",
        informacoes: [
          `Período: ${periodo}`,
          `Categoria: ${categoria || "Todas"}  |  Técnico: ${tecnico || "Todos"}`,
          `Gerado em ${new Date().toLocaleString("pt-BR")}`,
        ],
        resumo: [
          { rotulo: "Chamados", valor: total },
          {
            rotulo: "Resolvidos",
            valor: `${resolvidos} (${percentual(resolvidos, total)}%)`,
          },
          { rotulo: "Em andamento", valor: emAndamento },
          { rotulo: "Dentro do SLA", valor: `${dentroSla}%` },
        ],
        cabecalhos,
        linhas: base.map((linha) =>
          Object.values(linha).map((valor) => String(valor ?? "")),
        ),
        orientacao: resumoTipo ? "portrait" : "landscape",
      });
    } else {
      const colunas = Object.keys(base[0] || { vazio: "" });
      const linhas = base.map((linha) =>
        colunas
          .map((coluna) => `"${String(linha[coluna]).replace(/"/g, '""')}"`)
          .join(";"),
      );
      baixarArquivo(
        "relatorio-ajudai.csv",
        "\ufeff" + [colunas.join(";"), ...linhas].join("\n"),
        "text/csv;charset=utf-8",
      );
    }
    setExportando(false);
    setAviso("Relatório baixado.");
  }

  return (
    <>
      <div className="cabecalho">
        <div>
          <h1>Relatórios</h1>
          <p className="sub">
            Acompanhe os indicadores e o desempenho do suporte
          </p>
        </div>
        <button
          className="botao escuro"
          type="button"
          onClick={() => setExportando(true)}
        >
          Exportar relatório
        </button>
      </div>
      <form
        className="filtros rel"
        onSubmit={(evento) => evento.preventDefault()}
      >
        <select
          className="selecao"
          aria-label="Período"
          value={periodo}
          onChange={(evento) => setPeriodo(evento.target.value)}
        >
          {Object.keys(periodos).map((nome) => (
            <option key={nome}>{nome}</option>
          ))}
        </select>
        <select
          className="selecao"
          aria-label="Categoria"
          value={categoria}
          onChange={(evento) => setCategoria(evento.target.value)}
        >
          <option value="">Todas as categorias</option>
          {categorias.map((nome) => (
            <option key={nome}>{nome}</option>
          ))}
        </select>
        <select
          className="selecao"
          aria-label="Técnico"
          value={tecnico}
          onChange={(evento) => setTecnico(evento.target.value)}
        >
          <option value="">Todos os técnicos</option>
          {tecnicos.map((item) => (
            <option key={item.id}>{item.nome}</option>
          ))}
        </select>
        <p className="suave mini" style={{ textAlign: "right" }}>
          Atualizado agora
        </p>
      </form>
      <div className="kpiLinha">
        <section className="cartao">
          <p>Chamados recebidos</p>
          <p className="numero">{total}</p>
          <p>Total no período selecionado</p>
        </section>
        <section className="cartao">
          <p>Chamados resolvidos</p>
          <p className="numero">{resolvidos}</p>
          <p>{percentual(resolvidos, total)}% dos chamados do período</p>
        </section>
        <section className="cartao">
          <p>Tempo médio de resposta</p>
          <p className="numero">1h 24m</p>
          <p>Primeiro retorno ao solicitante</p>
        </section>
        <section className="cartao">
          <p>Dentro do SLA</p>
          <p className="numero">{dentroSla}%</p>
          <p>Meta de atendimento: 90%</p>
        </section>
      </div>
      <div className="duas">
        <section className="cartao grafico">
          <div className="grafTopo">
            <div>
              <h2>Evolução dos chamados</h2>
              <p className="sub">Recebidos e resolvidos nos últimos 7 dias</p>
            </div>
            <div className="legendaLinha">
              <span className="azulT">▪ Recebidos</span>
              <span className="verdeT">▪ Resolvidos</span>
            </div>
          </div>
          <svg
            viewBox="0 0 640 200"
            role="img"
            aria-label="Gráfico de evolução dos chamados"
          >
            <polyline
              points={pontos(recebidosPorDia)}
              fill="none"
              stroke="#2f6bff"
              strokeWidth="3"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            <polyline
              points={pontos(resolvidosPorDia)}
              fill="none"
              stroke="#16a34a"
              strokeWidth="3"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            {dias.map((dia, indice) => (
              <text
                key={dia}
                x={40 + indice * 100}
                y="195"
                textAnchor="middle"
                fontSize="12"
                fill="#6b7280"
              >
                {dia === 0 ? "Hoje" : `-${dia}d`}
              </text>
            ))}
          </svg>
        </section>
        <section className="cartao">
          <h2>Status dos chamados</h2>
          <p className="sub">{total} chamados no período</p>
          <div className="statusLista">
            {linhasStatus.map((linha) => (
              <div className="linhaBarra" key={linha.nome}>
                <span>{linha.nome}</span>
                <span>
                  {linha.valor} / {total}
                </span>
                <div className="trilha">
                  <i
                    className={linha.classe}
                    style={{ width: `${percentual(linha.valor, total)}%` }}
                  ></i>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
      <section className="cartao">
        <h2>Desempenho por categoria</h2>
        <div style={{ overflowX: "auto" }}>
          <table className="tabelaSimples">
            <thead>
              <tr>
                <th>Categoria</th>
                <th>Recebidos</th>
                <th>Resolvidos</th>
                <th>Taxa de resolução</th>
                <th>Tempo médio</th>
              </tr>
            </thead>
            <tbody>
              {desempenho.map((linha) => (
                <tr key={linha.nome}>
                  <td>{linha.nome}</td>
                  <td>{linha.recebidos}</td>
                  <td>{linha.resolvidos}</td>
                  <td>{linha.taxa}%</td>
                  <td>{linha.tempo}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      {exportando && (
        <div
          className="fundoModal"
          onClick={(evento) =>
            evento.target === evento.currentTarget && setExportando(false)
          }
        >
          <form className="modal" onSubmit={exportar}>
            <h2>Exportar relatório</h2>
            <p>Escolha o conteúdo e o formato do arquivo.</p>
            <div className="blocoCampo" style={{ marginTop: 20 }}>
              <label
                className="rotulo"
                htmlFor="campoTipo"
                style={{ display: "block", marginBottom: 8, fontSize: 14 }}
              >
                Tipo
              </label>
              <select
                className="selecao entrada"
                id="campoTipo"
                value={tipo}
                onChange={(evento) => setTipo(evento.target.value)}
              >
                <option>Resumo</option>
                <option>Detalhado</option>
              </select>
            </div>
            <div>
              <label
                className="rotulo"
                htmlFor="campoFormato"
                style={{ display: "block", marginBottom: 8, fontSize: 14 }}
              >
                Formato
              </label>
              <select
                className="selecao entrada"
                id="campoFormato"
                value={formato}
                onChange={(evento) => setFormato(evento.target.value)}
              >
                <option>CSV</option>
                <option>PDF</option>
              </select>
            </div>
            <div className="acoesForm">
              <button
                className="botao"
                type="button"
                onClick={() => setExportando(false)}
              >
                Cancelar
              </button>
              <button className="botao escuro" type="submit">
                Baixar
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}

export default Relatorios;
