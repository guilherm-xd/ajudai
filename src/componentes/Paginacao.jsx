function Paginacao({ pagina, totalPaginas, aoMudar }) {
  const numeros = [];
  for (let numero = 1; numero <= totalPaginas; numero++) numeros.push(numero);

  return (
    <nav className="paginas" aria-label="Paginação">
      <button
        type="button"
        disabled={pagina === 1}
        onClick={() => aoMudar(pagina - 1)}
      >
        Anterior
      </button>
      {numeros.map((numero) => (
        <button
          key={numero}
          type="button"
          aria-current={numero === pagina ? "page" : undefined}
          onClick={() => aoMudar(numero)}
        >
          {numero}
        </button>
      ))}
      <button
        type="button"
        disabled={pagina === totalPaginas}
        onClick={() => aoMudar(pagina + 1)}
      >
        Próxima
      </button>
    </nav>
  );
}

export default Paginacao;
