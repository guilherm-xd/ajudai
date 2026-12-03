import { useState } from "react";
import { iconeAvatar as IconeAvatar } from "./icones";
import { corDoAvatar } from "../utilidades";

const nomesMasculinosComA = [
  "luca",
  "joshua",
  "mica",
  "elias",
  "jonas",
  "nicolas",
  "tomas",
  "lucas",
  "andrea",
  "enzo",
];

const nomesFemininosSemA = [
  "aline",
  "beatriz",
  "raquel",
  "rachel",
  "ruth",
  "rute",
  "isabel",
  "carmen",
  "ingrid",
  "mel",
  "lais",
  "laís",
  "thais",
  "thaís",
  "iris",
  "íris",
  "nicole",
  "michele",
  "michelle",
  "jaqueline",
  "simone",
  "denise",
  "eliane",
  "rosane",
  "viviane",
  "daniele",
  "adriane",
  "caroline",
  "carolina",
  "miriam",
  "mirian",
  "sarah",
  "elisabete",
  "alice",
  "inês",
  "ines",
  "luiza",
  "louise",
  "maite",
  "emanuelle",
  "gabrielle",
  "isabelle",
  "stephanie",
  "stefanie",
  "priscila",
  "aurora",
];

function descobrirGenero(nome) {
  const primeiroNome = nome.trim().split(" ")[0].toLowerCase();
  const terminaEmA =
    primeiroNome.endsWith("a") && !nomesMasculinosComA.includes(primeiroNome);
  return terminaEmA || nomesFemininosSemA.includes(primeiroNome)
    ? "women"
    : "men";
}

function enderecoDaFoto(nome) {
  let soma = 0;
  for (const letra of nome) soma = (soma * 31 + letra.charCodeAt(0)) % 1000;
  const genero = descobrirGenero(nome);
  return `https://randomuser.me/api/portraits/${genero}/${soma % 100}.jpg`;
}

function Avatar({ nome }) {
  const [falhou, setFalhou] = useState(false);

  return (
    <span className={`avatar ${corDoAvatar(nome)}`}>
      {falhou ? (
        <IconeAvatar />
      ) : (
        <img
          src={enderecoDaFoto(nome)}
          alt=""
          loading="lazy"
          onError={() => setFalhou(true)}
        />
      )}
    </span>
  );
}

export default Avatar;
