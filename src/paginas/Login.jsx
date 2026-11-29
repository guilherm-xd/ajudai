import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import Acesso from "../componentes/Acesso";
import { usarApp } from "../contexto/ContextoApp";
import { emailValido } from "../utilidades";

function Login() {
  const { conta, logado, setLogado } = usarApp();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [lembrar, setLembrar] = useState(false);
  const [erro, setErro] = useState("");
  const navegar = useNavigate();

