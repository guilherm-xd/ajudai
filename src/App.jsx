import { Routes, Route } from "react-router-dom";
import Layout from "./componentes/Layout";
import Aviso from "./componentes/Aviso";
import Login from "./paginas/Login";
import EsqueciSenha from "./paginas/EsqueciSenha";
import RedefinirSenha from "./paginas/RedefinirSenha";
import Cadastro from "./paginas/Cadastro";
import Inicio from "./paginas/Inicio";
import ListaChamados from "./paginas/ListaChamados";
import NovoChamado from "./paginas/NovoChamado";
import ChamadoAberto from "./paginas/ChamadoAberto";
import DetalheChamado from "./paginas/DetalheChamado";
import EditarChamado from "./paginas/EditarChamado";
import ResolverChamado from "./paginas/ResolverChamado";
import Equipe from "./paginas/Equipe";
import PerfilTecnico from "./paginas/PerfilTecnico";
import ConvidarTecnico from "./paginas/ConvidarTecnico";
import Solicitacoes from "./paginas/Solicitacoes";
import RevisarSolicitacao from "./paginas/RevisarSolicitacao";
import Relatorios from "./paginas/Relatorios";
import Perfil from "./paginas/Perfil";
import Seguranca from "./paginas/Seguranca";
import AlterarSenha from "./paginas/AlterarSenha";
import Configuracoes from "./paginas/Configuracoes";
import Notificacoes from "./paginas/Notificacoes";
import NaoEncontrada from "./paginas/NaoEncontrada";

function App() {
  return (
    <>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/esqueci-senha" element={<EsqueciSenha />} />
        <Route path="/redefinir-senha" element={<RedefinirSenha />} />
        <Route path="/cadastro" element={<Cadastro />} />
        <Route element={<Layout />}>
          <Route path="/" element={<Inicio />} />
          <Route path="/chamados" element={<ListaChamados />} />
          <Route path="/chamados/novo" element={<NovoChamado />} />
          <Route path="/chamados/aberto/:id" element={<ChamadoAberto />} />
          <Route path="/chamados/:id" element={<DetalheChamado />} />
          <Route path="/chamados/:id/editar" element={<EditarChamado />} />
          <Route path="/chamados/:id/resolver" element={<ResolverChamado />} />
          <Route path="/equipe" element={<Equipe />} />
          <Route path="/equipe/convidar" element={<ConvidarTecnico />} />
          <Route path="/equipe/solicitacoes" element={<Solicitacoes />} />
          <Route
            path="/equipe/solicitacoes/:id"
            element={<RevisarSolicitacao />}
          />
          <Route path="/equipe/:id" element={<PerfilTecnico />} />
          <Route path="/relatorios" element={<Relatorios />} />
          <Route path="/perfil" element={<Perfil />} />
          <Route path="/seguranca" element={<Seguranca />} />
          <Route path="/seguranca/senha" element={<AlterarSenha />} />
          <Route path="/configuracoes" element={<Configuracoes />} />
          <Route path="/notificacoes" element={<Notificacoes />} />
        </Route>
        <Route path="*" element={<NaoEncontrada />} />
      </Routes>
      <Aviso />
    </>
  );
}

export default App;
