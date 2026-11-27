import { createContext, useContext, useState, useEffect } from "react";
import useArmazenamento from "../hooks/useArmazenamento";
import {
  chamadosIniciais,
  tecnicosIniciais,
  solicitacoesIniciais,
  notificacoesIniciais,
  contaInicial,
  usuarioInicial,
  configuracoesIniciais,
} from "../dados/dadosIniciais";

const ContextoApp = createContext(null);

