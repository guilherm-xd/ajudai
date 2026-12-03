import { useEffect, useState } from "react";

const inicioExpediente = 8;
const fimExpediente = 18;
const chaveCache = "feriadosCache";

function chaveDia(data) {
  const mes = String(data.getMonth() + 1).padStart(2, "0");
  const dia = String(data.getDate()).padStart(2, "0");
  return `${data.getFullYear()}-${mes}-${dia}`;
}

function ehDiaUtil(data, feriados) {
  const diaSemana = data.getDay();
  return (
    diaSemana !== 0 && diaSemana !== 6 && !feriados.includes(chaveDia(data))
  );
}

export function horasDoPrazo(texto) {
  return parseInt(texto, 10);
}

export function calcularPrazoFinal(inicio, horas, feriados) {
  const atual = new Date(inicio);
  let restante = horas * 60;
  while (restante > 0) {
    const abertura = new Date(atual);
    abertura.setHours(inicioExpediente, 0, 0, 0);
    const fechamento = new Date(atual);
    fechamento.setHours(fimExpediente, 0, 0, 0);
    if (!ehDiaUtil(atual, feriados) || atual >= fechamento) {
      atual.setDate(atual.getDate() + 1);
      atual.setHours(inicioExpediente, 0, 0, 0);
      continue;
    }
    if (atual < abertura) atual.setHours(inicioExpediente, 0, 0, 0);
    const minutosDisponiveis = Math.round((fechamento - atual) / 60000);
    const usados = Math.min(minutosDisponiveis, restante);
    atual.setMinutes(atual.getMinutes() + usados);
    restante -= usados;
  }
  return atual;
}

export function formatarPrazo(data) {
  const dia = data.toLocaleDateString("pt-BR", {
    weekday: "short",
    day: "2-digit",
    month: "2-digit",
  });
  const hora = data.toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
  });
  return `${dia} às ${hora}`;
}

async function buscarAno(ano) {
  const resposta = await fetch(
    `https://brasilapi.com.br/api/feriados/v1/${ano}`,
  );
  if (!resposta.ok) throw new Error("Falha ao buscar feriados");
  const lista = await resposta.json();
  return lista.map(({ date }) => date);
}

export function usarFeriados() {
  const [feriados, setFeriados] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(chaveCache)) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    const ano = new Date().getFullYear();
    Promise.all([buscarAno(ano), buscarAno(ano + 1)])
      .then(([atual, proximo]) => {
        const todos = [...atual, ...proximo];
        setFeriados(todos);
        localStorage.setItem(chaveCache, JSON.stringify(todos));
      })
      .catch(() => {});
  }, []);

  return feriados;
}
