import { useState } from "react";
import { Link } from "react-router-dom";
import { usarApp } from "../contexto/ContextoApp";
import Avatar from "../componentes/Avatar";
import Paginacao from "../componentes/Paginacao";
import { iconeBusca as IconeBusca } from "../componentes/icones";
import { categorias } from "../dados/dadosIniciais";
import { classeSelo, porPagina } from "../utilidades";

const tamanhoPagina = 6;
const statusEmAberto = ["Aberto", "Em andamento", "Aguardando"];

export function contarChamados(chamados, tecnico) {
  const doTecnico = chamados.filter((chamado) => chamado.responsavel === tecnico.nome);
  const emAberto = doTecnico.filter((chamado) => statusEmAberto.includes(chamado.status)).length;
  const resolvidos = doTecnico.filter((chamado) => ["Resolvido", "Fechado"].includes(chamado.status)).length + tecnico.resolvidosAnteriores;
  return { emAberto, resolvidos };
}

