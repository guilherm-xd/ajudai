import { iconeAvatar as IconeAvatar } from "./icones";
import { corDoAvatar } from "../utilidades";

function Avatar({ nome }) {
  return (
    <span className={`avatar ${corDoAvatar(nome)}`}>
      <IconeAvatar />
    </span>
  );
}

export default Avatar;
