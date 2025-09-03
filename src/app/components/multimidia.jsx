import Image from "next/image";
import Profile from "../components/chopper.png";

export default function EspacoMultimidia() {
  return (
    <section>
      <h2>Espaço Multimídia</h2>
      <Image src={Profile} width={200} height={200}/>
      <p><a href="https://open.spotify.com/playlist/xyz">Minha playlist favorita</a></p>
      <p><a href="https://www.youtube.com/watch?v=abc">Vídeo que me inspira</a></p>
    </section>
  );
}
