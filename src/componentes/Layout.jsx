import { useState, useEffect } from "react";
import {
  NavLink,
  Link,
  Outlet,
  Navigate,
  useLocation,
  useNavigate,
} from "react-router-dom";
import { usarApp } from "../contexto/ContextoApp";
import {
  logo as Logo,
  iconeConfig as IconeConfig,
  iconeTema as IconeTema,
  iconeSino as IconeSino,
  iconePerfil as IconePerfil,
} from "./icones";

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

  return (
    <>
      <a className="pular" href="#conteudo">
        Ir para o conteúdo
      </a>
      <div className="pagina">
        <header className="topo">
          <Link className="marca" to="/" aria-label="ajudai, página inicial">
            <Logo />
            <span>
              ajuda<i>i</i>
            </span>
          </Link>
          <nav className="menu" aria-label="Principal">
            {itensMenu.map((item) => (
              <NavLink key={item.destino} to={item.destino} end={item.exato}>
                {item.texto}
              </NavLink>
            ))}
          </nav>
          <div className="acoes">
            <Link
              className="icone"
              to="/configuracoes"
              aria-label="Configurações"
            >
              <IconeConfig />
            </Link>
            <button
              className="icone"
              type="button"
              aria-label="Alternar tema claro e escuro"
              onClick={alternarTema}
            >
              <IconeTema />
            </button>
            <Link
              className="icone"
              to="/notificacoes"
              aria-label={
                temNaoLidas ? "Notificações, há itens novos" : "Notificações"
              }
            >
              <IconeSino />
              {temNaoLidas && <span className="ponto"></span>}
            </Link>
            <Link className="icone azul" to="/perfil" aria-label="Meu perfil">
              <IconePerfil />
            </Link>
          </div>
        </header>
        <main id="conteudo">
          <div key={local.pathname} className="transicaoPagina">
            <Outlet />
          </div>
        </main>
      </div>
      <nav className="navInferior" aria-label="Navegação mobile">
        <NavLink to="/" end>
          Início
        </NavLink>
        <NavLink to="/chamados">Chamados</NavLink>
        <NavLink to="/equipe">Equipe</NavLink>
        <button type="button" onClick={() => setGavetaAberta(true)}>
          Menu
        </button>
      </nav>
      {gavetaAberta && (
        <div className="gaveta">
          <nav aria-label="Menu lateral">
            {itensMenu.map((item) => (
              <NavLink key={item.destino} to={item.destino} end={item.exato}>
                {item.texto}
              </NavLink>
            ))}
            <NavLink to="/notificacoes">Notificações</NavLink>
            <NavLink to="/perfil">Meu perfil</NavLink>
            <NavLink to="/configuracoes">Configurações</NavLink>
            <button type="button" onClick={alternarTema}>
              Alternar tema
            </button>
            <button type="button" onClick={sair}>
              Sair da conta
            </button>
          </nav>
          <button
            className="fechar"
            type="button"
            aria-label="Fechar menu"
            onClick={() => setGavetaAberta(false)}
          ></button>
        </div>
      )}
    </>
  );
}

export default Layout;
