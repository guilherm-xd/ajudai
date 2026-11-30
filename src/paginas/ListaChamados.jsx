import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { usarApp } from "../contexto/ContextoApp";
import Avatar from "../componentes/Avatar";
import Paginacao from "../componentes/Paginacao";
import { iconeBusca as IconeBusca } from "../componentes/icones";
import { statusLista, prioridades, categorias } from "../dados/dadosIniciais";
import { porPagina } from "../utilidades";

const tamanhoPagina = 8;
const gruposStatus = {
  abertos: ["Aberto", "Em andamento", "Aguardando"],
  resolvidos: ["Resolvido", "Fechado"],
};

