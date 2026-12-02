import { useState } from "react";
import { usarApp } from "../contexto/ContextoApp";
import { categorias } from "../dados/dadosIniciais";
import { baixarArquivo } from "../utilidades";

const temposMedios = { Hardware: "2h 10m", Software: "1h 35m", Rede: "1h 12m", Acesso: "42 min", Impressão: "1h 48m" };
const periodos = { "Últimos 7 dias": 7, "Últimos 30 dias": 30, "Últimos 90 dias": 90 };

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

