import { useState, useEffect } from "react";
import { NavLink, Link, Outlet, Navigate, useLocation, useNavigate } from "react-router-dom";
import { usarApp } from "../contexto/ContextoApp";
import { logo as Logo, iconeConfig as IconeConfig, iconeTema as IconeTema, iconeSino as IconeSino, iconePerfil as IconePerfil } from "./icones";

const itensMenu = [
  { destino: "/", texto: "Início", exato: true },
  { destino: "/chamados", texto: "Chamados" },
  { destino: "/equipe", texto: "Equipe" },
  { destino: "/relatorios", texto: "Relatórios" },
];

function Layout() {
  const { logado, setLogado, notificacoes, alternarTema } = usarApp();
  const [gavetaAberta, setGavetaAberta] = useState(false);
  const local = useLocation();
  const navegar = useNavigate();

  useEffect(() => {
    setGavetaAberta(false);
    window.scrollTo(0, 0);
  }, [local.pathname]);

  if (!logado) return <Navigate to="/login" replace />;

  const temNaoLidas = notificacoes.some((notificacao) => !notificacao.lida);

  function sair() {
    setLogado(false);
    navegar("/login");
  }

