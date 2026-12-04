import { useEffect } from "react";

function Modal({
  titulo,
  texto,
  textoConfirmar,
  perigo,
  aoConfirmar,
  aoCancelar,
}) {
  useEffect(() => {
    function aoApertarTecla(evento) {
      if (evento.key === "Escape") aoCancelar();
    }
    document.addEventListener("keydown", aoApertarTecla);
    return () => document.removeEventListener("keydown", aoApertarTecla);
  }, [aoCancelar]);

  return (
    <div
      className="fundoModal"
      onClick={(evento) =>
        evento.target === evento.currentTarget && aoCancelar()
      }
    >
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-label={titulo}
      >
        <h2>{titulo}</h2>
        <p>{texto}</p>
        <div className="acoesForm">
          <button type="button" className="botao" onClick={aoCancelar}>
            Voltar
          </button>
          <button
            type="button"
            className={`botao ${perigo ? "perigo" : "escuro"}`}
            onClick={aoConfirmar}
          >
            {textoConfirmar}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Modal;
