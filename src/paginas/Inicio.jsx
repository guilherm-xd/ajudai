import { useState } from "react";
import { Link } from "react-router-dom";
import { usarApp } from "../contexto/ContextoApp";
import { discoVerde as DiscoVerde, discoAzul as DiscoAzul, discoRosa as DiscoRosa } from "../componentes/icones";

const variacoes = { Mensal: "+8%", Semanal: "+3%", Diário: "-1%" };

const tendencias = {
  Diário: { abertos: [9, 14, 12, 16, 11], resolvidos: [10, 11, 15, 12, 14] },
  Semanal: { abertos: [52, 61, 58, 68, 64], resolvidos: [48, 55, 63, 60, 74] },
  Mensal: { abertos: [210, 245, 230, 268, 252], resolvidos: [198, 232, 241, 255, 262] },
};

const diasSemana = ["Seg", "Ter", "Qua", "Qui", "Sex"];

