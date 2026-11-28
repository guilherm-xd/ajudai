import { usarApp } from "../contexto/ContextoApp";

function Aviso() {
  const { aviso } = usarApp();
  if (!aviso) return null;
  return (
    <div className="aviso" role="status">
      {aviso}
    </div>
  );
}

export default Aviso;
