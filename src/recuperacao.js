const chaveArmazenamento = "ajudaiRecuperacao";
const validadeMs = 60 * 60 * 1000;

function lerRegistros() {
  try {
    return JSON.parse(localStorage.getItem(chaveArmazenamento)) || [];
  } catch {
    return [];
  }
}

function salvarRegistros(registros) {
  localStorage.setItem(chaveArmazenamento, JSON.stringify(registros));
}

export function criarToken(email) {
  const token = crypto.randomUUID();
  const registros = lerRegistros().filter(
    (item) => item.email !== email && item.expiraEm > Date.now(),
  );
  salvarRegistros([
    ...registros,
    { email, token, expiraEm: Date.now() + validadeMs },
  ]);
  return token;
}

export function buscarToken(token) {
  if (!token) return null;
  return (
    lerRegistros().find(
      (item) => item.token === token && item.expiraEm > Date.now(),
    ) || null
  );
}

export function removerToken(token) {
  salvarRegistros(lerRegistros().filter((item) => item.token !== token));
}
