import { coresAvatar } from "./dados/dadosIniciais";

export function corDoAvatar(nome) {
  let soma = 0;
  for (const letra of nome) soma += letra.charCodeAt(0);
  return coresAvatar[soma % coresAvatar.length];
}

export function pegarIniciais(nome) {
  const partes = nome.trim().split(" ").filter(Boolean);
  if (partes.length === 0) return "?";
  return partes.length === 1 ? partes[0][0].toUpperCase() : (partes[0][0] + partes[partes.length - 1][0]).toUpperCase();
}

